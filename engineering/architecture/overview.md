# System Architecture Overview

## 1. Purpose

This document describes the current architectural shape of the Regenerative Home Platform (RHP) and the boundaries that should guide future changes.

RHP combines an interdisciplinary research programme with a browser-based application. The software supports structured reflection, framework exploration, evidence organization, community deliberation and a proposed fieldwork delivery lifecycle.

The architecture should keep research concepts, application behavior, governance requirements and public claims distinguishable.

## 2. Context

### Primary users and collaborators

- Households and individuals using reflection tools.
- Facilitators and community organizations supporting deliberation.
- Researchers and students exploring the RHFF and research library.
- Practitioners and institutional partners examining service and implementation options.
- Software contributors maintaining the application and research infrastructure.

These groups do not automatically share the same permissions, responsibilities or authority. The current prototype must not imply that it has authenticated these roles.

### System boundary

The current application is a browser-oriented prototype. Workspaces hold working state in the client and do not establish a secure multi-user service. A user-entered authorization reference is not authenticated. A displayed review state does not prove independent verification.

## 3. Logical architecture

```text
People and institutions
        |
        v
Experience layer
  - Platform homepage
  - Research library and document reader
  - Household reflection and workspace
  - RHFF measurement workspace
  - Community Decision Studio
  - Fieldwork delivery workspace
        |
        v
Application and domain layer
  - RHFF catalogue and measurement helpers
  - Evidence and provenance records
  - Decision brief structures
  - Project, action and outcome lifecycle rules
  - Governance and disclosure policy helpers
        |
        v
Knowledge and reference layer
  - Research papers and evidence briefs
  - Framework definitions and indicator catalogue
  - Protocols and instruments
  - Governance and AI-design documents
        |
        v
Human review and governance
  - Consent and scope decisions
  - Community mandate and representation
  - Authorization and accountable roles
  - Ethics, data protection and safeguarding
  - Outcome review and remedy
```

This is a logical view, not a claim that every layer is deployed as a separate service. The current implementation primarily runs in the web application and repository.

## 4. Core information lifecycle

The intended fieldwork lifecycle is:

```text
PLACE / CONTEXT
      |
      v
EVIDENCE -> INTERPRETATION -> DECISION BRIEF
                                  |
                                  v
                           PROPOSED PROJECT
                                  |
                           HUMAN AUTHORIZATION
                                  |
                                  v
                              ACTION
                                  |
                                  v
                         OUTCOME OBSERVATION
                                  |
                                  v
                         DISTINCT HUMAN REVIEW
                                  |
                                  v
                         LEARNING AND REVISION
```

Each transition should preserve provenance and status. Evidence does not automatically authorize a project. A proposal does not constitute a mandate. An authorization reference entered by a facilitator is not independently verified by the prototype. An outcome record is not proof that an intervention caused the observed change.

## 5. Architectural invariants

Changes to domain logic and user experience should preserve these invariants:

1. **Evidence is attributable.** Record source, scope, time and limitations wherever the workflow supports them.
2. **Status is explicit.** Proposed, reviewed, authorized, active, completed, contested and verified must not be conflated.
3. **Authority is external unless authenticated.** Do not imply that a form field or local state proves a mandate, identity or authorization.
4. **Consent is purpose- and scope-bound.** A consent record cannot be generalized to unrelated uses or audiences.
5. **Review is distinct from authorship.** Where independent review is required, the same person must not satisfy both roles.
6. **Chronology is meaningful.** Baseline, action, observation and review ordering must be checked.
7. **No hidden composite score.** RHFF candidate indicators remain unvalidated; the prototype must not silently produce household rankings or eligibility decisions.
8. **Local-only means local-only.** Do not describe browser-memory state as saved, backed up, synchronized or shared.
9. **Human contestability remains possible.** Disagreement, uncertainty and unresolved issues must not be overwritten by a single status.
10. **Claims match evidence.** Product copy and reports must state what the software does and what remains untested.

## 6. Current technology boundary

The current codebase uses React 19, TypeScript, TanStack Start/Router, Vite, Tailwind CSS, Vitest and Testing Library. The repository is the source of truth for research content and the RHFF indicator catalogue.

At this stage, do not assume the existence of:

- Production authentication or role-based access control.
- A persistent application database for workspace records.
- Tenant isolation or secure multi-organization sharing.
- A validated RHFF composite index.
- An independently audited impact ledger.
- Automated authorization or community mandate verification.
- Production-grade offline synchronization.

These are potential future capabilities, not current guarantees.

## 7. Evolution principles

Future infrastructure should be introduced only when a validated use case and governance model require it.

Before adding persistence or multi-user features, specify:

- Data classification and minimization.
- Controller, processor, custodian and access responsibilities.
- Purpose limitation, consent and withdrawal behavior.
- Tenant and organization boundaries.
- Authentication, authorization and audit requirements.
- Retention, export, correction, deletion and remedy.
- Threat model, incident response and recovery.
- Independent ethics, legal and institutional approvals where applicable.

Before adding AI, specify the task boundary, evidence inputs, uncertainty behavior, evaluation protocol, human oversight, appeal path and prohibited uses. AI must not convert incomplete records into authoritative claims.

## 8. Architecture review questions

For any material feature, reviewers should ask:

- What real user or institutional problem does this solve?
- Which domain concepts and invariants does it affect?
- What evidence supports the design?
- What new data is created, and why is it necessary?
- Who can see, change, approve or contest the result?
- What happens when information is missing, stale, disputed or wrong?
- How can a user recover from an error?
- What tests demonstrate the important behavior?
- What is explicitly not being claimed?

## 9. Related documents

- [Engineering practice](../README.md)
- [Verification and release gates](../quality/verification-gates.md)
- [Decision record index](../decisions/README.md)
- [Research methodology](../../docs/research-methodology.md)
- [Ethics and data governance](../../docs/ethics-and-data-governance.md)
- [AI design charter](../../ai-design/design-charter.md)
- [Governance and data sovereignty](../../governance/data-sovereignty.md)
