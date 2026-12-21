# RHFF Scoring-Free Analysis Pipeline

**Version:** 0.1 · 21 December 2026 · **Status:** Research tooling draft, not a validated statistical package.  
**Runtime:** Python 3.10+; standard library only.

## Purpose

Validate a de-identified, authorized long-format observation file and produce indicator-level descriptive summaries without scores.

The tool checks schema, indicator IDs, declared authorization/consent states, response states and numeric/category formats; computes numeric summaries only where the dictionary permits; produces category distributions only where disclosure controls allow; suppresses small cells; and records input/dictionary hashes in a manifest.

It does not calculate a total/domain score, weighted index, flourishing cut-off, household ranking, causal effect or population estimate. It does not impute values or automatically disaggregate by personal attributes. X contextual and Q process measures remain separate from M1–M6.

The tool checks declared authorization values; it cannot verify a genuine ethics approval, research licence or lawful basis. The study lead must verify the actual approvals.

## Input contract

UTF-8 CSV; one row per observation, indicator, study unit and observation date/reference period. Use only pseudonymous unit codes. Do not include names, phone numbers, national IDs, account data, exact addresses, raw quotations, free-text notes or exact household coordinates.

Required fields:
- record_id (random unique row code), study_id, protocol_id;
- instrument_id, instrument_version, indicator_id;
- site_code (broad and disclosure-reviewed), unit_type, unit_code (pseudonymous);
- observation_date (YYYY-MM-DD), reference_period;
- response_status: observed, dont_know, not_applicable, prefer_not, refused, not_asked, not_measured, technical_failure, stopped;
- consent_status: confirmed or not_applicable_authorized;
- authorization_status: approved or not_required_confirmed;
- source_type: self_report, observation, administrative, technical, laboratory or derived;
- value_numeric (numeric indicators only) or value_category (categorical indicators only).

A non-observed response must have both value fields blank. Do not place free-text material in the analytical CSV. Category codes must be defined in the approved instrument/codebook.

## Run

From repository root:

`python3 research/analysis/rhff_dashboard.py --input /secure/path/observations.csv --output-dir /secure/path/rhff-output`

Optional: `--dictionary research/analysis/rhff-data-dictionary.csv`; `--min-cell-size 5`. Five is a demonstration default, not a universal privacy threshold. Review may require a higher threshold or prohibit release.

Never store sensitive source files or outputs in the public repository. Use the secure, approved study environment.

## Outputs

| File | Content |
|---|---|
| numeric_summary.csv | Indicator/site/unit-type mean, median, min, max, only for permitted numeric variables and releasable cells |
| category_distribution.csv | Category counts; full distribution suppressed if any category is a small cell |
| response_status_summary.csv | Missingness/response state summaries; distribution suppressed when any status is a small cell |
| run_manifest.json | Software, run timestamp, input/dictionary SHA-256, record counts, suppression parameter and no-score statement |

No record IDs or unit codes are released. Suppression does not eliminate differencing or contextual re-identification risk.

## Interpretive rules

Numeric summaries describe observed records only. They are not population estimates unless design and weights support that inference. Means/medians are not thresholds. Ordinal/nominal values remain categories. Missingness is not zero. X/Q do not enter household outcome summaries. Disclosure review is still required for site names, overlapping tables and repeated releases.

## Reproducibility

Archive in the secure study environment: input and hash; RHFF catalogue/data dictionary hashes; protocol/instrument versions; Python/script version; command/parameters; run manifest and output hashes; cleaning log; analyst/reviewer; and interpretive limitations.

The synthetic example is fabricated test data, not evidence about any community. Run tests using:

`python3 -m unittest discover -s research/analysis/tests -v`
