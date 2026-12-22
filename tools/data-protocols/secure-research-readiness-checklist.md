# Secure Research Platform Readiness Checklist

**Version:** 0.1 · 22 December 2026  
**Status:** Pre-deployment checklist; no live research system is approved  
**Applies to:** The future RHFF secure collection and analysis service

> Do not use the current browser-local /collection page for participant data. This checklist is a release gate, not an authorization by itself.

## Gate 0 — Responsible institution and lawful purpose

- [ ] Responsible institution/legal entity and data controller identified.
- [ ] Joint controller, processor and subprocessor roles confirmed in writing.
- [ ] Named principal investigator, data steward, security/privacy lead and safeguarding lead.
- [ ] Study question, population, geography, intended use and data minimization rationale approved.
- [ ] Lawful basis and any special-category safeguards assessed by qualified advisers.
- [ ] Independent ethics determination/approval obtained where required.
- [ ] Research licence, county/site permissions and community authorization verified where applicable.
- [ ] Participant information, consent, refusal, withdrawal, complaints and referral materials approved and accessible.
- [ ] Data inventory, classification, retention, rights-request and deletion schedule approved.
- [ ] Cross-border transfer, hosting-region, vendor, subprocessor and community custody assessment completed.

**Stop condition:** missing controller, protocol, required ethics review, legal permission, meaningful consent/authorization process or safe data purpose.

## Gate 1 — Non-production environment

- [ ] Dedicated development project and separate production boundary selected.
- [ ] Synthetic data only; no production credentials or participant data.
- [ ] Hosting region and provider terms reviewed and recorded.
- [ ] Environment secrets stored server-side, isolated and rotatable.
- [ ] Application identity and callback URLs configured for non-production.
- [ ] Database schemas separated by access class and not unnecessarily exposed through the Data API.
- [ ] All research tables have RLS enabled; anonymous access denied.
- [ ] Study membership authorization model implemented and peer-reviewed.
- [ ] Private storage bucket and object-path policies implemented.
- [ ] Server-side dictionary/protocol validation and idempotent ingest implemented.
- [ ] No service-role credential in browser bundles, public environment variables or CI artifacts.

## Gate 2 — Security verification

- [ ] Cross-tenant and cross-study isolation tests cover SELECT, INSERT, UPDATE and DELETE.
- [ ] Role matrix negative tests cover fieldworker, analyst, PI, ethics reviewer, auditor and operator.
- [ ] Consent tests cover absent, wrong-study, wrong-scope, expired, refused and withdrawn states.
- [ ] Revocation and stale-session scenarios tested.
- [ ] Storage tests cover anonymous reads, guessed paths, cross-study access and expired signed URLs.
- [ ] Export tests cover tenant scope, approval, rate limits, audit and short-lived download access.
- [ ] Correction history preserves traceability and does not silently overwrite source records.
- [ ] Views, database functions and triggers have been reviewed for RLS bypass and excessive privilege.
- [ ] Application logs, monitoring and error reports are checked for personal data and secrets.
- [ ] Dependency, secret and build-artifact checks completed.
- [ ] Independent security review or penetration test completed; critical/high findings remediated.
- [ ] Restore test verifies access controls and revoked membership remain correct after recovery.

## Gate 3 — Operational readiness

- [ ] Named support and incident response rota or on-call owner.
- [ ] User onboarding, offboarding, periodic access recertification and emergency revocation documented.
- [ ] Staff and partner training completed; no shared accounts.
- [ ] Device encryption, screen lock and local-data rules enforced.
- [ ] Secure transfer procedure tested with synthetic data.
- [ ] Backup schedule, recovery objective, retention and restore evidence recorded.
- [ ] Incident exercise includes lost device, leaked credential, unauthorized export and misdirected file.
- [ ] Participant-rights request, complaint, safeguarding referral and incident communications rehearsed.
- [ ] Retention expiry and secure deletion tested across database, object storage, exports and processor copies.
- [ ] Community feedback and governance pause/response path tested.

## Gate 4 — Controlled pilot authorization

- [ ] A single study and limited site/population are approved for the pilot.
- [ ] Only required roles, variables, instruments and devices are enabled.
- [ ] Pilot duration, support contacts, monitoring and stop conditions are documented.
- [ ] Data-quality and participant-safety indicators are reviewed separately.
- [ ] No overall RHFF score, ranking, eligibility decision or unapproved secondary use is produced.
- [ ] Aggregate outputs pass disclosure review and have a named release decision.
- [ ] Independent go/no-go decision recorded before expansion.

## Evidence register

Record one evidence item per checklist line in the approved secure governance workspace. Each item should have an owner, reviewer, date, version, location, decision and expiry/review date. Do not upload participant records, signed consent forms, credentials or private approvals into this public repository.

