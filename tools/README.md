# Measurement & Data Tools

**Platform:** Regenerative Home Platform (RHP)  
**Framework:** Regenerative Household Flourishing Framework (RHFF) v0.2  
**Version:** Tools architecture v0.1 · 22 December 2026  
**Status:** Design and review drafts — not authorization for fieldwork

## Purpose

The tools directory turns the Platform's measurement architecture into a coordinated set of practical resources for instrument assembly, time-use research, responsible field operations, data management and transparent reporting.

It is the operational layer between the conceptual framework and an approved study:

**Research question → indicator selection → instrument → approved collection → governed data → analysis → interpretation → accountable decision**

The tools are designed to support researchers and participating communities. They do not make the RHFF a universal questionnaire, validated scale, household ranking system or automated eligibility mechanism.

## Directory map

| Area | Purpose | Entry point |
|---|---|---|
| Survey instruments | Assemble proportionate, question-led RHFF survey modules from the existing instrument library | [Survey instrument guide](survey-instruments/README.md) |
| Time-use modules | Specify individual time-use collection, activity coding, diary administration and quality checks | [Time-use guide](time-use-modules/README.md) |
| Data protocols | Establish fieldwork controls, data lifecycle responsibilities, secure handling and reproducibility | [Data protocol guide](data-protocols/README.md) |

The app also includes a [Data Entry & Validation prototype](/collection). It is for fabricated test records only; it does not provide secure storage, authentication or fieldwork authorization.
| Dashboards | Define scoring-free, uncertainty-aware and disclosure-reviewed reporting | [Dashboard guide](dashboards/README.md) |

The app's [Measurement & Data Studio](/measurement) provides a browser-session interface for exploring six-domain evidence, inspecting indicator provenance and reviewing response-quality and disclosure states. It starts with clearly labelled synthetic examples and can import the analysis pipeline's aggregate CSV outputs. It is not a live database or a field-data collection system.

## Relationship to existing repository assets

This directory complements existing resources; it does not replace or silently fork them.

- [RHFF domains](../framework/rhff-domains.md) define the six provisional measurement domains and their relationship to the eight research domains.
- [RHFF indicator catalogue](../framework/rhff-indicators.csv) is the authoritative source for candidate indicator identifiers, definitions, units, reference periods, methods and validation status.
- [RHFF methodology](../framework/rhff-methodology.md) defines the measurement and interpretation principles.
- [Research instrument register](../research/instruments/README.md) contains the current study-specific and RHFF instrument drafts, RHP-INS-001–010.
- [RHFF instrument validation protocol](../research/protocols/rhff-instrument-validation.md) governs the staged validation pathway.
- [Scoring-free analysis pipeline](../research/analysis/README.md) documents the existing CSV input contract, quality checks, disclosure suppression and descriptive outputs.
- [Research methodology](../docs/research-methodology.md), [ethics and data governance](../docs/ethics-and-data-governance.md), [ethics protocols](../governance/ethics-protocols.md) and the [data sovereignty charter](../governance/data-sovereignty.md) remain the governing references for research conduct and data rights.

Where a tool document and an authoritative framework, protocol or governance document differ, pause and resolve the discrepancy with the responsible project and study leads before use. Do not treat this directory as permission to change an approved protocol.

## Non-negotiable boundaries

1. **No participant work by default.** All resources here are drafts. Recruitment, interviews, cognitive testing, observation, recording or personal-data processing require a responsible institution and study team, study-specific protocol, independent ethics determination/approval where applicable, research licensing and site permissions where required, data-controller arrangements, approved participant materials, safeguards and secure systems.
2. **Voluntary participation.** Refusal, skipping a question or withdrawing where applicable must not affect access to services, benefits, employment, education or other entitlements.
3. **Minimum necessary data.** Do not collect information merely because a form or dashboard can accommodate it.
4. **Individual experience is not household consensus.** One respondent must not be treated as the voice of every person in a household.
5. **No default composite.** Report the six measurement domains separately. Do not create an overall RHFF score, weighted index, flourishing threshold or ranking under RHFF v0.2.
6. **No consequential automation.** RHFF outputs must not determine eligibility, allocate essential services, penalize households or replace professional assessment.
7. **No public participant data.** Public repositories, issues, demonstrations and model prompts must not contain identifiable, sensitive, confidential or community-restricted records.
8. **Open methods, protected people.** Prefer publication of protocols, instrument versions, codebooks, analysis code and carefully reviewed aggregate outputs—not participant-level data.

## Lifecycle and release gates

| Gate | Required evidence before proceeding |
|---|---|
| 0. Study definition | Research question, intended use, population, unit of analysis, setting, sampling and indicator rationale |
| 1. Governance | Named sponsor, principal investigator, data controller, responsible data-protection contact and community engagement route |
| 2. Ethics and permissions | Independent ethics determination/approval, applicable licence and site permission; approved consent, safeguarding, referral and complaint arrangements |
| 3. Instrument readiness | Instrument version, language review, cognitive testing and feasibility evidence proportionate to the study |
| 4. Field readiness | Trained team, safe setting, approved devices, secure transfer, access controls and incident pathway |
| 5. Data readiness | Data inventory, dictionary, pseudonymization, access, retention, backup and deletion arrangements |
| 6. Analysis readiness | Reproducible pipeline, documented exclusions and missingness, uncertainty, version and disclosure review |
| 7. Publication readiness | Rights and permissions confirmed, small-cell and contextual disclosure review, accessible explanation and limitations |

A gate is satisfied by documented evidence and an accountable decision—not by a checklist alone.

## Suggested implementation sequence

1. Select only the survey modules required by a defined research question.
2. Use the time-use module only where daily allocation, care, rest, resource work or time autonomy are genuinely in scope.
3. Align every collected field with an indicator, construct, operational need or approved process requirement.
4. Use the data protocol to define authority, collection, separation, security and retention before data are gathered.
5. Use the dashboard specification to predefine interpretation and disclosure limits before analysis.
6. Record changes, adaptations, limitations and decisions in a versioned study record.

## Status vocabulary

- **Concept:** proposed idea, not yet an instrument or procedure.
- **Review draft:** available for expert and community review only.
- **Cognitively tested:** wording has been examined with the stated population and language; this is not full validation.
- **Feasibility tested:** operational performance has been assessed under the stated approved conditions.
- **Validated for stated use:** evidence supports a narrowly defined construct, population, language, setting and use.
- **Approved for a study:** included in the current approved protocol and supported by the required permissions.
- **Retired:** superseded or withdrawn; retain its history and do not issue it for new work.

The status of a file must never be inferred from its presence in GitHub.
