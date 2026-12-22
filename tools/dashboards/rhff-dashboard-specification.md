# RHFF Dashboard Specification

**Version:** 0.1 review draft · 22 December 2026  
**Framework:** RHFF v0.2  
**Status:** Design specification — not a validated reporting product

## 1. Product purpose

Provide a transparent interface for examining separately reported household and individual conditions, contextual factors and measurement quality. The dashboard should help researchers and authorized partners ask better questions, understand patterns and identify evidence gaps.

It must not turn the RHFF into a single number or imply that a household can be summarized by one score.

## 2. Information architecture

### A. Study overview

Display:

- study title, responsible institution and approved protocol version;
- purpose and intended use;
- population, sites at an appropriately broad level and collection period;
- sampling design and whether estimates are descriptive of the sample or support a wider inference;
- number of participating units, records and valid observations where releasable;
- instrument versions and language versions;
- data sources, fieldwork status and last refresh date;
- ethics/permission status at a high level without exposing confidential approval documents;
- key limitations and links to methods.

### B. Six RHFF domain panels

Create one panel for each measurement domain (M1–M6). Each panel should show candidate indicators separately with definition, unit, reference period, source, numerator/denominator where relevant, sample size, missingness, uncertainty and validation status.

Do not compute a domain average or composite unless a future framework version explicitly authorizes a specified, validated construct and use.

### C. Cross-domain context (X)

Show contextual indicators, reported constraint interactions and institutional or service context in a separate section. Label these as context, not as a household condition or causal explanation.

### D. Measurement quality (Q)

Show response states, instrument completion, missingness, field deviations, validation progress, data quality checks and protocol/instrument version changes separately from participant outcomes.

### E. Methods and provenance

Every displayed measure should link to its indicator definition and show the data source, instrument/item version, transformation, analysis run, denominator, exclusions, suppression status and known limitations.

## 3. Indicator card contract

Each indicator card must contain, where applicable:

| Field | Requirement |
|---|---|
| Indicator ID and name | Exact ID and label from the approved catalogue version |
| Measurement domain | M1–M6, or X/Q clearly separated |
| Validation status | Candidate-unvalidated or the evidenced status for this exact use |
| Unit of analysis | Individual, household, community, institution, source or other |
| Operational definition | Catalogue definition, with any approved study-specific derivation documented |
| Value and unit | Descriptive value with explicit unit; do not imply more precision than supported |
| Numerator / denominator | Explain included and excluded observations |
| Reference period | Exact period and how it was collected |
| Sample coverage | Number of units and coverage rate where meaningful and safe |
| Uncertainty | Confidence interval or another appropriate uncertainty summary where design supports it |
| Missingness | Missing, refused, not-applicable, not-asked and technical-failure states where reportable |
| Source and provenance | Self-report, direct observation, administrative, technical, laboratory or derived; version and run |
| Interpretation note | Caveats from the catalogue and study-specific limitations |

If a field does not apply, label it as not applicable rather than leaving an ambiguous blank.

## 4. Candidate indicator examples

The following are examples from the current catalogue, not endorsements that the indicators are validated or ready for operational use.

| Indicator | Domain | What may be displayed | Important limitation |
|---|---|---|---|
| RHFF-IND-001 — Water service reliability | M1 | Reported share of valid days when the main source was available in sufficient quantity | Does not establish water quality, affordability or equal access among members |
| RHFF-IND-017 — Unpaid care time | M2 | Participant-reported minutes or hours in the stated 24-hour period | Interpret with choice, burden, support and context; higher is not automatically worse |
| RHFF-IND-021 — Rest and discretionary time | M2 | Time-use observation alongside participant-reported adequacy | Hours alone do not establish wellbeing or adequacy |
| RHFF-IND-022 — Time autonomy | M2 | Locally tested individual responses on influence over timing and commitments | Do not infer autonomy from a diary or household-level answer |

Always retrieve the current operational definition, unit, reference period and interpretation note from the [indicator catalogue](../../framework/rhff-indicators.csv).

## 5. Comparison and trend rules

A comparison is defensible only when the study team has reviewed comparability of:

- construct and indicator definition;
- instrument item and response categories;
- language and translation;
- unit of analysis and respondent selection;
- population, sampling frame and weighting;
- reference period, season and collection mode;
- data-source coverage and technical method;
- exclusions, missingness and uncertainty.

Mark breaks in series when any material definition or instrument version changes. Do not draw a continuous trend line across incompatible versions without an explicit method and explanation.

Do not compare small groups or sites as if differences are meaningful when the design, precision or disclosure risk does not support it.

## 6. Statistical and interpretive safeguards

- Keep counts, proportions, rates, distributions, numeric summaries and qualitative themes distinct.
- Use an appropriate denominator and show it. A percentage without its denominator is incomplete.
- Report uncertainty where inferential claims are made; descriptive sample summaries must not be presented as population estimates without a valid design.
- Do not transform ordinal categories into continuous values without a justified measurement model.
- Do not treat missing values as zero.
- Do not impute missingness by default.
- Keep X and Q separate from M1–M6 outcomes.
- Keep individual and household units distinct; do not merge them without justified linkage authority.
- Report adverse, null and contradictory findings as well as positive patterns.
- Do not infer causality from cross-sectional association or from a visually compelling chart.

## 7. Privacy and disclosure control

The public dashboard must use reviewed aggregates, not participant-level records.

Before release, conduct a disclosure-risk review that considers direct and indirect identifiers, small cells, rare combinations, exact or narrow location, sensitive characteristics, repeated releases, differencing, overlapping filters and information already known locally.

The existing analysis pipeline's small-cell parameter is a demonstration control, not a universal safe threshold. The responsible data controller and disclosure reviewer must set a context-appropriate threshold and may determine that a table or breakdown must not be released at all. Apply secondary suppression when a suppressed value could be reconstructed from totals or overlapping categories.

Do not expose:
- participant names, contacts, national identifiers or linkage keys;
- exact household coordinates or addresses;
- individual diary rows or time schedules;
- raw quotations or notes without specific approval and disclosure review;
- sensitive group or community knowledge without legitimate authority and safeguards.

Suppressing a cell is not a guarantee against re-identification. Review the entire release and previous releases together.

## 8. Visual and accessibility requirements

- Use plain-language titles that state what is measured and for whom.
- Prefer small multiples and separate panels over a single composite gauge.
- Do not use red/green alone to communicate value or status.
- Provide labels, units, dates, source notes and text alternatives.
- Offer a tabular view for charts and a downloadable accessible summary where approved.
- Support keyboard navigation, screen readers, zoom and narrow screens.
- Avoid decorative precision, unnecessary decimal places and unexplained acronyms.
- Explain suppression and missingness without implying that suppressed groups have zero outcomes.

## 9. Technical data flow

The expected flow is:

**Approved study records → controlled de-identification and quality review → RHFF scoring-free analysis pipeline → disclosure review → audience-specific dashboard dataset → authorized dashboard**

The pipeline's current documented outputs are numeric_summary.csv, category_distribution.csv, response_status_summary.csv and run_manifest.json. Retain the run manifest and input/dictionary hashes in the secure study environment.

No raw source data or sensitive output should be committed to this public repository. Public dashboards should consume only release-approved aggregates from an authorized publication environment.

## 10. Decisions that must be made before implementation

- Who is the data controller and who authorizes each audience?
- Which users can see identifiable, pseudonymized and aggregate layers?
- What is the disclosure threshold and secondary-suppression method?
- Which indicators have completed the required validation for this exact use?
- Which estimates, if any, are supported by the sampling design?
- How will corrections, withdrawal requests and incident response affect published outputs?
- Who approves release, refreshes, exports and interpretation?
- What is the accessible public explanation and feedback route?

A dashboard should not be deployed for live research data until those decisions are documented and approved.
