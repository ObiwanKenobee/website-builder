# Data Protocols

**Status:** Operational protocol drafts v0.1 · 22 December 2026  
**Scope:** Study preparation, field operations, data lifecycle and release controls

## Purpose

The data protocols translate the Platform's ethics, data-sovereignty and research-methodology commitments into repeatable procedures. They apply to researchers, fieldworkers, data managers, analysts, contractors and partner organizations acting on behalf of a study.

## Protocols

| Document | Purpose |
|---|---|
| [Field data collection protocol](field-data-collection-protocol.md) | Pre-field readiness, consent, safe administration, supervision, stop rules and incident escalation |
| [Data management protocol](data-management-protocol.md) | Data inventory, pseudonymization, access, storage, transfer, retention, deletion and reproducibility |
| [Data entry and validation guide](data-entry-validation-guide.md) | Dictionary-driven browser prototype, validation rules, pipeline CSV mapping and secure-service release gates |\n| [Secure research platform readiness checklist](secure-research-readiness-checklist.md) | Staged governance, security, operations and controlled-pilot gates for a future live system |

## Existing authoritative resources

- [Ethics and data governance](../../docs/ethics-and-data-governance.md)
- [Research methodology](../../docs/research-methodology.md)
- [Ethics protocols](../../governance/ethics-protocols.md)
- [Data sovereignty charter](../../governance/data-sovereignty.md)
- [Research instrument register](../../research/instruments/README.md)
- [RHFF scoring-free analysis pipeline and input contract](../../research/analysis/README.md)
- [RHFF analytical data dictionary](../../research/analysis/rhff-data-dictionary.csv)
- [Fieldwork governance checks](../../src/lib/fieldwork-governance.ts)\n- [Secure research infrastructure architecture](../../docs/secure-research-infrastructure.md)\n- [Research data threat model](../../docs/research-data-threat-model.md)
- [Supabase database blueprint and pgTAP isolation suite](../../supabase/README.md)

If a study protocol, ethics condition, applicable law, data-sharing agreement or institutional policy imposes a stricter control, apply the stricter requirement and document the decision.

## Required study-level records

Before any collection, each study must identify and maintain, in an approved secure location:

1. study protocol and current amendments;
2. responsible institution, sponsor, principal investigator and data controller/processor roles;
3. independent ethics determination/approval and applicable research licence/site permissions;
4. participant information, consent/authorization materials and accessible formats;
5. safeguarding, referral, complaint and incident pathways;
6. instrument, language, codebook and data-dictionary versions;
7. data inventory, purpose, lawful basis, access roles and sharing agreements;
8. device, transfer, storage, backup and recovery procedures;
9. retention, archival, deletion and participant-rights request procedures;
10. training, deviation, quality-control, audit and release records.

Do not put confidential approvals, participant records, signed consent forms, contact lists, private datasets, credentials or access tokens in this public directory.

## Mandatory pause conditions

Stop or defer collection if consent cannot be freely given or understood, the setting is unsafe, a participant is being pressured, privacy cannot be protected, a required approval is absent or expired, an instrument version is not authorized, a data system is unavailable or compromised, or an unanticipated safeguarding concern requires escalation.

A checklist does not establish lawful processing or genuine participant consent. Responsible human review remains necessary. The secure-infrastructure architecture and readiness checklist are design artefacts, not deployment approval.
