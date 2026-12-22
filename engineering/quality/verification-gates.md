# Engineering Verification and Release Gates

## Purpose

A successful commit is not proof that software works. RHP uses explicit verification gates so that implementation status, test evidence and release claims remain distinguishable.

## Standard application checks

Run from the repository root:

```bash
bun install --frozen-lockfile
bun run typecheck
bun run test
bun run lint
bun run build
python -m unittest discover -s research/analysis/tests -p "test_*.py" -v
```

The Python command applies when the research analysis test suite exists. Use the lockfile and package scripts as the authoritative dependency and command definitions.

## Gate 0 — Scope and risk

Before implementation:

- Identify the user problem and intended outcome.
- Check for overlapping issues, branches and existing functionality.
- Identify affected domain invariants and data categories.
- Determine whether research ethics, safeguarding, privacy or institutional review is implicated.
- Define what the feature must not claim or do.

**Exit evidence:** a bounded issue or implementation brief with acceptance criteria.

## Gate 1 — Design and domain integrity

Before or during implementation:

- Keep domain rules separate from presentation where practical.
- Validate state transitions and invalid operations.
- Preserve evidence provenance and scope.
- Keep human approval and external authorization distinct from software state.
- Document consequential architectural choices through an ADR.

**Exit evidence:** reviewable implementation and focused domain tests.

## Gate 2 — Automated verification

For an application change, execute:

1. TypeScript type checking.
2. Unit and integration tests.
3. Linting.
4. Production build.
5. Relevant Python research-analysis tests when research code changes.

Add tests for both expected behavior and rejected transitions. For lifecycle changes, test chronology, evidence scope, role separation, contested states and invalid transitions where relevant.

**Exit evidence:** successful command output or successful CI jobs tied to the exact commit under review.

A workflow that fails before runner allocation or before any step executes is **inconclusive**. It is neither a code failure nor a passing verification result.

## Gate 3 — Human review

Review:

- User comprehension and accessible interaction.
- Mobile and narrow-screen behavior.
- Privacy disclosures and data minimization.
- Research integrity and source attribution.
- Consent, authority and governance boundaries.
- Error, empty, loading and recovery states.
- Documentation and release notes.

Some changes require independent subject-matter, community, ethics, security or institutional review. Automated tests cannot replace these reviews.

**Exit evidence:** recorded review appropriate to the feature's risk.

## Gate 4 — Release readiness

Before release:

- All required automated checks pass on the proposed release commit.
- Blocking review comments are resolved.
- Known limitations are documented.
- Configuration and deployment requirements are understood.
- Data and security claims match the implementation.
- A rollback or recovery path is identified for material operational changes.
- The release owner explicitly accepts remaining risks.

**Exit evidence:** a release decision tied to a specific commit and verification record.

## Evidence language

Use precise status language:

| Status | Meaning |
|---|---|
| Not run | No execution evidence is available |
| Inconclusive | Infrastructure prevented a meaningful result |
| Failed | A check executed and reported a failure |
| Passed | The check completed successfully for the identified revision |
| Reviewed | A human review was completed; specify reviewer role and scope |
| Approved | An authorized person or body made a documented approval |
| Verified | A defined verification procedure was completed; state exactly what it establishes |

Do not describe a feature as production-ready merely because it builds. Do not describe an outcome as independently verified when only a facilitator or participant has entered a review record.

## Current verification note

The delivery-traceability work is being advanced in [PR #12](https://github.com/ObiwanKenobee/website-builder/pull/12). Its description records the required TypeScript, Vitest, ESLint, Vite build and Python test commands, while noting the unresolved GitHub Actions runner-allocation incident. Re-check the workflow against the exact head commit before treating any gate as passed.

## Related guidance

- [Engineering practice](../README.md)
- [System architecture](../architecture/overview.md)
- [ADR index](../decisions/README.md)
- [Contribution guide](../../CONTRIBUTING.md)
- [AI design review checklist](../../ai-design/review-checklist.md)
