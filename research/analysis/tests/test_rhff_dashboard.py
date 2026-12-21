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
COLUMNS = [
    "record_id","study_id","protocol_id","instrument_id","instrument_version",
    "indicator_id","site_code","unit_type","unit_code","observation_date",
    "reference_period","response_status","consent_status","authorization_status",
    "source_type","value_numeric","value_category",
]


def observation(record_id, indicator_id, numeric="", category="", status="observed"):
    return {
        "record_id": record_id,
        "study_id": "SYNTHETIC-001",
        "protocol_id": "SYNTHETIC-PROT-001",
        "instrument_id": "SYNTHETIC-INSTR",
        "instrument_version": "0.1",
        "indicator_id": indicator_id,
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
            rows = [observation(f"N{i}", "RHFF-IND-006", numeric=str(10 + i)) for i in range(6)]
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

    def test_small_category_cells_are_suppressed_as_a_whole(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source, output = root / "observations.csv", root / "out"
            rows = [observation(f"A{i}", "RHFF-IND-003", category="basic") for i in range(5)]
            rows += [observation(f"B{i}", "RHFF-IND-003", category="limited") for i in range(2)]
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
            row = observation("A1", "RHFF-IND-006", numeric="20")
            row["authorization_status"] = "pending"
            self.write_input(source, [row])
            with self.assertRaises(PipelineError):
                run(source, root / "out", DICTIONARY, 5)

    def test_missing_response_cannot_be_encoded_as_zero(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source = root / "observations.csv"
            self.write_input(source, [observation("A1", "RHFF-IND-006", numeric="0", status="prefer_not")])
            with self.assertRaises(PipelineError):
                run(source, root / "out", DICTIONARY, 5)

    def test_unknown_indicator_is_rejected(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            source = root / "observations.csv"
            self.write_input(source, [observation("A1", "RHFF-NOT-REAL", numeric="20")])
            with self.assertRaises(PipelineError):
                run(source, root / "out", DICTIONARY, 5)


if __name__ == "__main__":
    unittest.main()
