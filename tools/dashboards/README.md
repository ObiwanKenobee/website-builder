# Measurement Dashboards

**Status:** Dashboard design specification · review draft v0.1  
**Framework:** RHFF v0.2 · six provisional measurement domains

## Interactive studio

The application exposes the [Measurement & Data Studio](/measurement), which starts with labelled synthetic examples and supports import of the pipeline's `numeric_summary.csv`, `category_distribution.csv`, `response_status_summary.csv` and optional `run_manifest.json`. Imported aggregate outputs remain in browser memory for the current session; the page does not connect to a participant database or upload files to a server. Users must confirm that outputs are approved for release before import. The separate [Data Entry & Validation prototype](/collection) creates pipeline-input CSV files for fabricated testing only; it is not a secure collection environment.

## Purpose

Dashboards should make evidence understandable without hiding uncertainty, collapsing distinct experiences or exposing people. The RHFF dashboard is a descriptive and learning interface—not a household scorecard, eligibility engine, public ranking or substitute for deliberation.

## Primary views

| View | Audience | Purpose | Data boundary |
|---|---|---|---|
| Research quality | Authorized study team | Coverage, response states, data quality, protocol and instrument versions | Secure, role-restricted |
| Domain evidence | Authorized analysts and approved decision partners | Separate indicator-component summaries across M1–M6 | Approved aggregate analysis |
| Public learning | Community and public audiences | Carefully reviewed findings, methods, limitations and change over time | Disclosure-reviewed aggregates only |

The same dataset should not automatically be published to all audiences. Each view needs its own authorization, access, disclosure and interpretive controls.

## RHFF domain structure

The dashboard should preserve six separate measurement domains:

- M1 — Material Infrastructure & Resource Sovereignty
- M2 — Care & Time Justice
- M3 — Emotional & Relational Wellbeing
- M4 — Economic Resilience & Intergenerational Mobility
- M5 — Collective & Spiritual Capital
- M6 — Digital & AI Agency

Cross-domain context (X) and measurement-process checks (Q) must be shown separately. They are not additional household outcome domains and must not be included in a domain score.

## Existing analysis infrastructure

Use the [RHFF scoring-free analysis pipeline](../../research/analysis/README.md) and its [data dictionary](../../research/analysis/rhff-data-dictionary.csv) as the starting technical contract. The current pipeline produces numeric summaries, categorical distributions, response-state summaries and a run manifest. It is a research tooling draft, not a validated statistical package.

Do not create a second pipeline or dashboard-specific indicator meaning without reviewing the existing dictionary and source catalogue.

## Design requirements

- Show indicator-level results and meaningful components, not an overall flourishing score.
- Display source, unit, reference period, population, geography level, sample size, denominator and collection date.
- Distinguish observed results from derived measures, estimates, contextual information and process checks.
- Show missingness, refusals, non-response and data quality alongside substantive results.
- Display validation status prominently; candidate-unvalidated indicators must not look like established measures.
- Use comparisons only when definitions, instrument versions, populations, time periods and designs are sufficiently comparable.
- State where sample design does not support population estimates.
- Apply small-cell, secondary-suppression, location and repeated-release review before publication.
- Ensure keyboard navigation, readable labels, sufficient contrast, text alternatives and non-colour-only encoding.
- Provide an accessible narrative or table equivalent to every important chart.

## Prohibited uses

Do not use dashboard outputs to rank named households or communities, determine entitlement, allocate essential services, target enforcement, infer an individual's vulnerability, or generate automated consequential recommendations. Do not imply causation from a descriptive pattern.

## Companion specification

See [RHFF dashboard specification](rhff-dashboard-specification.md) and the [dashboard release checklist](dashboard-release-checklist.md).
