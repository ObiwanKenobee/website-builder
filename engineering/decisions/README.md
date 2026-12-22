# Architecture Decision Records

Architecture Decision Records (ADRs) capture consequential technical choices, their context and the trade-offs accepted.

ADRs are concise historical records. They do not replace implementation documentation, security review, research approval or governance decisions.

## When to write an ADR

Create an ADR when a decision materially affects:

- System boundaries or deployment topology.
- Data storage, identity, access or tenant isolation.
- Domain models and lifecycle invariants.
- Security, privacy or data sovereignty.
- AI integration or automated decision support.
- Major framework, infrastructure or dependency choices.
- Compatibility, migration or long-term maintenance.

Small local implementation choices do not need an ADR.

## Status vocabulary

- **Proposed** — under discussion; not yet accepted.
- **Accepted** — selected for implementation or continued use.
- **Superseded** — replaced by a later decision.
- **Deprecated** — no longer recommended, with migration still pending.

An accepted ADR records a technical decision; it does not grant legal authority or research approval.

## Index

| ID | Decision | Status |
|---|---|---|
| [ADR-0001](ADR-0001-local-first-prototype.md) | Preserve the local-first prototype boundary | Accepted |

## Template

Copy this structure into a new file named `ADR-NNNN-short-title.md`.

```markdown
# ADR-NNNN: Decision title

- Status: Proposed
- Date: YYYY-MM-DD
- Decision owners: role or named maintainers

## Context
What problem, constraints and evidence led to this decision?

## Decision
What are we choosing?

## Alternatives considered
What credible alternatives were considered and why were they not selected?

## Consequences
What improves, what becomes harder, and what new risks appear?

## Revisit conditions
What evidence or changed circumstances should trigger review?

## References
Link relevant code, issues, research, policies and prior ADRs.
```
