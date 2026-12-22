# Engineering at the Regenerative Home Platform

> Build with care. Learn through evidence. Serve human agency. Measure impact honestly.

The Regenerative Home Platform (RHP) is a research, policy and practice initiative supported by a software platform. Engineering exists to make the research and practice more understandable, usable, accountable and accessible—not to make technology an end in itself.

This engineering practice is informed by the maintainer's portfolio philosophy, **Build · Learn · Serve · Impact**, and by a systems-craft approach to software architecture.

## Engineering mission

Build dependable, comprehensible and adaptable digital tools that help people and institutions understand household conditions, examine evidence, deliberate about options and learn from implementation—while preserving human authority and community agency.

## Working principles

1. **Understand before building.** Start with the user, institutional context, problem evidence and the cost of failure.
2. **Model the domain before the interface.** Keep concepts, invariants and policy decisions explicit and testable.
3. **Evidence before claims.** Distinguish user-entered records, reviewed evidence, interpretations, decisions and verified outcomes.
4. **Human authority stays visible.** Software may structure information and enforce declared workflow rules; it does not create consent, legitimacy, authorization or truth.
5. **Privacy by minimization.** Do not collect or retain personal data without a defined purpose, lawful basis, safeguards and approved governance.
6. **Local capability matters.** Favor accessible, mobile-conscious, resilient experiences that can be understood and adapted in varied contexts.
7. **Make failure legible.** Provide clear validation, error states, provenance, limitations and recovery paths.
8. **Test the important boundaries.** Prioritize domain invariants, authorization boundaries, chronology, evidence scope, accessibility and regressions.
9. **Prefer the smallest useful system.** Avoid speculative infrastructure, premature AI, unnecessary dependencies and unsupported product claims.
10. **Leave the system more understandable.** Documentation, readable code, explicit decisions and reproducible checks are part of delivery.

## Current application stack

The current application is a TypeScript web application using:

- React 19
- TanStack Start and TanStack Router
- Vite 8
- TypeScript 5.8
- Tailwind CSS 4
- Vitest and Testing Library
- ESLint and Prettier
- Bun for dependency and script execution

The exact versions and scripts are defined in the root `package.json` and lockfile. Treat those files as authoritative.

## Engineering domains

| Domain | Responsibility |
|---|---|
| Product experience | Clear, accessible workflows for household, research and community use |
| Domain logic | RHFF catalogues, evidence provenance, decision records and delivery lifecycle rules |
| Research infrastructure | Versioned papers, evidence briefs, protocols, instruments and reproducible analysis |
| Governance controls | Consent metadata, disclosure boundaries, role separation and review gates |
| Quality engineering | Type safety, unit and integration tests, linting, build checks and release evidence |
| Operations | Deployment configuration, incident visibility, dependency maintenance and recovery |

## Architecture and decision records

- [System architecture overview](architecture/overview.md)
- [Architecture decision records](decisions/README.md)
- [ADR-0001: Local-first prototype boundary](decisions/ADR-0001-local-first-prototype.md)
- [Verification and release gates](quality/verification-gates.md)

## Delivery sequence

1. Establish a trustworthy local-first research and decision experience.
2. Verify domain rules through automated tests and human review.
3. Improve accessibility, performance, mobile usability and research discoverability.
4. Validate workflows with authorized partners under approved protocols.
5. Only then design persistence, identity, tenant isolation, integrations and hosted operations around explicit governance requirements.

## Maintainer context

The maintainer's engineering portfolio is available at [tech-craft-five.vercel.app](https://tech-craft-five.vercel.app/). It represents the personal engineering practice behind this work. It should not be read as evidence of institutional endorsement, team size, field validation or production readiness.

## Status

This directory documents the current engineering intent and known system boundaries. It is not a certification of security, accessibility, reliability or production readiness. Implementation status must be established through code review, executed checks and documented evidence.
