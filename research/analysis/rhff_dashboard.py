#!/usr/bin/env python3
"""Scoring-free RHFF indicator summaries. Standard library only; no composite scores."""
from __future__ import annotations
import argparse, csv, hashlib, json, math, platform, statistics, sys
from collections import Counter, defaultdict
from datetime import date, datetime, timezone
from pathlib import Path

VERSION = "0.1.0"
INPUT_COLUMNS = {
    "record_id","study_id","protocol_id","instrument_id","instrument_version","indicator_id",
    "site_code","unit_type","unit_code","observation_date","reference_period","response_status",
    "consent_status","authorization_status","source_type","value_numeric","value_category",
}
DICT_COLUMNS = {
    "indicator_id","indicator_role","measurement_domain_id","measurement_domain",
    "indicator_name","variable_name","instrument_id","item_ref","value_format","analysis_type",
    "validation_status",
}
MISSING = {"dont_know","not_applicable","prefer_not","refused","not_asked","not_measured","technical_failure","stopped"}
STATUSES = MISSING | {"observed"}
SOURCES = {"self_report","observation","administrative","technical","laboratory","derived"}


class PipelineError(Exception):
    """Invalid or unsafe declared input."""


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(block)
    return digest.hexdigest()


def read_rows(path: Path):
    if not path.is_file():
        raise PipelineError(f"File not found: {path}")
    with path.open("r", encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream)
        if not reader.fieldnames:
            raise PipelineError(f"Missing CSV header: {path}")
        return list(reader), set(reader.fieldnames)


def load_dictionary(path: Path):
    rows, columns = read_rows(path)
    absent = DICT_COLUMNS - columns
    if absent:
        raise PipelineError("Dictionary columns missing: " + ", ".join(sorted(absent)))
    result = {}
    for line, row in enumerate(rows, 2):
        key = (row.get("indicator_id") or "").strip()
        if not key or key in result:
            raise PipelineError(f"Dictionary row {line}: blank or duplicate indicator_id")
        if row.get("value_format") not in {"numeric","categorical"}:
            raise PipelineError(f"Dictionary row {line}: invalid value_format")
        if row.get("analysis_type") not in {"numeric_descriptive","categorical_distribution"}:
            raise PipelineError(f"Dictionary row {line}: invalid analysis_type")
        result[key] = row
    if not result:
        raise PipelineError("Dictionary is empty")
    return result


def validate(rows, columns, dictionary):
    absent = INPUT_COLUMNS - columns
    if absent:
        raise PipelineError("Input columns missing: " + ", ".join(sorted(absent)))
    if not rows:
        raise PipelineError("Input has no observation rows")
    seen, clean = set(), []
    for line, original in enumerate(rows, 2):
        row = {k:(v or "").strip() for k,v in original.items()}
        for field in INPUT_COLUMNS:
            row.setdefault(field, "")
        if not row["record_id"] or row["record_id"] in seen:
            raise PipelineError(f"Row {line}: record_id missing or duplicated")
        seen.add(row["record_id"])
        for field in INPUT_COLUMNS - {"value_numeric","value_category"}:
            if not row[field]:
                raise PipelineError(f"Row {line}: {field} is required")
        try:
            date.fromisoformat(row["observation_date"])
        except ValueError as exc:
            raise PipelineError(f"Row {line}: observation_date must be YYYY-MM-DD") from exc
        if row["response_status"] not in STATUSES:
            raise PipelineError(f"Row {line}: invalid response_status")
        if row["consent_status"] not in {"confirmed","not_applicable_authorized"}:
            raise PipelineError(f"Row {line}: consent status not confirmed/authorized")
        if row["authorization_status"] not in {"approved","not_required_confirmed"}:
            raise PipelineError(f"Row {line}: authorization status not confirmed")
        if row["source_type"] not in SOURCES:
            raise PipelineError(f"Row {line}: invalid source_type")
        indicator = row["indicator_id"]
        if indicator not in dictionary:
            raise PipelineError(f"Row {line}: unknown indicator_id {indicator}")
        spec = dictionary[indicator]
        numeric, category = row["value_numeric"], row["value_category"]
        if row["response_status"] == "observed":
            if bool(numeric) == bool(category):
                raise PipelineError(f"Row {line}: observed row must contain exactly one value field")
            if numeric:
                if spec["value_format"] != "numeric" or spec["analysis_type"] != "numeric_descriptive":
                    raise PipelineError(f"Row {line}: indicator {indicator} is not numeric")
                try:
                    value = float(numeric)
                except ValueError as exc:
                    raise PipelineError(f"Row {line}: value_numeric is not numeric") from exc
                if not math.isfinite(value):
                    raise PipelineError(f"Row {line}: value_numeric must be finite")
                row["_value"] = value
            else:
                if spec["value_format"] != "categorical" or spec["analysis_type"] != "categorical_distribution":
                    raise PipelineError(f"Row {line}: indicator {indicator} is not categorical")
                row["_value"] = category
        elif numeric or category:
            raise PipelineError(f"Row {line}: missing response must not contain a value")
        row["_spec"] = spec
        clean.append(row)
    return clean


def write_csv(path: Path, fields, rows):
    with path.open("w", encoding="utf-8", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=fields, extrasaction="ignore")
        writer.writeheader()
        writer.writerows(rows)


def cell_band(n, minimum):
    return f"<{minimum}" if n < minimum else f">={minimum}"


def summarize(rows, output: Path, minimum: int):
    groups = defaultdict(list)
    for row in rows:
        key = (row["study_id"],row["indicator_id"],row["site_code"],row["unit_type"],row["reference_period"])
        groups[key].append(row)
    numeric_out, category_out, status_out = [], [], []
    suppressed = 0
    for key, group in sorted(groups.items()):
        study, indicator, site, unit, period = key
        spec = group[0]["_spec"]
        statuses = Counter(r["response_status"] for r in group)
        rare_status = any(0 < n < minimum for n in statuses.values())
        status_out.append({
            "study_id":study,"indicator_id":indicator,"measurement_domain_id":spec["measurement_domain_id"],
            "indicator_role":spec["indicator_role"],"site_code":site,"unit_type":unit,
            "reference_period":period,"release_status":"suppressed_small_cells" if rare_status else "released",
            "record_count_band":cell_band(len(group),minimum),
            "status_distribution":"SUPPRESSED" if rare_status else ";".join(f"{k}:{statuses[k]}" for k in sorted(statuses)),
        })
        observed = [r["_value"] for r in group if r["response_status"] == "observed"]
        base = {
            "study_id":study,"indicator_id":indicator,"indicator_name":spec["indicator_name"],
            "measurement_domain_id":spec["measurement_domain_id"],"indicator_role":spec["indicator_role"],
            "site_code":site,"unit_type":unit,"reference_period":period,
        }
        if spec["analysis_type"] == "numeric_descriptive":
            values = observed
            small = len(values) < minimum
            numeric_out.append({
                **base,"n_observed_band":cell_band(len(values),minimum),
                "release_status":"suppressed_small_cells" if small else "released",
                "mean":"" if small else round(statistics.fmean(values),4),
                "median":"" if small else round(statistics.median(values),4),
                "minimum":"" if small else round(min(values),4),
                "maximum":"" if small else round(max(values),4),
            })
            suppressed += int(small)
        else:
            counts = Counter(observed)
            if not counts:
                continue
            if any(n < minimum for n in counts.values()):
                category_out.append({
                    **base,"category":"ALL_CATEGORIES_SUPPRESSED","count":"SUPPRESSED",
                    "release_status":"suppressed_small_cells",
                })
                suppressed += 1
            else:
                for category, count in sorted(counts.items()):
                    category_out.append({
                        **base,"category":category,"count":count,"release_status":"released",
                    })
    output.mkdir(parents=True, exist_ok=True)
    write_csv(output/"numeric_summary.csv",
        ["study_id","indicator_id","indicator_name","measurement_domain_id","indicator_role","site_code",
         "unit_type","reference_period","n_observed_band","release_status","mean","median","minimum","maximum"],
        numeric_out)
    write_csv(output/"category_distribution.csv",
        ["study_id","indicator_id","indicator_name","measurement_domain_id","indicator_role","site_code",
         "unit_type","reference_period","category","count","release_status"],category_out)
    write_csv(output/"response_status_summary.csv",
        ["study_id","indicator_id","measurement_domain_id","indicator_role","site_code","unit_type",
         "reference_period","release_status","record_count_band","status_distribution"],status_out)
    return {"groups":len(groups),"numeric_rows":len(numeric_out),"category_rows":len(category_out),
            "response_status_rows":len(status_out),"suppressed_groups":suppressed}


def run(input_path: Path, output: Path, dictionary_path: Path, minimum: int):
    if minimum < 2:
        raise PipelineError("--min-cell-size must be at least 2")
    dictionary = load_dictionary(dictionary_path)
    input_rows, columns = read_rows(input_path)
    clean = validate(input_rows, columns, dictionary)
    outputs = summarize(clean, output, minimum)
    manifest = {
        "pipeline":"RHFF scoring-free descriptive pipeline","script_version":VERSION,
        "python_version":platform.python_version(),"run_timestamp_utc":datetime.now(timezone.utc).isoformat(),
        "input_file":input_path.name,"input_sha256":sha256(input_path),
        "dictionary_file":dictionary_path.name,"dictionary_sha256":sha256(dictionary_path),
        "input_rows":len(input_rows),"validated_rows":len(clean),"dictionary_indicators":len(dictionary),
        "minimum_cell_size":minimum,"outputs":outputs,
        "composite_or_household_score_calculated":False,"imputation_performed":False,"causal_effect_estimated":False,
        "limitations":["Declared authorization is not independently verified.",
          "Small-cell suppression does not replace disclosure review.",
          "Descriptive statistics do not establish representativeness or causation.",
          "X and Q remain separate from M1-M6 household outcomes."],
    }
    (output/"run_manifest.json").write_text(json.dumps(manifest,indent=2,ensure_ascii=False)+"\n",encoding="utf-8")
    return manifest


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input",required=True,type=Path)
    parser.add_argument("--output-dir",required=True,type=Path)
    parser.add_argument("--dictionary",type=Path,default=Path(__file__).with_name("rhff-data-dictionary.csv"))
    parser.add_argument("--min-cell-size",type=int,default=5)
    args = parser.parse_args(argv)
    try:
        result = run(args.input,args.output_dir,args.dictionary,args.min_cell_size)
    except (PipelineError,OSError,csv.Error) as exc:
        print(f"RHFF pipeline error: {exc}",file=sys.stderr)
        return 2
    print(json.dumps({"status":"completed","validated_rows":result["validated_rows"],
        "outputs":result["outputs"],"composite_or_household_score_calculated":False},indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
