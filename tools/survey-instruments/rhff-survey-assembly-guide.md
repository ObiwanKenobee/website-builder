# RHFF Survey Assembly Guide

**Version:** 0.1 review draft · 22 December 2026  
**Companion:** [Survey instrument register](README.md)  
**Status:** Design guidance only

## 1. Define the decision or learning question

Write a one-sentence research question before choosing items. Record:

- the problem and why evidence is needed;
- the intended use and the people who may use the result;
- the population, setting, language and reference period;
- the primary unit of analysis;
- who can credibly provide the information;
- what the study will not attempt to infer.

Separate descriptive, explanatory, evaluative and methodological questions. A descriptive household survey cannot by itself establish why an outcome occurred or whether a programme caused a change.

## 2. Build an indicator-to-item map

Use the authoritative RHFF catalogue. For each proposed indicator, record its ID, domain, construct, operational definition, unit, reference period, preferred method, privacy risk, validation status and permitted interpretation.

Do not force an indicator into a survey if its preferred method is observation, technical testing, an administrative source or a participatory method. Do not change its unit or definition merely to make it easier to ask.

A compact mapping table:

| Study question | Indicator ID | Candidate item / source | Respondent or source | Unit | Decision use |
|---|---|---|---|---|---|
| [Question] | [RHFF-IND-### or X/Q] | [Item ID / record / observation] | [Who or what] | [Unit] | [Bounded use] |

## 3. Select the minimum sufficient modules

Choose only modules needed to answer the question. Keep the following distinctions visible:

- household conditions and individual experience;
- respondent reports and direct observations;
- institutional or administrative records and participant accounts;
- cross-domain context (X) and measurement-process checks (Q);
- measurement domains M1–M6 and the wider research domains D1–D8.

Avoid administering modules because they are available. A longer questionnaire can increase fatigue, missingness and disclosure risk without improving the answer.

## 4. Sequence the interview

A possible order, to be adapted and tested:

1. Explain the study and complete the approved consent process.
2. Confirm the respondent's eligibility and the unit being discussed.
3. Ask low-sensitivity context items needed to interpret responses.
4. Ask selected service or resource modules.
5. Ask private individual-experience items in a setting where answers cannot be overheard.
6. Offer any optional time-use diary or follow-up component only if separately explained and approved.
7. Close with participant questions, safe feedback and approved referral information.

Sensitive items should not be placed in a group setting or asked in the presence of someone who may influence answers. A participant should not be forced to answer a question that feels unsafe.

## 5. Write questions carefully

Each question should:

- ask one principal concept at a time;
- use familiar, neutral and non-stigmatizing words;
- identify the subject, unit and time period;
- avoid implying that one answer is socially desirable;
- avoid assumptions about household roles, family structure, gender, faith, disability or access to technology;
- distinguish availability, access, quality, affordability, agency and satisfaction;
- avoid asking respondents to calculate totals they are unlikely to know;
- offer a safe route to say they do not know, that it does not apply, or that they prefer not to answer.

Where a recognized validated instrument is appropriate, preserve its wording, scoring, response categories and attribution conditions. Adaptation may remove the basis for the original validation claim.

## 6. Specify response options and units

Use a consistent response-state layer separate from the substantive answer. The standard states are documented in the [instrument register](README.md) and [analysis data dictionary](../../research/analysis/rhff-data-dictionary.csv).

For numeric items, define:

- permitted range and unit;
- decimal precision where needed;
- whether zero is a meaningful observed value;
- the recall period and denominator;
- whether the value is reported, observed, derived or administrative.

For categorical items, define valid codes, whether multiple selection is permitted, and how "other" responses are handled. Do not place free-text explanations of sensitive circumstances in routine analytical exports.

## 7. Translation and accessibility

Maintain a source-language master and separate language versions. Record translator, reviewer, date, version, terminology decisions and unresolved concepts. Translation should preserve meaning, not merely words. Back-translation may help identify discrepancies but does not prove cultural or measurement equivalence.

Test the items with people who reflect the intended language and access needs. Provide approved oral, large-print, sign-language, easy-read or supported options where appropriate. Do not assume that a household member is an appropriate interpreter for private questions.

## 8. Cognitive and feasibility review

Before any participant-facing test, establish whether it is research with human participants and obtain the required ethics determination, approvals and permissions. Cognitive testing is not exempt simply because a questionnaire is unfinished.

Under an approved process, examine:

- what participants think the question is asking;
- how they recall or estimate the requested information;
- how they choose a response;
- whether response categories fit their experience;
- whether a question feels intrusive, blaming, confusing or unsafe;
- whether the language and administration mode work;
- completion time, fatigue, interruption and missingness.

Keep a versioned issue log and explain why items were retained, revised, restricted or removed.

## 9. Data capture and quality

Use the current RHFF long-format data contract. Every observation should be traceable to its protocol, instrument version, indicator, component, unit, reference period, source type and response state.

Quality review should detect invalid codes, impossible dates, invalid units, duplicate record IDs, inconsistent skip patterns and mismatches between response status and value fields. A quality flag is not permission to overwrite a respondent's answer. Keep original values and record any approved correction with provenance.

## 10. Interpretation boundaries

Report denominator, missingness, sample design, uncertainty, site and time context, source type and validation status. Do not infer that a household-wide condition applies equally to every member. Do not interpret higher time spent in care as automatically harmful or lower time as automatically beneficial.

Do not calculate an overall RHFF score, rank households, set service eligibility, predict individual vulnerability or make causal claims from a descriptive survey. Keep context (X) and process (Q) measures separate from M1–M6 outcomes.
