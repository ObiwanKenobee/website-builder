# Data Sovereignty Charter

**Platform:** Regenerative Home Platform (RHP)  
**Document status:** Proposed governance charter, Version 0.1 — draft  
**Prepared:** 21 December 2026  
**Accountable owner:** Designated data-governance lead, with oversight from the proposed Ethics & Data Sovereignty function  
**Review cycle:** At least annually and before a material change to data purposes, partners, technology, storage location or sharing arrangements.

> **Status notice:** This charter establishes proposed Platform rules. It does not create legal ownership rights, replace applicable data-protection law or make the CAB the legal controller of every dataset. Actual rights, responsibilities and permissions must be determined for each project, jurisdiction, data type and affected community.

## 1. Purpose

RHP works with information that can reveal intimate household circumstances, relationships, health, care, beliefs, livelihoods, location, vulnerability and access to essential resources. It may also encounter collective knowledge and information about shared places, ecosystems, institutions and community resources.

Data sovereignty is therefore a matter of dignity, power, accountability and self-determination—not simply where a server is located.

This charter defines the conditions under which RHP may collect, hold, access, analyze, infer from, combine, transfer, publish, retain or delete data. It applies to staff, researchers, contractors, funders, technology providers, partner organizations and any person acting on RHP's behalf.

## 2. Working definition

For RHP, **data sovereignty** means that individuals and legitimate collective rights-holders have meaningful authority, consistent with applicable law, over the purposes, conditions and consequences of data collection and use. It includes the practical ability to understand, question, correct, restrict, permit, refuse or seek remedy for uses of information that concerns them.

Sovereignty includes:

- **Individual agency and rights:** people can understand and exercise applicable rights concerning their personal data and participation.
- **Collective authority:** communities can establish conditions for information, knowledge and resources that are collectively governed, subject to individual rights and applicable law.
- **Purpose authority:** information is used only for specific, communicated and justified purposes.
- **Custody and access:** storage, security and access are controlled by named accountable parties.
- **Movement and sharing:** transfers and disclosures are transparent, limited and governed by appropriate permissions and safeguards.
- **Interpretive agency:** people and communities can question how information is categorized, combined, interpreted or represented.
- **Benefit and remedy:** value is not extracted without fair terms, and affected people can seek correction or redress.

Data sovereignty is not a claim that all data have one owner, that an individual can always erase every lawful record, or that a community body can waive the rights of individuals. It is a framework for accountable authority across the data lifecycle.

## 3. Non-negotiable rules

1. **No undefined purpose:** no data collection or access without a documented, specific and legitimate purpose.
2. **No unnecessary collection:** collect the minimum information required for the approved purpose.
3. **No covert extraction:** do not obtain household or community information through deception, coercion, hidden surveillance or undisclosed scraping.
4. **No public exposure:** identifiable or restricted household data must never be placed in public repositories, public issue trackers, public analytics, public demonstrations or public model prompts.
5. **No automatic secondary use:** new purposes, new recipients, new model training or new products require review and any new consent, authorization or legal basis that applies.
6. **No sale of personal or community-governed data:** sale is prohibited by default. Any proposed exceptional commercial arrangement requires explicit, informed and specific permission from affected rights-holders, review of the applicable law and a documented CAB/community decision where collective information is involved. If meaningful permission, fairness or accountability cannot be demonstrated, the arrangement must not proceed.
7. **No funder or vendor entitlement:** financing or providing technology does not create ownership or unrestricted access to information.
8. **No unilateral community claims:** an organization or representative cannot grant permissions beyond its legitimate mandate.
9. **No irreversible promises:** explain limits to withdrawal, deletion, anonymization and publication before collecting data.
10. **No unaccountable automation:** data-derived predictions or recommendations cannot remove meaningful human accountability or the ability to contest consequential decisions.

## 4. Rights-holders, roles and authority

### 4.1 Individuals

A person whose personal data are collected or inferred must receive an understandable explanation of the purpose, information, recipients, safeguards and rights applicable to the activity. Obtain valid consent where consent is the relevant basis, and respect any other applicable lawful basis and safeguards. Consent must not be treated as a blanket waiver of rights.

Provide clear routes to ask questions, access or correct information, object or withdraw where applicable, request deletion where legally available, complain and seek remedy. Explain any limits arising from legal retention duties, research integrity, irreversible anonymization or already published aggregate results.

### 4.2 Communities and collective rights-holders

Some information concerns shared resources, local knowledge, cultural practices, community boundaries, collective histories or group-level vulnerabilities. Such information may require collective authorization and conditions in addition to individual consent.

The project must identify the relevant rights-holders and legitimate governance process with the people concerned. The CAB can facilitate and monitor the process but cannot presume to represent every community. Document who was consulted, the mandate and scope of any representative, the permissions given, dissenting views, conditions, attribution, benefits and routes for review.

### 4.3 Responsible organizations and service providers

Each project must identify the data controller(s), processor(s), joint controller arrangements and sub-processors according to actual legal and operational roles. Contracts must specify purpose, instructions, confidentiality, security, access, incident reporting, deletion/return, audit rights and restrictions on reuse.

An RHP label or project title does not determine a legal role. The responsible legal entity and qualified advisers must confirm the arrangements for the particular context.

### 4.4 Governance oversight

The proposed Ethics & Data Sovereignty function should review high-risk data uses and provide independent challenge. The CAB exercises the community decision rights set out in its [charter](community-advisory-board.md). The Steering Committee oversees organizational accountability but may not override individual rights, lawful duties, independent ethics decisions or valid community permissions.

## 5. Data classification and handling

Every dataset, file, event stream, model input and research output must be classified before access or collection.

| Class | Illustrative information | Minimum handling |
|---|---|---|
| **Restricted** | Direct identifiers, contact lists, precise household location, raw audio/video, sensitive personal records, linkage keys, unredacted incident files | Named access only; encryption in transit and at rest; separate identifiers; approved storage; no public repository or general-purpose AI prompt |
| **Controlled** | Pseudonymized records, non-public community-level data, detailed field notes, limited-access analyses, commercially or institutionally confidential material | Role-based access; approved purpose; documented sharing terms; disclosure and re-identification review |
| **Open** | Public sources, methods, blank instruments, code and reviewed outputs that do not expose protected information or violate rights | Provenance and licence recorded; rights, privacy, community and disclosure review before release |

Removing names does not necessarily anonymize data. Location, rare characteristics, quotations, household composition and linked datasets may identify people. Describe data as anonymized only after a documented assessment of realistic re-identification risk.

## 6. Data lifecycle requirements

### 6.1 Before collection

Prepare a data inventory specifying each field or data source, purpose, necessity, sensitivity, rights-holders, lawful basis, responsible party, access group, storage, transfers, retention period and deletion method.

Document the following before recruitment or receipt of data:

- what will and will not be collected;
- why each item is needed;
- who can access it and for what task;
- whether a third-party provider or AI system is involved;
- whether data will leave the jurisdiction or community;
- how long information will be retained;
- when and how withdrawal, correction or deletion can be requested; and
- how community conditions and individual rights will be honored.

### 6.2 Collection and minimization

Do not collect exact GPS coordinates, national identity numbers, biometric data, contact details, detailed family information or sensitive disclosures unless necessity, proportionality, safeguards and approvals are documented.

Use study codes rather than names in working data. Keep contact details and re-identification keys separately. Avoid placing personal information in filenames, repository issues, analytics events, URLs, error logs, support tickets or demonstration environments.

Use approved devices and accounts. Do not transfer data to personal email, consumer file-sharing services, messaging groups or unapproved AI tools.

### 6.3 Storage, security and access

Use an approved storage environment with documented ownership, access controls, encryption, backups, logging, patching and incident response. Apply least-privilege access, multi-factor authentication where available, secure key management and timely removal of access when roles end.

Maintain an access register for restricted and controlled data. Review permissions periodically and after staffing, partner or system changes. Never publish secrets, credentials, raw records or linkage keys in source control.

### 6.4 Use, analysis and inference

Use data only for the stated purpose and approved methods. Record transformations, exclusions, derived variables and model versions where relevant. Do not use weak proxies to infer sensitive traits or create profiles that could expose people to stigma, discrimination, coercion or retaliation.

Separate observation from inference and prediction. Record uncertainty, missingness, bias, provenance and known limitations. People and communities should be able to challenge important errors or misrepresentations.

### 6.5 Sharing and third-party access

Before sharing, determine whether the recipient genuinely needs the information and whether the proposed disclosure is permitted. Use data-sharing agreements that specify purpose, fields, access, onward disclosure, security, retention, deletion, breach notification, audit and return of results.

Do not grant blanket access to funders, universities, governments, technology vendors or commercial partners. Public-interest status does not make every disclosure safe or lawful.

### 6.6 Cross-border transfer and data location

For every cross-border transfer or remotely accessible service, identify the destination, provider, subprocessors, legal basis, applicable safeguards, access route and risk of onward transfer. Assess localization or community-preferred custody where relevant and feasible.

Local hosting can support sovereignty but does not by itself guarantee protection; foreign hosting is not automatically impermissible. The decision must reflect the actual legal framework, security, rights-holder conditions and operational risks. Obtain specialist advice where required and document the decision before transfer.

### 6.7 Retention, archival and deletion

Set a purpose-based retention period before collection. Retain identifiable information only for as long as necessary and justified by the approved protocol, legal obligations and research integrity. Separate archival copies from active systems and restrict their use.

At the end of the retention period, securely delete or irreversibly anonymize information using a documented method. Ensure deletion or return obligations flow down to processors and partners. Record exceptions, reasons, approvals and the date of completion.

## 7. Research reuse, publication and open data

Secondary use is a new governance decision. Before reusing information for a different research question, new partner, new population, commercial service or new AI model, reassess purpose compatibility, lawful basis, consent, community conditions, ethics review and re-identification risk.

Open science should apply first to methods, code, instruments, bibliographies and carefully reviewed outputs—not automatically to participant-level data. Public release requires:

- a clear public-interest rationale;
- review of rights, consent, licences and confidentiality;
- re-identification and disclosure-risk assessment;
- review of small-cell and location-based exposure;
- applicable CAB/community authorization for collective information;
- a documented licence and citation/provenance record; and
- a plan to address corrections or harmful reuse.

Do not publish a quotation, photograph, map, case history or small-area statistic simply because a name has been removed. Obtain separate permission for identifiable attribution and imagery.

## 8. AI, model training and derived data

Personal, sensitive or community-governed data must not be submitted to a general-purpose AI service, public chatbot, model-training pipeline or external evaluation service unless the specific use has been approved, disclosed, lawful, secure and supported by the required permissions and safeguards.

RHP adopts **no model-training by default** for participant or community data. Any proposed training, fine-tuning, retrieval index, embedding generation, benchmarking or evaluation using such information is a distinct purpose requiring documented review and the permissions or other lawful basis that apply. Contracts must prevent unauthorized provider training, retention or reuse.

Derived data, embeddings, scores, predictions and inferences may still reveal information about people or communities. They must be classified and governed according to their content and realistic risks, not treated as anonymous merely because they are not raw records.

No model output should be used as the sole basis for consequential decisions about people. Provide human accountability, explanations appropriate to the context, correction and appeal routes, monitoring for disparate effects and a way to suspend harmful use.

## 9. Benefits, attribution and non-extractive practice

Where people contribute time, knowledge, records or access to shared resources, agree how they will receive results and any other promised benefit. Recognize local expertise and authorship fairly. Discuss attribution preferences—including anonymity—before publication.

Do not represent data collection as an offer of services or investment unless those commitments are real, separately authorized and resourced. Where communities contribute collective knowledge or resources, agree attribution, benefit-sharing, permitted reuse and conditions for commercial or institutional use before access is granted.

## 10. Requests, complaints and incidents

Provide accessible contact routes for data questions, access or correction requests, withdrawal, objections, complaints and suspected misuse. Record requests, identity verification where necessary, response owner, actions, timeframe and outcome.

For suspected loss, disclosure, unauthorized access, coercion or misuse:

1. protect affected people and contain the incident;
2. preserve relevant evidence without unnecessary copying;
3. notify the designated security, privacy and project leads promptly;
4. assess the data, people, locations, systems and partners involved;
5. notify affected people, ethics bodies and authorities within applicable legal and approval timeframes;
6. document remediation, decisions and lessons; and
7. do not resume the affected processing until the risk and required approvals are resolved.

Never discourage reporting, retaliate against a complainant or promise secrecy that cannot be maintained.

## 11. Governance records and assurance

For each project, maintain:

- data inventory and classification register;
- purpose and lawful-basis assessment;
- consent and community authorization records, securely separated from research data;
- controller/processor and subprocessor register;
- access and disclosure log;
- data-sharing and technology-provider agreements;
- security and privacy risk assessments;
- retention, archival and deletion schedule;
- complaints, requests and incident records;
- publication and open-data disclosure reviews; and
- audit findings, corrective actions and responsible owners.

The designated data-governance lead reports material risks, overdue actions and incidents to the Ethics & Data Sovereignty function and Steering Committee. Community-impacting concerns must also be escalated through the CAB.

## 12. Implementation priorities

Before RHP receives or collects participant or community data, the founding team should:

1. identify the responsible legal entity and actual controller/processor roles for the first project;
2. appoint a named data-governance and security lead;
3. establish the data inventory, classification and approved-storage register;
4. adopt a standard data-sharing agreement and processor due-diligence checklist;
5. establish participant request, complaints and incident channels;
6. agree local data-stewardship and community authorization processes with relevant communities;
7. approve retention and secure-deletion procedures; and
8. test the controls before any live data collection.

## 13. Related governance documents

- [Steering Committee Charter](steering-committee.md)
- [Community Advisory Board Charter](community-advisory-board.md)
- [Ethics Protocols](ethics-protocols.md)
- [Platform Ethics and Data Governance standard](../docs/ethics-and-data-governance.md)
- [Research Methodology](../docs/research-methodology.md)
- [Responsible AI Design Charter](../ai-design/design-charter.md)
- [AI Design Review Checklist](../ai-design/review-checklist.md)

---

**Sovereignty test:** Before collecting or using information, RHP must be able to explain who has authority, who benefits, who bears risk, who can say no, who can challenge the interpretation and what happens when permission is withdrawn.
