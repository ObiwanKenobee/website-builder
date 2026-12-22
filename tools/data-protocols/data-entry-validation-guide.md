# RHFF Data Entry & Validation Guide

**Prototype:** Browser-local data-entry interface  
**Version:** 0.1 · 22 December 2026  
**Status:** Engineering prototype — fabricated test data only

## Application entry point

The /collection page provides a structured form driven by research/analysis/rhff-data-dictionary.csv. It exports the exact 18 input columns expected by research/analysis/rhff_dashboard.py.

The page is deliberately not a field deployment system. It has no authentication, authorization service, encryption at rest, secure server storage, audit log, controlled device management, or multi-user study workspace. Do not enter real participant or community data. Browser memory is not an approved research data environment.

## Dictionary mapping

The form reads the analysis dictionary rather than maintaining a second indicator list:

- indicator ID, measurement domain, research domain, item reference and instrument ID;
- value format (numeric, categorical or mixed components);
- primary unit and default value unit;
- reference period;
- single or split-component handling;
- validation status, privacy risk and interpretation notes.

For a single-component indicator, component_code=primary is enforced. For a split-component indicator, a named component is required; the form does not invent a component taxonomy. The study protocol must define allowed component codes.

## Validation rules implemented

Before a row can be added or exported, the client validates:

1. Required input fields and the exact permitted response, consent, authorization and source-type values.
2. Real calendar dates in YYYY-MM-DD format.
3. Indicator IDs against the current analysis dictionary and instrument-ID alignment.
4. Single versus split-component conventions.
5. Exactly one numeric or category value for an observed response.
6. No numeric/category value for non-observed response states.
7. Finite numeric values and concise category codes.
8. Unique record IDs and unique unit/indicator/component/date/reference-period observations.
9. No numeric and categorical values mixed within the same indicator/component/unit summary cell.
10. Spreadsheet-formula-prefixed text values blocked from CSV export.

The client checks declared consent and authorization fields only. It cannot verify genuine ethics approvals, licenses, consent records, lawful bases or site permissions. The two in-form confirmation statements are operator attestations, not institutional approval.

## Pipeline input contract

The export columns are:

record_id, study_id, protocol_id, instrument_id, instrument_version, indicator_id, component_code, value_unit, site_code, unit_type, unit_code, observation_date, reference_period, response_status, consent_status, authorization_status, source_type, value_numeric, value_category

The export contains one row per observation, indicator component, study unit and reference period. It is an input file for the Python pipeline, not a public aggregate. Store and process it only in the approved secure study environment. Do not commit it to GitHub or attach it to public issues or AI prompts.

## Required next step before real research use

A separate secure service is required. Its minimum architecture should include:

- institution-approved identity provider and authenticated accounts;
- study/tenant isolation with server-side role-based authorization;
- data-controller and processor responsibilities, approved hosting region and transfer assessment;
- encrypted transport and storage, managed secrets, key rotation and backup/recovery;
- immutable audit events for create, read, update, export, correction, access grant and deletion;
- server-side schema validation against a pinned dictionary and protocol version;
- separate identity/consent linkage storage, with stricter permissions;
- secure offline capture and synchronized conflict handling if needed;
- retention, participant-rights, incident response and approved deletion workflows;
- independent security testing, accessibility review and operational monitoring.

A Supabase or other database project should not be connected until a named institution/data controller has approved the data flow, location, processor terms, access model, retention and security design. A front-end check or a user checkbox is not a substitute for backend enforcement. See the [Secure Research Infrastructure Architecture](../../docs/secure-research-infrastructure.md), [Research Data Threat Model](../../docs/research-data-threat-model.md) and [Secure Research Platform Readiness Checklist](secure-research-readiness-checklist.md). No connected database project is currently approved for RHP live research data.

## Release gates

| Gate | Evidence |
|---|---|
| Prototype test | Synthetic records pass client and Python pipeline validation |
| Contract parity | Automated tests demonstrate the same accepted/rejected cases in TypeScript and Python |
| Secure architecture | Data controller, storage, identity, roles, encryption, audit and retention signed off |
| Ethics / legal readiness | Study-specific determinations, licensing, site permission and participant materials verified |
| Field readiness | Trained staff, safeguarding, secure devices, transfer, backup and incident response tested |
| Controlled pilot | Limited, approved pilot reviewed before expansion |

The current implementation satisfies only the UI and client-validation prototype portion. It does not satisfy the secure architecture, legal/ethics or field-readiness gates.
