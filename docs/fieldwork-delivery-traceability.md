# Fieldwork delivery and outcome traceability

**Status:** prototype implementation specification and local-only workflow  
**Version:** 0.1 — 21 December 2026  
**Related protocol:** [Fieldwork governance](governance/fieldwork-governance.md)

## 1. Purpose

This layer connects six records without collapsing them into one score:

`Evidence → Decision brief → Proposed project → Action → Outcome observation → Human review`

It answers different questions at each step:

- **Evidence:** What source supports this statement, how was it obtained, and what are its limitations?
- **Decision:** What question was considered, which option was recorded, what alternatives were examined, and what remains unresolved?
- **Project:** What bounded proposal follows from the decision, with a steward and originating evidence?
- **Action:** What practical work is assigned to an accountable role, and what record supports completion?
- **Outcome:** What changed relative to a dated baseline, using a defined indicator and unit?
- **Human review:** What did a distinct reviewing role examine, by what method, and with what limits?

A link in this chain means that a record refers to another record. It does not prove that the underlying statement is true, the decision is legitimate, the activity was delivered, or the project caused an observed change.

## 2. Evidence register

Each evidence record carries:

- a descriptive title and source label;
- source type, collection method and date;
- a finding / observation kept separate from interpretation;
- limitations, uncertainty and missing perspectives;
- access basis and a non-identifying permission reference where required;
- a review state, reviewing role and timestamp;
- a link to a community theme, decision brief or project. Theme-linked evidence can be registered before a decision is written and carried into a later project proposal.

The current interface offers public-source, community-authorized, internal-record and unknown access bases. Participant-consented material is deliberately not enabled in this local-only interface because it cannot obtain or enforce a real consent grant. Unknown access basis blocks provenance review.

“Reviewed” records that a facilitator role checked the completeness of provenance metadata. It does **not** validate source accuracy, participant consent, representativeness or the truth of a finding. Contested evidence must not silently become reviewed.

## 3. Decision-to-project transition

A proposed project can be drafted only when a decision brief:

1. is recorded as endorsed;
2. identifies a selected response option;
3. records a practical first step and an accountable steward role; and
4. has at least one evidence item attached to that brief with completed provenance review.

The generated project copies the decision reference, selected option, next step, steward role and originating evidence references. It always starts in **proposed** status.

The brief's “endorsed” status is a facilitator-entered label. This prototype does not collect, verify or enforce a community mandate, statutory authority, institutional authorization, representative participation or consent. Project creation is not a spending approval, procurement instruction, service eligibility decision or permission to begin work. The project must pass the governance and authorization process that applies in its real context.

Before delivery actions can be recorded, a facilitator must enter a **non-identifying reference** to the external authorization process. The proposal then moves to **planned** status. This is a record of a reference supplied by a facilitator; the prototype does not authenticate the issuing authority, validate the mandate, confirm the reference, or grant permission to spend or begin work. The applicable approval must already have been obtained outside this prototype.

A planned project moves to **active** when an action is explicitly started. An action can be marked complete only while its project is active and only with reviewed, project-scoped delivery evidence. A project can be marked completed only from active status after every recorded action passes that evidence gate. Completed projects are closed to new actions; material changes require a separately governed proposal.

## 4. Actions and delivery records

Each project action has a title, description, accountable role, due date, status and delivery-evidence references.

An action can be recorded only after the project has moved from proposed to planned using a facilitator-entered external authorization reference. The project must then be active before action completion can be recorded. If delivery evidence is not yet available, it can be registered later and attached to an unfinished action only after its provenance review is complete, its project scope matches, and its reviewing role differs from the action's accountable role.

An action can be marked complete only when:
- its project is active;
- it has been explicitly started and is in progress;
- it has a clear title and accountable role;
- at least one linked delivery evidence record exists;
- the evidence is linked to that project; and
- the evidence has completed provenance review.

This records the facilitator's status and evidence references. It is not an independent site inspection, financial audit, acceptance certificate or proof of service quality. Those require separately defined methods and accountable reviewers.

## 5. Outcome observation and human review

An outcome observation records:

| Field | Meaning |
| --- | --- |
| Indicator | The name of the measure or observable condition |
| Definition | The operational rule used to measure it |
| Unit | The unit of measurement or descriptive unit |
| Direction | Whether an increase, decrease, maintenance or description is desired |
| Baseline | A value and date before or at the start of the intervention period |
| Observation | A value and date at a later observation point |
| Source evidence | Reviewed evidence supporting the reported observation |
| Verification evidence | Separate reviewed evidence used for the human review |
| Interpretation | What the change may mean, including limitations |
| Contextual factors | Other programmes, conditions or events that may have affected the measure |

The application does not calculate a winner, automatically grade performance, aggregate a composite impact score or infer causation. A change in a measure after a project begins does not by itself establish that the project produced the change. Contextual factors and rival explanations must be recorded.

A human review can be recorded only when the following are present:
- the project is active or completed;
- a valid baseline and a later observation date;
- finite baseline and observed values;
- a defined indicator and unit;
- separate, project-scoped, provenance-reviewed source and verification evidence;
- an accountable reviewer role distinct from the project's steward role;
- a review method, timestamp and limitations note.

The resulting state is **human-reviewed**, not “scientifically proven,” “independently audited” or “impact verified.” The record documents that a human role entered a review. It does not authenticate that person's identity, prove independence in practice, or establish causation. A contested result should remain contested and retain its reason for challenge.

## 6. Local-only data boundary

The current interface holds evidence, proposed projects, actions and outcome observations in React memory. Refreshing or leaving the page clears them. There is no account, database, server API, synchronization, export, multi-party sharing or audit backend.

Use organization / role descriptions rather than personal names. Do not enter national identifiers, precise household coordinates, credentials, financial account numbers or sensitive participant-level data. Do not use this prototype to make eligibility decisions or allocate essential services or aid.

## 7. Future production requirements

Before these relationships can be persisted or shared, implementation must add and independently review:

- tenant and workspace boundaries with server-side authorization on every operation;
- purpose-scoped access grants and real consent / withdrawal enforcement;
- community mandates and institutional authority records with versioning and revocation;
- immutable or append-only history for evidence corrections, decisions, actions and reviews;
- controlled evidence storage, retention, deletion, backup and recovery;
- a disclosure review for small-group and geographic re-identification risk;
- reviewer identity / role authentication and conflict-of-interest controls;
- explicit indicator ownership, measurement protocols, data quality checks and audit sampling;
- an incident response and accessible contest / redress process;
- applicable legal, privacy, safeguarding and research-ethics review.

Do not introduce persistence merely because the frontend data model now exists. The governance release gates remain binding.

## 8. Minimum tests

The core model should demonstrate that:

1. incomplete or unknown-access evidence cannot be reviewed;
2. a brief in open deliberation cannot create a project;
3. an endorsed label without a selected option, steward, first step or reviewed evidence cannot create a project;
4. generated projects are proposals, never automatically active;
5. actions cannot be marked complete without reviewed project-scoped evidence;
6. an outcome cannot be reviewed if the observation predates the baseline;
7. source and verification evidence must be separate and project-scoped;
8. both evidence records must have complete provenance review;
9. the reviewing role must differ from the project's steward role;
10. a human review record does not create a causal claim or impact score;
11. a proposed project cannot record delivery actions without a recorded external authorization reference;
12. a delivery action cannot be marked complete before its project is active;
13. a completed project cannot accept additional actions.
