#!/usr/bin/env python3
"""Scoring-free RHFF indicator summaries. Standard library only; no composite scores."""
from __future__ import annotations

import argparse
import csv
import hashlib
import json
import math
import platform
import statistics
import sys
from collections import Counter, defaultdict
from datetime import date, datetime, timezone
from pathlib import Path

VERSION = "0.2.1"
INPUT_COLUMNS = {
    "record_id", "study_id", "protocol_id", "instrument_id", "instrument_version",
    "indicator_id", "component_code", "value_unit", "site_code", "unit_type", "unit_code",
    "observation_date", "reference_period", "response_status", "consent_status",
    "authorization_status", "source_type", "value_numeric", "value_category",
}
DICT_COLUMNS = {
    "indicator_id", "indicator_role", "measurement_domain_id", "measurement_domain",
    "indicator_name", "variable_name", "instrument_id", "item_ref", "value_format",
    "analysis_type", "validation_status", "component_handling",
}
MISSING = {
    "dont_know", "not_applicable", "prefer_not", "refused", "not_asked",
    "not_measured", "technical_failure", "stopped",
}
STATUSES = MISSING | {"observed"}
SOURCES = {"self_report", "observation", "administrative", "technical", "laboratory", "derived"}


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
        if row.get("value_format") not in {"numeric", "categorical", "mixed_components"}:
            raise PipelineError(f"Dictionary row {line}: invalid value_format")
        if row.get("analysis_type") not in {
            "numeric_descriptive", "categorical_distribution", "mixed_components"
        }:
            raise PipelineError(f"Dictionary row {line}: invalid analysis_type")
        if row.get("component_handling") not in {"single", "split_components"}:
            raise PipelineError(f"Dictionary row {line}: invalid component_handling")
        if (row["value_format"] == "mixed_components") != (row["analysis_type"] == "mixed_components"):
            raise PipelineError(f"Dictionary row {line}: mixed value/analysis declaration must match")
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

    seen_record_ids = set()
    seen_unit_observations = set()
    clean = []
    for line, original in enumerate(rows, 2):
        row = {key: (value or "").strip() for key, value in original.items()}
        for field in INPUT_COLUMNS:
            row.setdefault(field, "")

        record_id = row["record_id"]
        if not record_id or record_id in seen_record_ids:
            raise PipelineError(f"Row {line}: record_id missing or duplicated")
        seen_record_ids.add(record_id)

        for field in INPUT_COLUMNS - {"value_numeric", "value_category"}:
            if not row[field]:
                raise PipelineError(f"Row {line}: {field} is required")

        try:
            date.fromisoformat(row["observation_date"])
        except ValueError as exc:
            raise PipelineError(f"Row {line}: observation_date must be YYYY-MM-DD") from exc

        if row["response_status"] not in STATUSES:
            raise PipelineError(f"Row {line}: invalid response_status")
        if row["consent_status"] not in {"confirmed", "not_applicable_authorized"}:
            raise PipelineError(f"Row {line}: consent status not confirmed/authorized")
        if row["authorization_status"] not in {"approved", "not_required_confirmed"}:
            raise PipelineError(f"Row {line}: authorization status not confirmed")
        if row["source_type"] not in SOURCES:
            raise PipelineError(f"Row {line}: invalid source_type")

        indicator = row["indicator_id"]
        if indicator not in dictionary:
            raise PipelineError(f"Row {line}: unknown indicator_id {indicator}")
        spec = dictionary[indicator]
        if row["instrument_id"] != spec["instrument_id"]:
            raise PipelineError(
                f"Row {line}: instrument_id must match {spec['instrument_id']} for indicator {indicator}"
            )

        if spec["component_handling"] == "single" and row["component_code"] != "primary":
            raise PipelineError(f"Row {line}: single-component indicator must use component_code=primary")
        if spec["component_handling"] == "split_components" and row["component_code"] == "primary":
            raise PipelineError(f"Row {line}: split-component indicator requires a named component_code")

        unit_observation = (
            row["study_id"], row["site_code"], row["unit_type"], indicator,
            row["component_code"], row["unit_code"], row["observation_date"], row["reference_period"],
        )
        if unit_observation in seen_unit_observations:
            raise PipelineError(f"Row {line}: duplicate unit observation for indicator/component")
        seen_unit_observations.add(unit_observation)

        numeric = row["value_numeric"]
        category = row["value_category"]
        if row["response_status"] == "observed":
            if bool(numeric) == bool(category):
                raise PipelineError(
                    f"Row {line}: observed record must contain exactly one of value_numeric/value_category"
                )
            if numeric:
                if spec["value_format"] not in {"numeric", "mixed_components"}:
                    raise PipelineError(f"Row {line}: indicator {indicator} does not accept numeric values")
                try:
                    value = float(numeric)
                except ValueError as exc:
                    raise PipelineError(f"Row {line}: value_numeric is not numeric") from exc
                if not math.isfinite(value):
                    raise PipelineError(f"Row {line}: value_numeric must be finite")
                row["_value"] = value
                row["_value_type"] = "numeric"
            else:
                if spec["value_format"] not in {"categorical", "mixed_components"}:
                    raise PipelineError(f"Row {line}: indicator {indicator} does not accept categories")
                row["_value"] = category
                row["_value_type"] = "categorical"
        elif numeric or category:
            raise PipelineError(f"Row {line}: a missing response must not contain a value")

        row["_spec"] = spec
        clean.append(row)

    return clean


def write_csv(path: Path, fields, rows):
    with path.open("w", encoding="utf-8", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=fields, extrasaction="ignore")
        writer.writeheader()
        writer.writerows(rows)


def cell_band(count, minimum):
    return f"<{minimum}" if count < minimum else f">={minimum}"


def summarize(rows, output: Path, minimum: int):
    groups = defaultdict(list)
    for row in rows:
        key = (
            row["study_id"], row["indicator_id"], row["site_code"], row["unit_type"],
            row["reference_period"], row["observation_date"], row["component_code"], row["value_unit"],
        )
        groups[key].append(row)

    numeric_out, category_out, status_out = [], [], []
    suppressed = 0

    for key, group in sorted(groups.items()):
        study, indicator, site, unit, period, obs_date, component, value_unit = key
        spec = group[0]["_spec"]
        statuses = Counter(row["response_status"] for row in group)
        rare_status = any(0 < count < minimum for count in statuses.values())

        common = {
            "study_id": study,
            "indicator_id": indicator,
            "indicator_name": spec["indicator_name"],
            "measurement_domain_id": spec["measurement_domain_id"],
            "indicator_role": spec["indicator_role"],
            "site_code": site,
            "unit_type": unit,
            "reference_period": period,
            "observation_date": obs_date,
            "component_code": component,
            "value_unit": value_unit,
        }

        status_out.append({
            **common,
            "release_status": "suppressed_small_cells" if rare_status else "released",
            "record_count_band": cell_band(len(group), minimum),
            "status_distribution": "SUPPRESSED" if rare_status else ";".join(
                f"{status}:{statuses[status]}" for status in sorted(statuses)
            ),
        })

        observed_rows = [row for row in group if row["response_status"] == "observed"]
        observed_types = {row["_value_type"] for row in observed_rows}
        if len(observed_types) > 1:
            raise PipelineError(
                f"Numeric and categorical data share one component cell: {indicator}/{component}/{value_unit}"
            )
        if not observed_types:
            continue

        observed_type = next(iter(observed_types))
        if observed_type == "numeric":
            values = [row["_value"] for row in observed_rows]
            small = len(values) < minimum
            numeric_out.append({
                **common,
                "n_observed_band": cell_band(len(values), minimum),
                "release_status": "suppressed_small_cells" if small else "released",
                "mean": "" if small else round(statistics.fmean(values), 4),
                "median": "" if small else round(statistics.median(values), 4),
                "minimum": "" if small else round(min(values), 4),
                "maximum": "" if small else round(max(values), 4),
            })
            suppressed += int(small)
        else:
            counts = Counter(row["_value"] for row in observed_rows)
            if any(count < minimum for count in counts.values()):
                category_out.append({
                    **common,
                    "category": "ALL_CATEGORIES_SUPPRESSED",
                    "count": "SUPPRESSED",
                    "release_status": "suppressed_small_cells",
                })
                suppressed += 1
            else:
                for category, count in sorted(counts.items()):
                    category_out.append({
                        **common,
                        "category": category,
                        "count": count,
                        "release_status": "released",
                    })

    output.mkdir(parents=True, exist_ok=True)
    write_csv(output / "numeric_summary.csv", [
        "study_id", "indicator_id", "indicator_name", "measurement_domain_id", "indicator_role",
        "site_code", "unit_type", "reference_period", "observation_date", "component_code",
        "value_unit", "n_observed_band", "release_status", "mean", "median", "minimum", "maximum",
    ], numeric_out)
    write_csv(output / "category_distribution.csv", [
        "study_id", "indicator_id", "indicator_name", "measurement_domain_id", "indicator_role",
        "site_code", "unit_type", "reference_period", "observation_date", "component_code",
        "value_unit", "category", "count", "release_status",
    ], category_out)
    write_csv(output / "response_status_summary.csv", [
        "study_id", "indicator_id", "indicator_name", "measurement_domain_id", "indicator_role",
        "site_code", "unit_type", "reference_period", "observation_date", "component_code",
        "value_unit", "release_status", "record_count_band", "status_distribution",
    ], status_out)

    return {
        "groups": len(groups),
        "numeric_rows": len(numeric_out),
        "category_rows": len(category_out),
        "response_status_rows": len(status_out),
        "suppressed_groups": suppressed,
    }


def write_data_package(output: Path, manifest: dict) -> Path:
    """Write a Frictionless Data Package descriptor for derived run artifacts."""
    resources = []
    resource_specs = [
        ("numeric_summary.csv", "Numeric indicator summaries", "text/csv"),
        ("category_distribution.csv", "Categorical indicator distributions", "text/csv"),
        ("response_status_summary.csv", "Response-state summaries", "text/csv"),
        ("run_manifest.json", "Reproducibility and run manifest", "application/json"),
    ]

    for filename, title, media_type in resource_specs:
        path = output / filename
        if not path.is_file():
            raise PipelineError(f"Expected analysis output is missing: {filename}")

        resource = {
            "name": path.stem.replace("_", "-"),
            "title": title,
            "path": filename,
            "format": path.suffix.lstrip("."),
            "mediatype": media_type,
            "encoding": "utf-8",
            "bytes": path.stat().st_size,
            "hash": "sha256:" + sha256(path),
        }

        if path.suffix == ".csv":
            with path.open("r", encoding="utf-8-sig", newline="") as stream:
                header = next(csv.reader(stream), [])
            numeric_fields = {"mean", "median", "minimum", "maximum"}
            resource["profile"] = "tabular-data-resource"
            resource["schema"] = {
                "fields": [
                    {
                        "name": field,
                        "type": "number" if field in numeric_fields else "string",
                    }
                    for field in header
                ],
                "missingValues": [""],
            }

        resources.append(resource)

    descriptor = {
        "profile": "data-package",
        "name": "rhff-scoring-free-analysis",
        "title": "RHFF Scoring-Free Analysis Outputs",
        "description": (
            "Derived descriptive summaries and a reproducibility manifest from one "
            "scoring-free RHFF analysis run. This package does not contain source "
            "observation rows or participant-level records. External release still "
            "requires disclosure and authorization review."
        ),
        "created": manifest["run_timestamp_utc"],
        "resources": resources,
        "x-rhff": {
            "pipeline_version": manifest["script_version"],
            "input_sha256": manifest["input_sha256"],
            "dictionary_sha256": manifest["dictionary_sha256"],
            "composite_or_household_score_calculated": False,
            "imputation_performed": False,
            "causal_effect_estimated": False,
        },
    }
    descriptor_path = output / "datapackage.json"
    descriptor_path.write_text(
        json.dumps(descriptor, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    return descriptor_path

def run(input_path: Path, output: Path, dictionary_path: Path, minimum: int):
    if minimum < 2:
        raise PipelineError("--min-cell-size must be at least 2")
    dictionary = load_dictionary(dictionary_path)
    input_rows, columns = read_rows(input_path)
    clean = validate(input_rows, columns, dictionary)
    outputs = summarize(clean, output, minimum)
    manifest = {
        "pipeline": "RHFF scoring-free descriptive pipeline",
        "script_version": VERSION,
        "python_version": platform.python_version(),
        "run_timestamp_utc": datetime.now(timezone.utc).isoformat(),
        "input_file": input_path.name,
        "input_sha256": sha256(input_path),
        "dictionary_file": dictionary_path.name,
        "dictionary_sha256": sha256(dictionary_path),
        "input_rows": len(input_rows),
        "validated_rows": len(clean),
        "dictionary_indicators": len(dictionary),
        "minimum_cell_size": minimum,
        "outputs": outputs,
        "data_package_file": "datapackage.json",
        "composite_or_household_score_calculated": False,
        "imputation_performed": False,
        "causal_effect_estimated": False,
        "limitations": [
            "Consent and authorization values are declarations and are not independently verified.",
            "Small-cell suppression does not replace full disclosure-risk review.",
            "Descriptive values do not establish population representativeness or causation.",
            "X contextual and Q process indicators remain separate from M1-M6 household outcomes.",
        ],
    }
    (output / "run_manifest.json").write_text(
        json.dumps(manifest, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    write_data_package(output, manifest)
    return manifest


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, type=Path)
    parser.add_argument("--output-dir", required=True, type=Path)
    parser.add_argument(
        "--dictionary",
        type=Path,
        default=Path(__file__).with_name("rhff-data-dictionary.csv"),
    )
    parser.add_argument("--min-cell-size", type=int, default=5)
    args = parser.parse_args(argv)
    try:
        result = run(args.input, args.output_dir, args.dictionary, args.min_cell_size)
    except (PipelineError, OSError, csv.Error) as exc:
        print(f"RHFF pipeline error: {exc}", file=sys.stderr)
        return 2
    print(json.dumps({
        "status": "completed",
        "validated_rows": result["validated_rows"],
        "outputs": result["outputs"],
        "data_package_file": result["data_package_file"],
        "composite_or_household_score_calculated": False,
    }, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
