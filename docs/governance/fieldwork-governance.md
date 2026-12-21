# Fieldwork governance protocol

**Status:** design protocol for review; not a legal opinion or proof of ethical approval.  
**Applies to:** the Household Workspace, Community Intelligence and future research / coordination workflows.  
**Version:** 0.1 — 21 December 2026.

## 1. Purpose and governing rule

The platform exists to strengthen household and community agency. It must not turn participation into an extractive data pipeline, imply that a facilitator speaks for a community, or convert lived experience into an automated score.

**No persistent collection, cross-party sharing, research reuse or public release should be enabled until the relevant community, purpose, authority, retention and redress arrangements have been agreed and implemented.**

The current website workspaces are browser-memory prototypes. They do not save to a server, create accounts, synchronize records, or implement the policy checks in `src/lib/fieldwork-governance.ts`. The checks are software building blocks for a future implementation, not current UI enforcement.

## 2. Non-negotiable principles

1. **Purpose limitation:** permission for one purpose does not imply permission for research, fundraising, product development, partner sharing or publication.
2. **Scope limitation:** a grant for one project, place, group or period does not automatically extend to another.
3. **Meaningful choice:** declining participation must not reduce access to public services, aid, benefits or other support.
4. **Community authority:** a facilitator can record a process but cannot manufacture a community mandate or consensus.
5. **Data minimisation:** collect only what is necessary for a defined and agreed purpose. Prefer group-level descriptions and opaque references over personal identifiers.
6. **Contestability:** participants and communities need an accessible way to challenge records, interpretations, decisions and disclosure.
7. **Benefit and reciprocity:** explain what participants receive, how findings return to them, and who benefits from downstream research or products.
8. **Human accountability:** software may organise evidence and make trade-offs visible; it must not autonomously decide eligibility, allocate essential resources, rank households or declare a community position.

## 3. Consent contract

Consent is granular, understandable, recorded, time-bounded where appropriate and revocable. It is not inferred from attendance, silence, a leader's approval, use of a service or completion of a form.

A consent grant must identify, in plain language:

- the specific purpose and project scope;
- the types of information involved;
- permitted actions (for example, facilitation, analysis, research, quotation, aggregate publication or partner sharing);
- who may access the information and whether any external recipient is involved;
- retention and deletion arrangements;
- foreseeable risks, available safeguards and the contact / process for questions or complaints;
- the terms version, date, method and responsible role recording the choice;
- how to decline or withdraw, and what withdrawal can and cannot reverse.

A consent record in the application must use an opaque, non-identifying reference. Names, phone numbers, national identification numbers, exact household coordinates and consent documents must not be placed in general workspace records or source control.

A future system must enforce an exact match on purpose, scope, use and terms version. No wildcard or implicit inheritance is allowed. A withdrawal blocks future use from its effective time and triggers the separately documented retention / deletion process. Historical processing, legal obligations and deletion exceptions require case-specific policy and applicable legal review; the interface must not promise that every downstream copy can always be recalled.

## 4. Participation, representation and decision authority

Record these as distinct states:

- **Facilitator-drafted:** notes prepared by a facilitator and awaiting review.
- **Open deliberation:** options or questions remain unresolved.
- **Community-endorsed:** a scoped community process has explicitly authorized the claim.
- **Institutionally approved:** a named institution has acted through its own documented authority.

A community endorsement record must include a mandate reference, constituency and geographic scope, authorisation method, validity period, a summary of who participated and how, and a record of dissent / reservations or the process used to invite them. Groups absent from the process and limitations on representation must remain visible.

A community mandate does not replace statutory or institutional authority. An institutional approval does not become community endorsement. A facilitator's notes are not a mandate. The code's checks validate that declared fields are present and scope-aligned; they cannot determine whether the process was fair, representative, informed or free from coercion. That determination remains with accountable people and the community concerned.

## 5. Information classification and disclosure

Classification is assigned by an accountable human steward; it is not inferred reliably by an LLM or by the current application.

| Class | Meaning | Default handling |
| --- | --- | --- |
| **Open** | Explicitly approved for unrestricted release and cleared of personal / sensitive information | May be public, subject to attribution and licence conditions |
| **Community-governed** | Information whose access and reuse are governed by a community or participant agreement | Share only with the approved audiences and purpose |
| **Restricted** | Information requiring additional custodian control, such as confidential operational or identifiable records | No public release; access requires both documented release authority and custodian approval |
| **Prohibited** | Information the platform should not collect or disclose, including credentials, national identifiers, unnecessary precise household location, or highly sensitive personal details outside an approved specialist protocol | Do not enter, store, export or publish |

A record's classification does not itself confer permission. Access must also match an approved audience and a purpose-specific grant. Aggregation is not automatically safe: small groups, rare attributes or precise geography can re-identify people. A human disclosure review must consider this before publication.

## 6. Evidence provenance

Every evidence item intended to inform a decision should carry:

- a source label and source type;
- collection method and date;
- known limitations, uncertainty and missing perspectives;
- access basis (public source, community-authorized, participant-consented, internal record or unknown);
- a non-identifying permission / authorization reference where required;
- an applicable consent check for participant-consented material.

Keep **observation, interpretation, inference, prediction and recommendation** distinct. Record disagreement and corrections without silently overwriting history. A complete provenance record does not prove that a source is accurate, representative or sufficient; verification and interpretation require separate human review.

Evidence must not be linked to a decision unless the user can inspect its source, limitations and permission basis. Unknown permission is a hold, not an invitation to assume consent.

## 7. Future multi-party architecture

Before adding persistence, model the following records as separate entities with explicit relationships:

| Record | Responsibility |
| --- | --- |
| Workspace / tenant | Defines an accountable organisation or community boundary and data custodian |
| Participant reference | Opaque identifier kept separate from any identity vault |
| Consent grant | Purpose, scope, permitted uses, terms version, status, expiry and withdrawal |
| Mandate | Decision authority, constituency, scope, method, validity and revocation |
| Evidence item | Content reference, provenance, limitations, classification and access basis |
| Access grant | Principal / role, resource scope, permitted action, purpose and expiry |
| Decision brief | Options considered, claim type, mandate reference, reasoning, dissent, safeguards and review point |
| Project / action | Owner, resources, dependencies, delivery evidence and status |
| Outcome record | Baseline, measure definition, source, period, uncertainty and verification status |
| Audit event | Actor role, action, resource reference, purpose, timestamp and outcome |

Security and governance requirements:

- deny cross-tenant access by default; enforce authorization server-side on every read, write, search, export and background job;
- separate identity data from research / operational records; do not use a global shared participant identifier across projects;
- apply least privilege, role separation and time-limited access grants;
- use row-level / object-level authorization as defence in depth, not as a substitute for server-side policy;
- encrypt data in transit and at rest, manage keys separately, and test backup restoration;
- maintain tamper-evident audit events for access, consent changes, disclosure, mandate changes, decision approvals and exports;
- implement retention schedules, deletion workflows, legal holds, incident response and access revocation before production collection;
- prevent model training or external AI-provider disclosure unless a distinct, informed and documented permission explicitly allows it;
- publish a plain-language data notice and provide accessible routes to access, correct, contest and request deletion.

A privacy impact assessment, threat model, security review and applicable local legal / ethics review are prerequisites for production use. This document does not determine which legal regime or approval applies to a particular study.

## 8. Release gates

Do not connect the prototype to a production database until all of the following are true:

- [ ] A named data steward and accountable community governance counterpart have been agreed for the pilot.
- [ ] The pilot purpose, scope, affected groups and prohibited data have been documented with participants.
- [ ] Consent language, permitted uses, withdrawal and retention have been tested with the intended participants.
- [ ] Mandate and decision-claim rules have been agreed for the actual community context.
- [ ] Data classification, approved audiences and disclosure review are operational.
- [ ] Tenant isolation, server-side authorization, access logs and security controls have passed tests.
- [ ] Evidence provenance, correction, contest and dissent workflows exist.
- [ ] Retention, deletion, incident response, backup and restoration procedures have been exercised.
- [ ] Applicable legal, privacy, safeguarding and research-ethics reviews are complete.
- [ ] A small pilot has passed a community-led review before broader rollout.

## 9. Minimum acceptance tests

The software implementation must demonstrate that:

1. declined, withdrawn, expired, wrong-purpose, wrong-scope and wrong-version consent blocks the requested use;
2. no household or community workspace is visible across tenants without an explicit scoped grant;
3. a facilitator cannot label a brief community-endorsed without a matching community mandate and documented participation / dissent fields;
4. institutional authority cannot be represented as community endorsement;
5. prohibited information cannot be released by changing an audience or approval flag;
6. restricted information cannot be made public by a routine disclosure action;
7. evidence with unknown access basis or missing provenance is held from decision use;
8. exports and external AI processing are separately authorized and auditable;
9. withdrawal and access revocation take effect in subsequent operations;
10. no automated score, eligibility determination or resource allocation is generated from household or community records.

## 10. Current implementation boundary

The website's Household Workspace and Community Decision Studio remain ephemeral, local-only prototypes. The contracts in `src/lib/fieldwork-governance.ts` are unit-testable policy helpers, but no UI, database, authentication system or backend currently invokes them. Do not describe the platform as secure, consent-managed, multi-tenant, production-ready or compliant until those systems are implemented and independently reviewed.
