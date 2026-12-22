# Survey Instruments

**Status:** Instrument assembly guidance · review draft v0.1  
**Authoritative instrument versions:** [Research instrument register](../../research/instruments/README.md)

## Purpose

This directory defines how to assemble a proportionate RHFF survey from the existing instrument library. The blank instruments in research/instruments remain the authoritative item texts. This directory provides the assembly rules, selection logic and shared conventions; it does not duplicate or independently revise those instruments.

The RHFF is a measurement framework, not a fixed questionnaire. A study should select modules only after specifying its question, population, unit of analysis, context, intended use and ethical constraints.

## Existing instrument register

All instruments below are Version 0.1 review drafts. The research register is authoritative for status, linked protocol and instrument content.

| ID | Instrument | Primary mode | Coverage | Current status |
|---|---|---|---|---|
| RHP-INS-001 | [Household water-security survey](../../research/instruments/household-water-security-survey.md) | Structured interview | Water source, availability, access, cost, time and agency | Review draft |
| RHP-INS-002 | [Household time-use diary](../../research/instruments/household-time-use-diary.md) | Individual diary / assisted record | One adult's water-related activity and time | Review draft |
| RHP-INS-003 | [Key-informant interview guide](../../research/instruments/key-informant-interview-guide.md) | Semi-structured interview | Institutional roles, services and governance | Review draft |
| RHP-INS-004 | [Community participatory mapping guide](../../research/instruments/community-participatory-mapping.md) | Facilitated participatory method | Shared systems, access and priorities | Review draft |
| RHP-INS-005 | [Community discussion guide](../../research/instruments/community-discussion-guide.md) | Facilitated group discussion | Collective experience and interpretation | Review draft |
| RHP-INS-006 | [Water-source observation checklist](../../research/instruments/water-source-observation-checklist.md) | Structured observation | Non-invasive source and service observations | Review draft |
| RHP-INS-007 | [RHFF core household conditions module](../../research/instruments/rhff-core-household-module.md) | Structured interview | Household context and selected M1 conditions | Review draft |
| RHP-INS-008 | [RHFF individual agency and experience module](../../research/instruments/rhff-individual-experience-module.md) | Private individual interview | Individual experience across selected M1–M4 and M6 constructs | Review draft |
| RHP-INS-009 | [RHFF community and institutional systems module](../../research/instruments/rhff-community-institution-module.md) | Facilitated / institutional | M5 collective systems and X context | Review draft |
| RHP-INS-010 | [RHFF food–water–energy systems module](../../research/instruments/rhff-few-systems-module.md) | Structured interview / technical input | M1 food, water, energy and ecological interdependence | Review draft |

The [RHFF data dictionary and scoring-free analysis pipeline](../../research/analysis/README.md) provide the current analysis contract. They are data-analysis resources, not participant instruments.

## Assembly principles

1. **Start with a bounded question.** Do not begin with a desire to administer every available module.
2. **Name the unit of analysis.** Individual, household, care relationship, community, service, institution or ecosystem evidence is not interchangeable.
3. **Select a respondent who can credibly answer.** Household-level questions do not establish each member's experience, control or access.
4. **Map items to constructs and indicators.** Use the authoritative [indicator catalogue](../../framework/rhff-indicators.csv); preserve indicator IDs and validation labels.
5. **Specify the reference period.** Do not combine current status, previous seven days, previous 30 days and previous 12 months without explicit item-level definitions.
6. **Minimize burden and risk.** Remove questions that do not serve the research question or approved analysis.
7. **Test before use.** Review relevance, comprehension, translation, accessibility, skip logic, privacy and burden with the intended population.
8. **Version the assembled form.** Record the source instrument versions, selected items, modifications, language and approval status.

## Suggested module selection

| Research question | Potential module(s) | Important limitation |
|---|---|---|
| Are essential household services reliable and usable? | RHP-INS-001, RHP-INS-007, RHP-INS-010 | Perception, service records and technical quality are distinct evidence types |
| How is unpaid care and domestic work distributed through a day? | RHP-INS-008 plus an approved individual time-use module | One person's diary is not a complete household time-use account |
| How do people experience agency and access? | RHP-INS-008 | Sensitive items require privacy and safe referral arrangements |
| How do institutions shape service access? | RHP-INS-003 and RHP-INS-009 | Institutional accounts do not substitute for service-user experience |
| Which shared systems and local priorities matter? | RHP-INS-004 and RHP-INS-005 | Group consensus must not be presumed; protect sensitive locations and minority views |
| What is observable at a water source? | RHP-INS-006, with specialist technical methods where required | Visual observation is not laboratory evidence of water safety |

These are design prompts, not prescribed combinations or an approved study design.

## Standard item specification

Every item selected or adapted for a study should have a specification record containing:

| Field | Requirement |
|---|---|
| Item ID | Stable study-level identifier; never recycle an ID for a materially different question |
| Source | Original instrument ID, item ID and version, or a documented new-item rationale |
| Construct / indicator | RHFF indicator ID where relevant, construct and domain; distinguish X and Q from M1–M6 |
| Unit / respondent | Individual, household, relationship, community, service, institution or other declared unit |
| Exact wording | Approved wording in each language and mode |
| Response design | Options, units, coding, mutually exclusive or multiple-response status |
| Reference period | Exact dates, days, event or current-state definition |
| Skip logic | Conditions for asking, routing and recording not-asked states |
| Sensitivity | Privacy, safeguarding and disclosure risk with controls |
| Validation status | Candidate, review, cognitive, feasibility or validation evidence |
| Approval | Protocol version, ethics/permission reference and effective version |

## Shared response states

Do not collapse a refusal or missing response into zero. Use the response states supported by the RHFF analysis dictionary:

- observed
- dont_know
- not_applicable
- prefer_not
- refused
- not_asked
- not_measured
- technical_failure
- stopped

Use the exact machine-readable spelling in analytical records. For non-observed states, leave numeric and categorical value fields blank. Record why an item was not asked only when this is useful, approved and safe.

## Interview administration

Before an interview, confirm that the current protocol, instrument version, language, respondent eligibility, consent process and safe setting match the approved study. Explain the purpose in plain language, avoid implying that answers affect services or benefits, and offer a genuine opportunity to decline, pause or skip.

Interviewers should read items neutrally, avoid suggesting a preferred answer, follow approved skip logic and avoid coaching respondents toward a particular interpretation. Do not complete another person's private module on their behalf unless the approved protocol explicitly permits an accessible supported mode.

After the interview, check for inconsistent units, impossible dates, unintentional duplicate records and unhandled skip patterns. Do not pressure participants to complete missing answers or infer what they meant.

## Change control

Any change to item wording, response options, recall period, translation, mode, respondent, skip logic or scoring/derivation must be recorded. Material changes require review under the study protocol and may require an ethics amendment, renewed consent or additional validation. Never silently modify a form during fieldwork.

## Readiness checklist

- [ ] Research question, unit of analysis and intended use are specified.
- [ ] Selected items map to the authoritative catalogue or have a documented rationale.
- [ ] Source instrument and item versions are recorded.
- [ ] Language, accessibility and comprehension have been reviewed.
- [ ] Response states, units and reference periods are explicit.
- [ ] Privacy, safeguarding, refusal and referral procedures are ready.
- [ ] Required approvals and permissions are documented.
- [ ] A secure data pathway and retention plan exist.

**Current status:** The directory is a survey assembly standard for review. No instrument is approved for participant use by virtue of being listed here.
