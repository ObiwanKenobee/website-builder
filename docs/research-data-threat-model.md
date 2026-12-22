# RHFF Research Data Threat Model

**Version:** 0.1 · 22 December 2026  
**Status:** Design-stage threat model; not a completed security assessment or penetration test  
**System:** Future secure RHFF collection, storage, analysis and release service

> This threat model describes a proposed system. It does not certify any current deployment. The /collection prototype has no authentication, server authorization, encrypted storage, audit trail or protected participant-data environment. Synthetic data only.

## 1. Assets to protect

| Asset | Why it matters | Classification |
|---|---|---|
| Direct identity and contact information | Could expose, locate or target an individual/household | Restricted |
| Identity-to-study-code linkage | Re-identifies pseudonymous observations | Restricted |
| Consent and community authorization evidence | Contains sensitive choices and authority records | Restricted |
| Household observations | May reveal health, finances, relationships, care, beliefs, safety, livelihoods and location | Restricted or controlled by study assessment |
| Study protocols and approvals | Determine permitted purposes, instruments and access | Controlled |
| Access credentials, signing keys and API secrets | Can expose or alter all other assets | Restricted secret |
| Audit and incident evidence | Needed to detect misuse and demonstrate accountability | Controlled / restricted |
| Aggregate outputs | Can expose groups through small cells, location or differencing | Release-reviewed |

## 2. Security objectives

- Confidentiality: only authorized people can access data for their assigned role and study.
- Integrity: observations, consent state, protocol version, corrections and exports are traceable and resistant to silent alteration.
- Availability: approved teams can access the service when needed without unsafe local workarounds.
- Accountability: access, disclosure, administrative changes and incidents can be investigated.
- Rights and purpose: technical access does not expand the purposes or permissions authorized by people, communities or institutions.
- Contestability: people can request correction, challenge interpretations and use the approved complaint/withdrawal channels.

## 3. Trust boundaries

1. Managed staff device and browser.
2. Public application edge and authenticated server/API.
3. Identity provider and session/token boundary.
4. Database schemas and RLS policies.
5. Private object storage and signed download path.
6. Restricted analysis environment and data export channel.
7. Public reporting and release boundary.
8. Provider administrators, organization administrators and backup/restore systems.

A control at one boundary does not compensate for the absence of controls at another. For example, a hidden form field is not tenant isolation, and an access-controlled dashboard does not make a public storage bucket safe.

## 4. Threat register

| Threat | Abuse or failure scenario | Required controls | Evidence required |
|---|---|---|---|
| Cross-tenant IDOR | User changes a study, unit or file ID in a URL/API request and accesses another tenant | Server-side membership checks; RLS on every research table; object policies; opaque IDs; default deny | Automated cross-tenant SELECT/INSERT/UPDATE/DELETE and storage tests |
| Stolen fieldworker account | Credentials or session are shared, phished or left active on a shared device | Named accounts; MFA/step-up for privileged roles; short-lived session policy where available; device lock; rapid revocation | MFA configuration, access review, revocation exercise |
| Privilege escalation | A user edits profile metadata, request fields or membership data to become PI/admin | Database-controlled role assignments; no authorization from user-editable metadata; role-change approval and audit | Negative tests for self-promotion and cross-study role changes |
| Consent bypass | CSV declares consent confirmed despite absent, expired or withdrawn consent | Server verifies current protocol-specific authorization; consent evidence separated; stop processing on suspension/withdrawal | Test cases for missing, wrong-scope, expired and withdrawn consent |
| Malicious or coerced fieldwork | Fieldworker submits records without free consent or outside approved scope | Training, private setting, stop rules, supervisory review, complaints/referrals; cannot be solved by software alone | Field readiness and safeguarding review |
| Data exfiltration | Analyst or attacker downloads all records or creates repeated overlapping exports | Narrow role, scoped exports, approval, rate limits, alerts, short-lived signed URLs, disclosure review | Export audit trail, download alert exercise, output release record |
| Public storage exposure | Bucket or object becomes public; path names disclose identities | Private bucket; scoped object policies; opaque keys; no public ACL; automated config review | Storage policy tests and anonymous access checks |
| Privileged secret exposure | Service key or database credential is bundled into browser JS, logs or public CI output | Server-only secrets; secret scanning; environment separation; rotation; no production credentials in local/dev CI | Bundle scan, secret scan, rotation drill |
| Silent record alteration | Existing answer is overwritten to improve completion or remove adverse findings | Versioned correction events; reason and actor; original retained according to policy; audit log | Correction history test and reconciliation |
| Audit tampering | Privileged operator alters audit evidence or logs include sensitive content | Application roles cannot update/delete logs; security events exported separately; minimal/redacted content | Permission tests and log reconciliation |
| Re-identification | Pseudonymous records are joined to rare household characteristics, geography or external data | Data minimization; restricted linkage; disclosure review; aggregation; no claim of anonymity without assessment | Re-identification assessment and release checklist |
| Differencing attack | Repeated aggregate queries reveal suppressed small groups | Query budget/release register; stable suppression policy; overlap review; minimum geography | Adversarial release simulation |
| Device loss / offline cache | Unencrypted records remain in browser or on a shared/lost device | No offline persistence in first release; managed device controls; future encrypted queue only after review | Device-loss exercise and storage inspection |
| Network or provider outage | Staff create uncontrolled spreadsheets or send data through personal messaging | Tested recovery; clear pause procedure; no unsafe fallback; approved secure transfer | Recovery exercise and staff drill |
| Malware or supply-chain compromise | Dependency or CI process exfiltrates secrets or alters builds | Dependency updates; lockfile review; protected workflow permissions; secret isolation; artifact provenance | Dependency scan, build provenance and incident rehearsal |
| Improper AI reuse | Participant rows are pasted into a general AI tool or embedded/trained without approval | No model training by default; prompt restrictions; approved processor review; de-identification is not assumed safe | AI-use register and staff training attestations |
| Excessive retention | Data remains in exports, backups, devices or partner copies beyond purpose | Retention schedule; inventory; downstream deletion; backup expiry disclosure; deletion verification | Retention register and deletion certificate |

## 5. Abuse cases to test

1. A fieldworker assigned to one study changes the study UUID in the request body and attempts to submit to another study.
2. An analyst requests the consent table, identity-linkage table and file bucket directly rather than through the intended application.
3. A revoked user replays an unexpired session against a sensitive route.
4. A user creates an export with a different tenant ID, then attempts to retrieve the resulting file through a guessed object path.
5. A user attempts to change their own role or reactivate a disabled membership.
6. A consent event is withdrawn after a record was collected; the application attempts a new write or re-export.
7. An authorized analyst makes overlapping releases that can be differenced to reveal a small group.
8. A privileged support operator reads a record without a documented support reason.
9. A service credential appears in a generated frontend asset, error log or workflow artifact.
10. A backup restore reintroduces a revoked member, deleted object or out-of-date consent status.

## 6. Residual risks and non-technical controls

RLS cannot determine whether consent was freely given, whether a community representative had a legitimate mandate, whether an interviewer acted coercively, whether a legal basis applies, or whether a publication creates stigma. Those require trained people, independent review, participant-facing processes and real accountability.

Pseudonymization is not anonymization. A dataset can remain identifiable through rare combinations, exact geography, quotations, timing or external linkage. Suppression alone does not prevent differencing. Backups may retain copies after active deletion until their documented expiry. Provider administrators and organization owners may retain powers beyond ordinary application roles; that risk must be addressed contractually, operationally and through separate logs.

## 7. Risk acceptance

No high or critical risk may be accepted informally by a developer or fieldworker. The named data controller and responsible institution must record the decision, rationale, safeguards, owner, expiry/review date and affected rights-holders. Risks affecting participant safety, lawful processing, meaningful consent or community authorization are stop conditions, not routine exceptions.

## 8. Review triggers

Reassess this threat model before production, after a material schema/API/provider change, introduction of offline capture, new data source, new country/site, new partner, new AI use, security incident, change in legal/ethics requirements, or any report of harm or re-identification.

