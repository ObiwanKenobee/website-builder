# Data Management Protocol

**Protocol:** RHP-DATA-002  
**Version:** 0.1 review draft · 22 December 2026  
**Status:** Draft standard — implementation requires study-specific approval

## 1. Purpose and governing principles

This protocol defines a minimum data lifecycle for RHP studies. It operationalizes purpose limitation, data minimization, privacy, accountability, data sovereignty and reproducibility.

For each study, the responsible institution and data controller must determine actual legal roles, lawful basis, participant rights, transfer requirements, retention obligations and security controls. This document is not legal advice and does not itself make any processing lawful.

## 2. Data inventory before collection

Create a secure inventory for every data category and data flow. Record:

| Inventory field | Required description |
|---|---|
| Data category | Contact, consent, survey, diary, audio, image, observation, administrative, technical or derived |
| Purpose | Specific research purpose and intended use |
| Necessity | Why the field or source is needed and why a less intrusive alternative is inadequate |
| Rights-holders | Individuals and any relevant collective rights-holders |
| Sensitivity | Personal, sensitive, confidential, location-sensitive or public-safe classification |
| Responsible party | Controller, processor, joint controller and operational owner as applicable |
| Authority | Lawful basis, consent/authorization and community permission where relevant |
| Access | Named role groups and approval route |
| Location and transfer | Storage region, provider, processors, cross-border or remote access |
| Retention | Period, rationale, review date and deletion method |
| Sharing | Recipients, purpose, fields, agreement and onward-disclosure restriction |

Do not collect exact GPS, national identity numbers, biometric data, contact details or detailed sensitive disclosures unless necessity, proportionality, authority and safeguards are specifically documented and approved.

## 3. Separate identity, consent and research records

Where contact or identity information is needed, maintain it in a separately secured system from research responses. Store the linkage key separately with stricter access. A pseudonymous code is not anonymous data while a linkage key or other reasonable re-identification route exists.

Signed consent records and participant contact lists must not be stored in the same analytical dataset as survey answers. Use a non-identifying reference to the separately held authorization record only where the approved data model requires it.

Never place identifiable records, linkage keys, raw participant notes or private research data in this public GitHub repository.

## 4. Data structure and quality

Use the current RHFF scoring-free analysis contract and data dictionary. The expected analytical format is long-form CSV: one row per observation, indicator component, study unit and observation date/reference period.

Required fields and response states are defined in [research/analysis](../../research/analysis/README.md) and [rhff-data-dictionary.csv](../../research/analysis/rhff-data-dictionary.csv). Do not create a conflicting parallel schema without a reviewed and versioned change.

Minimum quality rules:

- use random record IDs and pseudonymous unit codes;
- preserve exact instrument, protocol, indicator and dictionary versions;
- identify primary unit of analysis and value unit;
- store the reference period and source type;
- keep the RHFF response states distinct;
- leave value fields blank for non-observed response states;
- preserve original data and use an auditable correction log;
- distinguish reported, observed, administrative, technical, laboratory and derived values;
- do not infer zero from missingness or impute without an approved method;
- do not enter free-text narratives, personal identifiers or exact coordinates in the analytical CSV.

The current pipeline validates declared consent and authorization states but cannot verify that approvals or consent are genuine. The accountable study lead must verify actual authority records outside the code.

## 5. Access control and security

Apply controls proportionate to the risk and sensitivity of each dataset:

- role-based, least-privilege access; access must be approved and time-limited where possible;
- unique user accounts, strong authentication and multi-factor authentication where available;
- encryption in transit and at rest using institutionally approved systems;
- managed devices, screen locks, endpoint protection and secure offline procedures;
- access logging and periodic review of users, permissions and exports;
- encrypted backups with access restrictions and tested restoration;
- secure deletion of local temporary copies and removable media;
- processor and vendor contracts that prohibit unauthorized reuse, onward sharing, retention or training;
- no shared accounts, credentials in code, public issue attachments or unapproved cloud drives.

Do not assume a public Git repository, personal device or general file-sharing account is an approved research data environment.

## 6. Transfers and sharing

Before a transfer, verify recipient identity, purpose, lawful authority, minimum fields, security, location, retention, onward disclosure and deletion/return requirements. Use an approved data-sharing agreement and maintain a transfer log.

Community authorization and individual rights may both apply. One does not automatically replace the other. Funding, technical support or institutional status does not confer unrestricted data access.

For cross-border or remote access, assess the destination, provider, subprocessors, legal safeguards and risks of onward transfer. Record the decision before access begins.

## 7. Analysis, derived data and AI

Use the RHFF scoring-free pipeline for descriptive summaries where appropriate. It does not create an overall RHFF score, weighted index, flourishing threshold, household ranking, causal estimate or population estimate by default. Analyses must report design limitations, missingness, denominators, uncertainty and disclosure review.

Derived data, linkages, embeddings, model inputs and synthetic datasets can create new risks. Treat them as new data assets with recorded purpose, provenance, access and release controls.

**No participant or community data may be submitted to a public or general-purpose AI service by default.** Any proposed use for translation, transcription, coding, retrieval, evaluation, model training or product development requires a separate assessment of confidentiality, provider retention, legal basis, consent/authorization, community conditions and study approvals. Do not allow provider training or secondary use unless expressly reviewed and authorized.

## 8. Retention, archival and deletion

Before collection, define a purpose-based retention period and review date for each data category. The period must reflect the approved protocol, legal duties, institutional research-integrity rules and participant information. Do not use indefinite retention by default.

Document:

- active-use retention and reason;
- archival location, purpose and access restrictions;
- whether withdrawal, correction or deletion is possible at each lifecycle stage;
- how backups and processor copies are handled;
- secure deletion or irreversible anonymization method;
- exceptions, approving authority and completion evidence.

Explain limits to withdrawal or deletion before collection, including where information has been irreversibly anonymized, lawfully retained or included in published aggregate outputs.

## 9. Incident response

For suspected loss, unauthorized access, disclosure, alteration, malware, re-identification or misuse:

1. protect participants and contain the incident using the approved security plan;
2. notify the designated study lead and data-protection/security contact immediately through the approved route;
3. preserve relevant logs and evidence without spreading the exposed data;
4. assess affected data, people, locations, recipients, possible harm and continuing access;
5. follow applicable institutional, ethics, contractual and legal notification requirements;
6. document decisions, remedial measures, participant support and closure;
7. do not resume the affected processing until the responsible authority approves the response.

Do not investigate or publicly disclose an incident through a GitHub issue or public repository.

## 10. Publication and open science

Publish safe methods before participant data: protocols, blank instruments, codebooks, software, synthetic examples and analysis code where licensing and governance permit.

Before releasing any output, review consent and authority, confidentiality, small cells, combinations of variables, geographic specificity, repeated releases, sensitive community knowledge, quotations, licences and potential downstream use. Suppression alone does not eliminate re-identification risk.

Publicly released summaries must include provenance, version, population, period, denominator, uncertainty, missingness, limitations and an accessible explanation. Never publish participant-level microdata by default.

## 11. Reproducibility record

Archive securely for each analysis run:

- approved input and its cryptographic hash;
- protocol, instrument, codebook and dictionary versions;
- script/software version and execution parameters;
- data-cleaning and correction log;
- run manifest and output hashes;
- analyst and reviewer roles;
- disclosure decision and released outputs;
- interpretation, uncertainty and known limitations.

Keep this record in the approved study environment. Do not use public commits as a substitute for a protected audit trail.
