# RHFF Scoring-Free Analysis Pipeline

**Version:** 0.2.1 · 22 December 2026 · **Status:** Research tooling draft, not a validated statistical package.  
**Runtime:** Python 3.10+; standard library only.

## Purpose

Validate de-identified observation records and produce descriptive summaries at indicator-component level without constructing scores. The pipeline checks schema, indicator IDs and their instrument IDs, declared authorization/consent states, response states and value types; summarizes numeric and categorical components separately; applies small-cell suppression; and records input/dictionary hashes.

It does not calculate an RHFF score, weighted index, flourishing threshold, household ranking, causal effect or population estimate. It does not impute values or automatically disaggregate by personal attributes. X context and Q process measures remain separate from M1–M6 outcomes.

The tool checks declared authorization values, not genuine ethics approvals, research licences or lawful bases. The study lead must verify actual approvals.

## Input contract

UTF-8 CSV in long format: one row per observation, indicator component, study unit and observation date/reference period. Use pseudonymous unit codes only. Do not include names, phone numbers, national IDs, account data, exact addresses, raw quotations, free-text notes or exact household coordinates.

Required fields:
- record_id (random unique row code), study_id, protocol_id;
- instrument_id, instrument_version, indicator_id;
- component_code (pre-specified sub-measure; use primary for single-component indicators);
- value_unit (explicit unit such as minutes, days, KES, proportion or category);
- site_code (broad and disclosure-reviewed), unit_type, unit_code (pseudonymous);
- observation_date (YYYY-MM-DD), reference_period;
- response_status: observed, dont_know, not_applicable, prefer_not, refused, not_asked, not_measured, technical_failure or stopped;
- consent_status: confirmed or not_applicable_authorized;
- authorization_status: approved or not_required_confirmed;
- source_type: self_report, observation, administrative, technical, laboratory or derived;
- value_numeric for numeric components, or value_category for categorical components.

A non-observed response must have both value fields blank. Indicators marked split_components require separate component codes. Mixed-components indicators can have numeric and categorical rows, but each component/unit cell must contain only one value type. Never aggregate different units (e.g. travel minutes and queue minutes, or KES and counts). Do not put qualitative free text in the analytic CSV.

## Run

From repository root:

python3 research/analysis/rhff_dashboard.py --input /secure/path/observations.csv --output-dir /secure/path/rhff-output

Optional: --dictionary research/analysis/rhff-data-dictionary.csv; --min-cell-size 5. Five is a demonstration default, not a universal privacy threshold; review may require a higher threshold or prohibit release.

Do not write sensitive source files or outputs into the public repository. Use the secure, approved study environment.

## Outputs

| File | Content |
|---|---|
| numeric_summary.csv | Indicator-component/site/unit-type/date numeric mean, median, min and max only for releasable cells |
| category_distribution.csv | Component-level category counts; full distribution suppressed if any category is a small cell |
| response_status_summary.csv | Component-level response-state counts; suppressed when any status is a small cell |
| run_manifest.json | Software, run timestamp, input/dictionary SHA-256, record counts, suppression parameter and no-score statement |
| datapackage.json | Frictionless Data Package descriptor for derived summaries and the run manifest, including relative paths, field schemas, byte sizes and SHA-256 hashes |

Outputs include component code and value unit for traceability. Record IDs and unit codes are never released. Suppression does not eliminate differencing or contextual re-identification risk.

## Interpretive rules

Numeric summaries describe observed records only. They are not population estimates unless design and weights support that inference. Means/medians are not thresholds. Ordinal/nominal values remain categories. Missingness is not zero. X/Q do not enter household outcomes. Disclosure review is still required for site names, overlapping tables and repeated releases.

## Reproducibility

Archive in the secure study environment: input and hash; RHFF catalogue/data dictionary hashes; protocol/instrument versions; Python/script version; command/parameters; run manifest and output hashes; cleaning log; analyst/reviewer; and interpretive limitations.

The synthetic example is fabricated test data, not evidence about any community. Run tests using:

python3 -m unittest discover -s research/analysis/tests -v


## Interoperable data package

Each successful run also writes `datapackage.json` using the Frictionless Data Package metadata conventions. The descriptor identifies only derived summaries and the run manifest; it does not package the source observation CSV or participant-level records. CSV resources include a field schema, UTF-8 declaration, byte size and SHA-256 hash.

The descriptor improves handoff and reproducibility, but it does not certify statistical validity, anonymization or permission to publish. Keep the output directory in the approved secure environment and complete the study's disclosure and release review before sharing any package externally.

The optional Frictionless validator can be installed separately in a research/CI environment. It is intentionally not a runtime dependency of the standard-library-only RHFF pipeline.
