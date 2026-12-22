# Secure Research Infrastructure Architecture

**Platform:** Regenerative Home Platform (RHP)  
**Document status:** Architecture decision record, draft v0.1  
**Prepared:** 22 December 2026  
**Applies to:** RHFF research collection, validation, storage, analysis and controlled release  
**Decision owner:** To be appointed by the responsible institution/data controller  
**Review trigger:** Before selecting a hosting region/provider, enabling any live study, changing data classes or permitting a new recipient.

> **Current status:** Design only. No production research database, identity service, private storage bucket, security control or institutional approval is established by this document. The /collection page remains a browser-local prototype for fabricated records only. Do not enter real participant or community data.

## 1. Decision

Adopt a gated, study-scoped architecture with:

1. An authenticated application boundary using the existing TanStack Start server layer.
2. A managed PostgreSQL database with row-level security (RLS) as the system of record.
3. Database-backed study memberships and role checks; authorization is evaluated against current membership records, not editable profile metadata.
4. Separate restricted stores for identity linkage and consent evidence.
5. Private object storage for approved documents and attachments.
6. Server-side validation against a pinned RHFF dictionary, instrument version and approved study protocol.
7. Append-only application audit events, with privileged/security logs copied to a separately controlled destination.
8. A separate, controlled analysis environment that runs the existing scoring-free Python pipeline and publishes only reviewed aggregates.
9. Explicit governance, ethics, legal, security and operational release gates before participant data is accepted.

**Candidate implementation:** Supabase Auth, PostgreSQL and private Storage may be used after project-specific due diligence. The candidate is not a commitment to a vendor or a finding that any existing project is suitable. The application should preserve a replaceable server-side data-access boundary so the research model is not coupled to one provider.

**No deployment is authorized by this architecture decision.** The current connected Supabase projects are inactive, and no dedicated, approved RHP research environment has been selected. Do not reactivate, create, upgrade or provision a project under this document. Project selection, hosting region and any charge require their own decision.

## 2. Design principles

- **Purpose before collection:** every study has a named controller, protocol, lawful basis, approvals, retention schedule and participant-facing explanation.
- **Default deny:** unauthenticated users have no access to research data; authenticated users receive only the minimum privileges needed for an assigned study.
- **Study isolation:** every research row is scoped to a study and tenant. A user cannot infer access to another study from knowing an identifier or URL.
- **Separate identity from evidence:** names, contacts, precise location and signed consent artefacts are not stored in analytical observations.
- **Human accountability:** no automated score, ranking, eligibility decision or consequential recommendation is inferred from the RHFF domains.
- **Reproducibility without exposure:** dictionary, protocol, code and software versions are recorded; participant-level records remain in approved secure systems.
- **No public-data shortcuts:** public GitHub, public issue trackers, client analytics, demonstration fixtures and general-purpose AI prompts are not research storage.
- **Recoverability and reversibility:** access revocation, incident response, retention, deletion and tested recovery are designed before launch.

## 3. Scope and non-goals

### In scope

Study onboarding; staff identity and authentication; study and tenant membership; protocol and instrument version control; de-identified observations; consent/authorization status verification; restricted identity linkage; audit events; secure file storage; data correction; export approval; pipeline execution; disclosure review; retention and deletion.

### Not in scope for the first secure release

- Public participant self-registration.
- Anonymous or unauthenticated collection.
- Automated household flourishing scores, weighted indices, thresholds or rankings.
- Cross-study pooling or secondary use by default.
- Model training, embedding generation or AI inference on participant data.
- Offline browser persistence or background sync.
- Public APIs, public dashboards or real-time data feeds.
- Multi-country transfers before a separate legal and community review.

These are intentionally deferred. Offline capture, especially, creates a device-loss and shared-device risk that is not solved by a local password or browser cache.

## 4. Trust boundaries and data flow

1. **Field user:** signs in through the approved identity service using a managed account and a strong authentication factor.
2. **Application boundary:** the browser talks to the TanStack Start server/API over HTTPS. The browser never receives a database service-role credential or other privileged secret.
3. **Authorization boundary:** the server validates the session, checks study membership and role, and passes user-scoped identity to database policies. Every request is checked again by the database; the UI is not an authorization control.
4. **Research store:** de-identified observations and study metadata are stored in restricted schemas with RLS. Identity linkage and consent evidence are separated and have narrower access.
5. **Object store:** documents are stored in private buckets. Access is authorized for a specific object and study; public object URLs are not used.
6. **Analysis boundary:** only approved, de-identified study extracts are transferred to a restricted analysis environment. The RHFF Python pipeline validates the extract and creates scoring-free descriptive outputs.
7. **Release boundary:** a disclosure reviewer checks small cells, overlapping tables, geography, differencing risk, provenance and permitted audience. Only approved aggregate files reach the public Measurement Studio.

The public /measurement dashboard is a presentation surface, not a secure research repository. It must not connect to raw records or expose internal identifiers.

## 5. Logical data model

The following is a logical model, not an executable migration. Exact columns, constraints, retention rules and indexes must be reviewed against a named study protocol before implementation.

| Data area | Proposed entities | Required boundary |
|---|---|---|
| Tenant and study administration | tenants, studies, study_memberships | Tenant and study scoped; membership records are the source of authorization |
| Protocol control | protocol_releases, instrument_releases, approval_register | Immutable version references; approval status must point to verifiable evidence and a responsible reviewer |
| Research observations | observations, observation_corrections | De-identified; preserve the existing 18-column RHFF contract plus server-generated provenance and scope keys |
| Consent and authorization | consent_events, community_authorizations | Restricted schema/storage; separate from analysis records; access only for roles that must verify participation |
| Identity linkage | subject_linkage | Separate restricted database area or separately encrypted store; no analyst access |
| Files | file_registry and private object bucket | No public bucket; opaque object names; study-scoped metadata and access checks |
| Operations | audit_events, export_jobs, access_reviews, incidents, rights_requests | Least-privilege access; sensitive case details kept separate from general operational logs |

### Observation record constraints

- Preserve the current fields: record_id, study_id, protocol_id, instrument_id, instrument_version, indicator_id, component_code, value_unit, site_code, unit_type, unit_code, observation_date, reference_period, response_status, consent_status, authorization_status, source_type, value_numeric and value_category.
- Add server-controlled tenant scope, ingestion timestamp, dictionary version/hash, source-device reference where approved, actor identifier, correction lineage and request/correlation identifier.
- The browser must not choose or override tenant scope, actor identity, approval state, dictionary hash or audit metadata.
- Keep a pseudonymous unit_code in the analytical table. Do not place names, national IDs, phone numbers, email, exact address, raw audio, open narrative or exact household coordinates in the RHFF analytic CSV.
- An observed record must contain exactly one value representation. A non-observed response must contain neither numeric nor categorical values.
- Preserve refusals, uncertainty, non-applicability and technical failures as response states; never coerce them to zero.
- X context and Q process measures remain separate from M1–M6 household-condition domains. Do not create a single household flourishing score.

### Consent is not a checkbox

The current consent_status and authorization_status columns are declarations in a synthetic-data prototype. In a secure service, the server must verify a current, applicable consent/authorization event or documented lawful basis before accepting a record. The evidence must identify the protocol and instrument version, purpose/scope, status, time, responsible operator and applicable withdrawal or expiry state.

Do not treat an operator attestation, a completed browser checkbox or a populated CSV field as proof of consent, ethics approval, licensing, community authorization or lawful processing. A withdrawal or suspension must block new collection immediately and trigger the study's approved review workflow. The treatment of already collected records must follow the protocol, applicable law and the participant-facing explanation; do not promise automatic erasure where that would be misleading or unlawful.

## 6. Identity, roles and authorization

Use named accounts; prohibit shared fieldworker accounts. Assign access through an active membership in a specific study. Roles are scoped to the study and are not global permissions.

| Role | Minimum allowed capability | Explicit restriction |
|---|---|---|
| Platform operator | Operate infrastructure, rotate secrets, restore service | No routine research-content access |
| Principal investigator / study lead | Manage an approved study, request access, approve study-scoped exports | Cannot override controller, ethics, community or participant restrictions |
| Data steward | Validate and correct assigned study records; manage data quality | No identity-linkage access unless separately justified |
| Fieldworker | Create records for assigned sites/study; view own permitted submissions | No bulk export, no cross-study search, no access to linkage keys |
| Analyst | Work with approved de-identified extracts | No consent documents, direct identifiers or linkage table |
| Ethics / privacy reviewer | Review approval and compliance metadata relevant to their remit | No general research dataset access by default |
| Auditor | Read defined audit and control evidence | No write access to research records |
| Community reviewer | Review approved community-level summaries and release decisions | No participant-level data unless a specific, approved role requires it |

Authorization requirements:

- Use the authenticated user ID and a database membership check scoped to both tenant and study.
- Treat role assignment as a controlled administrative operation with a documented reason, approver, expiry/review date and audit event.
- Do not authorize with user-editable profile metadata. Do not make authorization depend solely on a long-lived JWT role claim that may remain stale after revocation.
- Do not use the broad “authenticated” role as the entire policy. Every data operation must also prove the user's active membership and permitted study role.
- RLS must be enabled on every table in an exposed schema. Keep restricted schemas out of the public Data API where possible and retain RLS as defence in depth.
- Insert/update policies must check the new row's tenant, study and allowed role. Updates need a matching read policy and both a row predicate and a new-row check.
- Views must not accidentally bypass row security. On supported PostgreSQL versions, use security-invoker views; otherwise keep sensitive views in a non-exposed schema and deny broad access.
- Avoid SECURITY DEFINER functions. Any exceptional privileged function requires a separate threat review, a fixed search_path, explicit identity/authorization checks, narrow EXECUTE grants and independent tests.
- No anon access to participant, consent, linkage, export or audit tables.

## 7. Application and API controls

- Keep all privileged credentials server-side. A publishable client key is not a substitute for authorization; a service-role/secret key must never be shipped to the browser.
- Validate session authenticity and current study membership on each operation.
- Use the same dictionary and validation contract on the server as the TypeScript client and Python pipeline. Pin dictionary and protocol versions to each study.
- Reject unknown fields, mismatched instrument/indicator pairs, invalid component codes, invalid dates, duplicate observations, mixed value types, formula-injection content and undeclared response states.
- Use idempotency keys for retry-safe submissions. Return stable, non-sensitive error codes; do not leak record values or existence of another tenant's records through error messages.
- Record corrections as a new event or a versioned change with old/new value access restricted to authorized reviewers. Never silently overwrite the original value.
- Require a reason and elevated review for bulk reads, exports, role changes, consent override, deletion and restoration.
- Rate-limit authentication, record creation, export and administrative endpoints. Add CSRF protections appropriate to the chosen session mechanism and validate request origin.
- Redact tokens, cookies, participant values, identifiers and signed links from application logs, error reporting and analytics.

## 8. Storage, encryption and keys

- Select hosting location only after the data controller has assessed the applicable Kenya and partner-country legal requirements, transfer safeguards, institutional terms and community expectations. Geographic proximity alone is not a sufficient region-selection rule.
- Require TLS for application, database and object-storage traffic. Confirm provider encryption-at-rest, backup scope and key-management terms before onboarding data.
- Use managed secret storage, separate environment secrets, least-privilege credentials, rotation and documented emergency revocation.
- Keep identity-linkage material separately encrypted with keys controlled independently from routine analytics access. Do not store the key beside the ciphertext.
- Use private object buckets. Store opaque object keys rather than names or personal details. Issue provider-generated, narrowly scoped, short-lived signed URLs only after authorization; do not hand-roll storage tokens.
- Test backup restoration and deletion from active storage, replicas, exports and backup-retention windows. Explain residual backup copies in the participant information and retention schedule.
- Do not enable client-side offline persistence until encrypted local storage, device enrollment, screen-lock requirements, lost-device response, queue expiry, conflict resolution and remote revocation are independently tested.

## 9. Audit, monitoring and incident response

Record, at minimum, successful and denied access to sensitive resources, record creation/correction/deletion, export requests and downloads, membership and role changes, protocol changes, consent/authorization status changes, privileged operations and security incidents.

Audit events should contain actor, tenant/study, action, object type and opaque object ID, timestamp, outcome, reason where required, and correlation ID. Avoid recording row contents, access tokens, personal identifiers or raw request bodies.

Database permissions should deny application roles the ability to update or delete audit rows. This makes the application audit stream append-only for those roles; it does not make the log absolutely immutable against a database owner or compromised infrastructure administrator. For stronger assurance, copy privileged/security events to a separately controlled, retention-locked destination and periodically reconcile counts/hashes.

Maintain alerting for repeated authorization failures, unexpected exports, privilege changes, disabled controls, storage exposure, unusual download volumes and backup failures. Document the response owner, containment steps, evidence preservation, assessment, required notifications, participant/community communication, remediation and authorization to resume.

## 10. Analysis and publication boundary

The existing RHFF Python pipeline remains the analytical contract. It should run in a restricted environment, not on the public web server and not against live database credentials from a browser.

1. Create a purpose-limited export from a study that has passed the export authorization check.
2. Exclude linkage keys, direct identifiers, free text and unapproved location detail.
3. Pin the input data dictionary, instrument, protocol and pipeline versions.
4. Run validation and scoring-free summaries.
5. Review missingness, denominator, sampling design, site disclosure, small cells, table overlap and differencing risk.
6. Obtain a named release decision and record the approved file hash, audience, licence and expiry/review date.
7. Publish only that exact approved artefact to the public Measurement Studio.

The pipeline's small-cell suppression default is not a universal privacy guarantee. Disclosure review may require a higher threshold, broader aggregation or no release. Repeated releases can permit differencing even when each table is individually suppressed.

## 11. Staged implementation

| Stage | Deliverables | Exit evidence |
|---|---|---|
| A. Governance and provider decision | Named controller/institution, study purpose, lawful-basis assessment, ethics determination, licences/site permissions, region/processor assessment, risk assessment, retention and rights process | Signed study-specific decision; no unresolved high-risk issue |
| B. Non-production foundation | Dedicated development environment with synthetic data only; schema migrations; named identity; membership model; RLS; private storage; server-side API | Migration review, configuration inventory, no secrets in client bundle, role and tenant tests pass |
| C. Secure study workflow | Consent verification, protocol pinning, server validation, corrections, audit, export approval, rights and incident workflows | End-to-end security and workflow test evidence; independent review |
| D. Operational assurance | Backup/restore, access recertification, monitoring, incident exercise, staff training, accessibility and device procedures | Signed operations runbook and remediation of critical/high findings |
| E. Controlled pilot | One approved study/site, minimum roles and fields, limited duration, monitored support and community feedback | Independent go/no-go decision before expansion |

A future production migration must be generated and reviewed against an identified project using the supported Supabase migration workflow. This document deliberately does not invent migration filenames or apply schema changes to an inactive or unapproved project.

## 12. Mandatory release gates

No live participant or community data may enter the system until all of the following are true:

- [ ] A responsible institution/legal entity and actual controller/processor roles are named.
- [ ] A principal investigator, data-protection/security lead and safeguarding lead are appointed.
- [ ] Study protocol and instrument versions are approved and pinned.
- [ ] Independent ethics determination/approval, research licence, site permissions and community authorization are verified where applicable.
- [ ] Participant information, consent materials, complaints, referrals and withdrawal process are approved in accessible languages.
- [ ] Data inventory, classification, lawful basis, region, processor terms and transfer assessment are signed off.
- [ ] Retention, deletion, backup and participant-rights procedures are tested.
- [ ] All relevant tables and object paths have default-deny policies and passing isolation tests.
- [ ] MFA, account lifecycle, access review, monitoring, incident handling and secrets rotation are operational.
- [ ] Backup restoration, export review and controlled disclosure have been exercised.
- [ ] Independent security testing and critical/high issue remediation are complete.
- [ ] The public prototype remains separated from any live system and only reviewed synthetic/aggregate data are used there.

## 13. Provider documentation and change watch

The Supabase candidate must be rechecked during implementation because product behaviour changes. The documentation review on 22 December 2026 confirmed the following relevant boundaries:

- RLS is the database authorization layer; authentication alone is not tenant authorization.
- Exposed-schema access grants and row policies are separate controls.
- Storage object access needs policies on the storage objects and a private bucket.
- Views and privileged functions require specific review so they do not bypass row security.
- Supabase's 2 December 2026 Storage change requires an expiry claim when generating custom signed-URL tokens; use provider-generated signed URLs instead of custom token construction.
- Recheck the current documentation, changelog, project region, plan features and contractual terms at deployment time.

References:
- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Securing the Data API](https://supabase.com/docs/guides/api/securing-your-api)
- [Storage Access Control](https://supabase.com/docs/guides/storage/security/access-control)
- [Supabase Auth MFA](https://supabase.com/docs/guides/auth/auth-mfa)
- [Supabase Changelog](https://supabase.com/changelog)

---

**Decision test:** Could a fieldworker assigned to Study A discover, modify, export or infer a participant record, consent event or file belonging to Study B? The answer must be no in the application, database, storage and tested recovery paths—not merely in the interface.
