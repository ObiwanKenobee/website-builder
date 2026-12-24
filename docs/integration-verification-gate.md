# Integration and verification gate

**Milestone:** 004 — Integration & Verification Gate  
**Status:** implementation candidate; keep the pull request in draft until automated checks execute successfully.  
**Scope:** integrate the delivery-traceability workspace with the current community workspace, verify the lifecycle gates, and diagnose the Actions runner failure without conflating it with code failures.

## 1. Integrated workflow

The rendered Community Decision Studio now contains the evidence-to-outcome workspace. The integration scenario is:

`Community theme → reviewed evidence → decision brief → proposed project → external authorization reference recorded → planned → active → evidenced action → outcome baseline and observation → human review`

The component integration test drives this path through the rendered React workspace. The domain tests continue to cover invalid transitions and evidence-role separation.

## 2. Regression gates

The suite must demonstrate that:

- incomplete or unknown-access evidence cannot be marked reviewed;
- an evidence review cannot pre-date collection;
- a project proposal requires an endorsed brief, a selected option present in the brief snapshot, a first step, a steward role and reviewed linked evidence;
- the generated project starts as `proposed`, never active or authorized to spend;
- a proposed project cannot accept delivery actions until a facilitator records a non-identifying external authorization reference and moves it to `planned`;
- recording that reference does not authenticate the authority, validate a mandate or itself authorize delivery;
- action completion requires an active project, an action explicitly started into `in-progress`, reviewed project-scoped evidence and a reviewer role distinct from the accountable action role;
- the rendered UI exposes the completion control only while the project is active and the action is `in-progress`;
- project completion requires active status, at least one action and all actions to pass the evidence gate;
- a completed project is closed to new actions;
- an outcome observation is strictly later than its baseline;
- source and verification evidence are distinct, project-scoped and provenance-reviewed;
- the outcome reviewer role differs from the project steward and verification-evidence reviewer roles;
- the user-facing flow labels its final state `human reviewed`, not causal proof or an independent audit.

## 3. Commands

Run from the repository root with the pinned lockfile:

```bash
bun install --frozen-lockfile
bun run typecheck
bun run test
bun run lint
bun run build
```

The new component integration test is:

`src/test/fieldwork-delivery-studio.integration.test.tsx`

It runs in jsdom through React Testing Library. This is a rendered-component integration test, not browser automation against a deployed environment. A future release should add cross-browser and accessibility acceptance checks before the workflow is used with community participants.

## 4. CI incident record

On 21 December 2026, the workflow failed on both the earlier delivery branch and a push to the newest `main` revision:

- Main run: `50826454274`, head `d6a6cc24067c0670032edcafb247bbf5cded920a`.
- Main job: `156862197015`, conclusion `failure`, reported steps: `[]`.
- PR #7 run: `50824893977`; delivery-branch push run: `50824890032`; both also reported a failed job with no executed steps.
- The Actions API returned no step records, and the job-log download was unavailable.
- Latest retry: run `50828860560`, attempt 3; job `156886289008` completed in approximately eight seconds with `runner_id = 0`, an empty runner name and no steps.
- The workflow is reported as `active`. GitHub Status listed no incidents for 21 December 2026.


**Latest runner-probe result:** the one-off diagnostic run `50833906519` failed on both `ubuntu-latest` (job `156887997254`) and `ubuntu-24.04` (job `156887996609`), each with `runner_id = 0` and no steps. The updated PR workflow reproduced this on push run `50834080892` and pull-request run `50834091866`; both the minimal pinned-image probe and the quality job failed before step execution. The repository-level escalation is tracked in [Issue #10](https://github.com/ObiwanKenobee/website-builder/issues/10).

**Latest regression after the lifecycle hardening commits:** push run `50849708944` and pull-request run `50849719485` also failed before step execution. The two jobs in each run report `runner_id = 0`, an empty runner name and `steps: []`. The PR-triggered run remains the relevant branch check; it has not reached checkout or any quality command. The official GitHub Status page currently reports Actions operational and no incident for 21 December 2026.

**Interpretation:** the failure occurred before any workflow step was reported. There is no evidence that checkout, dependency installation, tests, lint or build ran. Treat runner allocation/startup or GitHub Actions service availability as the leading diagnostic area, not as a confirmed root cause and not as a code-test failure.

**Operator checks before claiming CI health:**

1. Inspect repository Actions settings, workflow enablement, runner availability and any organization-level runner restrictions.
2. Open the failed run in GitHub and confirm whether a runner was assigned and whether a startup diagnostic is present.
3. Once the runner is available, rerun the workflow on this branch and confirm that checkout, Bun setup, frozen-lockfile install, tests, lint and production build each have a completed step result.
4. Record the new run URL and actual results. Do not use a green commit status from an unrelated run as evidence for this branch.

The verification workflow retains `ubuntu-latest`, read-only contents permission and explicit install, test, lint and build steps. It now has a dedicated `bun run typecheck` step (`tsc --noEmit`) because the repository's strict TypeScript configuration should be checked independently of Vite's transpilation.

The active verification workflow now includes a minimal `ubuntu-24.04` runner-probe job beside the existing `ubuntu-latest` quality job. The probe does not check out code or install dependencies. Its only purpose is to determine whether a basic job on the pinned hosted-runner image can be assigned independently of the application workflow.

- If both jobs fail with `runner_id = 0` and no steps, escalate the runner-dispatch problem through repository/account Actions settings and GitHub Support; do not keep editing application code to address it.
- If the pinned probe runs but the quality job does not, test the quality workflow's runner configuration and pin the supported image in the quality job only after confirming that the change is appropriate.
- If both probes run but the quality job does not, investigate the quality workflow, action permissions and dependency steps separately.

No job-level runner error can be repaired by changing the application package; the diagnostic result is required before attributing the failure to repository configuration or GitHub infrastructure.

## 5. Data and governance release boundary

All delivery records remain in React memory and disappear on refresh or navigation. No database, authentication, tenant isolation, server API, durable audit log, export, synchronization or sharing is introduced.

A recorded endorsement is not a verified mandate or authorization. A review state records what a facilitator-entered role said it reviewed; it does not authenticate identity, prove consent, verify source truth, establish representativeness, certify delivery, prove causality or independently audit impact.

Do not enter personal names, exact household locations, identifiers, account details or sensitive participant data. Do not use this prototype to determine eligibility for essential services or allocate aid.

## 6. Branch synchronization check

Before every verification or merge decision:

1. Compare the feature head against its target base branch.
2. Require the feature branch to be **zero commits behind** the target.
3. If the target advanced, merge its current head into the feature branch while preserving both trees and reviewing overlapping files.
4. Re-run the comparison after synchronization; do not rely only on a cached PR mergeability value.
5. Record the exact feature SHA and target SHA used for the verification run.

A branch can be mergeable while already behind a moving target. The comparison and commit SHAs are the release evidence.

## 7. Merge decision

Keep this change as a draft until:

- the branch is based on the latest `main` and retains the community-of-practice and Code of Conduct work;
- the full test, lint and production build steps execute and pass;
- the component integration test and existing governance/delivery regression tests pass;
- a human governance review accepts the distinction between recorded status, authorization and verified outcomes.

Persistence and multi-tenant infrastructure remain the next milestone only after this gate is satisfied.


## 8. Mainline integration update — 22 December 2026

The delivery-traceability implementation has been carried forward from the earlier feature branch onto the current mainline commit `9f4222cde4b51bc3b46d978de6003c4c27d0d19c`. The older branch was eight commits behind the moving target and is not used as the base for this candidate.

This candidate adds two workflow safeguards:

- reviewed delivery evidence can be attached after an action is created, provided it belongs to the same project, has complete provenance review and was reviewed by a role distinct from the action's accountable role;
- outcome-source evidence choices are derived from the project selected by the outcome form, not from the separate action form's selected project.

The rendered integration test covers the late-evidence path. The model test covers project scope and reviewer-role separation.

The verification workflow adds a separate standard-library Python test job for `research/analysis/tests`. Application verification runs `bun run typecheck`, `bun run test`, `bun run lint` and `bun run build`. A minimal Ubuntu 24.04 runner probe is retained for the unresolved runner-allocation incident.

**CI status remains unverified.** Issue [#10](https://github.com/ObiwanKenobee/website-builder/issues/10) records repeated failures before any runner or workflow step is assigned. A passing Vercel deployment status is useful deployment evidence, but it does not substitute for TypeScript, unit-test, lint or Python test execution. Do not mark the engineering gate as passed until the relevant GitHub Actions jobs have actually executed and passed.
