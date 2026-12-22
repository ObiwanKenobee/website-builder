import csv
import json
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from rhff_dashboard import PipelineError, run  # noqa: E402

DICTIONARY = ROOT / "rhff-data-dictionary.csv"
EXAMPLE = ROOT / "examples/synthetic-observations.csv"
with DICTIONARY.open("r", encoding="utf-8", newline="") as dictionary_stream:
    INSTRUMENT_BY_INDICATOR = {
        row["indicator_id"]: row["instrument_id"]
        for row in csv.DictReader(dictionary_stream)
    }
COLUMNS = [
    "record_id", "study_id", "protocol_id", "instrument_id", "instrument_version",
    "indicator_id", "component_code", "value_unit", "site_code", "unit_type", "unit_code",
    "observation_date", "reference_period", "response_status", "consent_status",
    "authorization_status", "source_type", "value_numeric", "value_category",
]


def observation(record_id, indicator_id, numeric="", category="", status="observed",
                component="primary", value_unit=None):
    return {
        "record_id": record_id,
        "study_id": "SYNTHETIC-001",
        "protocol_id": "SYNTHETIC-PROT-001",
        "instrument_id": INSTRUMENT_BY_INDICATOR.get(indicator_id, "SYNTHETIC-INSTR"),
        "instrument_version": "0.1",
        "indicator_id": indicator_id,
        "component_code": component,
        "value_unit": value_unit or ("minutes" if numeric else "category"),
        "site_code": "SITE-SYN",
        "unit_type": "household",
        "unit_code": "UNIT-" + record_id,
        "observation_date": "2026-12-21",
        "reference_period": "synthetic_period",
        "response_status": status,
        "consent_status": "confirmed",
        "authorization_status": "approved",
        "source_type": "self_report",
        "value_numeric": numeric,
        "value_category": category,
    }


class RhffDashboardTests(unittest.TestCase):
    def write_input(self, path, rows):
        with path.open("w", encoding="utf-8", newline="") as stream:
            writer = csv.DictWriter(stream, fieldnames=COLUMNS)
            writer.writeheader()
            writer.writerows(rows)

    def test_numeric_and_category_outputs_are_scoring_free(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source, output = root / "observations.csv", root / "out"
            rows = [observation(f"N{i}", "RHFF-IND-006", numeric=str(10 + i),
                                component="travel_time", value_unit="minutes") for i in range(6)]
            rows += [observation(f"C{i}", "RHFF-IND-003", category="basic") for i in range(6)]
            self.write_input(source, rows)
            manifest = run(source, output, DICTIONARY, 5)
            self.assertFalse(manifest["composite_or_household_score_calculated"])
            with (output / "numeric_summary.csv").open(encoding="utf-8") as stream:
                numeric = list(csv.DictReader(stream))
            self.assertEqual(numeric[0]["release_status"], "released")
            self.assertEqual(numeric[0]["median"], "12.5")
            with (output / "category_distribution.csv").open(encoding="utf-8") as stream:
                categories = list(csv.DictReader(stream))
            self.assertEqual(categories[0]["count"], "6")
            saved = json.loads((output / "run_manifest.json").read_text(encoding="utf-8"))
            self.assertFalse(saved["imputation_performed"])


            package = json.loads((output / "datapackage.json").read_text(encoding="utf-8"))
            self.assertEqual(package["profile"], "data-package")
            self.assertFalse(package["x-rhff"]["composite_or_household_score_calculated"])
            resource_names = {resource["name"] for resource in package["resources"]}
            self.assertEqual(
                resource_names,
                {
                    "numeric-summary",
                    "category-distribution",
                    "response-status-summary",
                    "run-manifest",
                },
            )
            for resource in package["resources"]:
                self.assertFalse(resource["path"].startswith("/"))
                self.assertRegex(resource["hash"], r"^sha256:[0-9a-f]{64}$")
                self.assertGreater(resource["bytes"], 0)

    def test_repository_synthetic_example_matches_the_dictionary_contract(self):
        with tempfile.TemporaryDirectory() as temp:
            output = Path(temp) / "out"
            manifest = run(EXAMPLE, output, DICTIONARY, 5)
            self.assertEqual(manifest["validated_rows"], 12)
            self.assertFalse(manifest["composite_or_household_score_calculated"])

    def test_split_components_are_summarized_separately(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source, output = root / "observations.csv", root / "out"
            rows = [
                observation(f"T{i}", "RHFF-IND-006", numeric="10",
                            component="travel_time", value_unit="minutes") for i in range(5)
            ]
            rows += [
                observation(f"W{i}", "RHFF-IND-006", numeric="20",
                            component="waiting_time", value_unit="minutes") for i in range(5)
            ]
            self.write_input(source, rows)
            run(source, output, DICTIONARY, 5)
            with (output / "numeric_summary.csv").open(encoding="utf-8") as stream:
                results = list(csv.DictReader(stream))
            self.assertEqual({row["component_code"] for row in results}, {"travel_time", "waiting_time"})
            self.assertEqual({row["mean"] for row in results}, {"10.0", "20.0"})

    def test_mixed_components_do_not_combine_numeric_and_category(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source, output = root / "observations.csv", root / "out"
            rows = [observation(f"A{i}", "RHFF-IND-007", numeric="15",
                                component="cost_amount", value_unit="KES") for i in range(5)]
            rows += [observation(f"B{i}", "RHFF-IND-007", category="tradeoff",
                                 component="reported_difficulty", value_unit="category") for i in range(5)]
            self.write_input(source, rows)
            run(source, output, DICTIONARY, 5)
            with (output / "numeric_summary.csv").open(encoding="utf-8") as stream:
                numeric = list(csv.DictReader(stream))
            with (output / "category_distribution.csv").open(encoding="utf-8") as stream:
                categorical = list(csv.DictReader(stream))
            self.assertEqual(len(numeric), 1)
            self.assertEqual(len(categorical), 1)

    def test_small_category_cells_are_suppressed_as_a_whole(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source, output = root / "observations.csv", root / "out"
            rows = [
                observation(f"A{i}", "RHFF-IND-003", category="basic")
                for i in range(5)
            ]
            rows += [
                observation(f"B{i}", "RHFF-IND-003", category="limited")
                for i in range(2)
            ]
            self.write_input(source, rows)
            run(source, output, DICTIONARY, 5)
            with (output / "category_distribution.csv").open(encoding="utf-8") as stream:
                categories = list(csv.DictReader(stream))
            self.assertEqual(len(categories), 1)
            self.assertEqual(categories[0]["count"], "SUPPRESSED")
            self.assertEqual(categories[0]["release_status"], "suppressed_small_cells")

    def test_unapproved_record_is_rejected(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source = root / "observations.csv"
            row = observation("A1", "RHFF-IND-006", numeric="20",
                              component="travel_time", value_unit="minutes")
            row["authorization_status"] = "pending"
            self.write_input(source, [row])
            with self.assertRaises(PipelineError):
                run(source, root / "out", DICTIONARY, 5)

    def test_missing_response_cannot_be_encoded_as_zero(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source = root / "observations.csv"
            self.write_input(source, [
                observation("A1", "RHFF-IND-006", numeric="0", status="prefer_not",
                            component="travel_time", value_unit="minutes")
            ])
            with self.assertRaises(PipelineError):
                run(source, root / "out", DICTIONARY, 5)

    def test_unknown_indicator_is_rejected(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source = root / "observations.csv"
            self.write_input(source, [observation("A1", "RHFF-NOT-REAL", numeric="20")])
            with self.assertRaises(PipelineError):
                run(source, root / "out", DICTIONARY, 5)


    def test_repository_synthetic_example_matches_the_dictionary_contract(self):
        with tempfile.TemporaryDirectory() as temp:
            output = Path(temp) / "out"
            manifest = run(EXAMPLE, output, DICTIONARY, 5)
            self.assertEqual(manifest["validated_rows"], 12)
            self.assertFalse(manifest["composite_or_household_score_calculated"])


if __name__ == "__main__":
    unittest.main()
