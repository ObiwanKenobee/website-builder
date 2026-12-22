import type { CommunityDecisionBrief } from "@/lib/community-intelligence";
import {
  assessEvidenceProvenance,
  type EvidenceProvenance,
} from "@/lib/fieldwork-governance";

export type EvidenceReviewStatus = "draft" | "reviewed" | "contested";

export interface TraceableEvidence extends EvidenceProvenance {
  id: string;
  title: string;
  finding: string;
  themeId?: string;
  decisionBriefId?: string;
  projectId?: string;
  reviewStatus: EvidenceReviewStatus;
  reviewedByRole?: string;
  reviewedAt?: string;
}

export interface EvidenceReviewResult {
  allowed: boolean;
  reasons: string[];
  evidence?: TraceableEvidence;
}

/**
 * Records that a human reviewer checked the provenance fields.
 * This does not establish that the source or finding is true.
 */
export function reviewEvidenceMetadata(input: {
  evidence: TraceableEvidence;
  reviewerRole: string;
  reviewedAt: string;
}): EvidenceReviewResult {
  const provenance = assessEvidenceProvenance(input.evidence);
  const reasons = [...provenance.issues];

  if (!input.reviewerRole.trim()) reasons.push("A reviewing role is required.");
  if (!Number.isFinite(Date.parse(input.reviewedAt))) {
    reasons.push("The evidence review timestamp is missing or invalid.");
  }
  if (Number.isFinite(Date.parse(input.evidence.collectedAt)) &&
      Number.isFinite(Date.parse(input.reviewedAt)) &&
      Date.parse(input.reviewedAt) < Date.parse(input.evidence.collectedAt)) {
    reasons.push("The evidence review cannot pre-date the evidence collection date.");
  }
  if (input.evidence.reviewStatus === "contested") {
    reasons.push("Contested evidence cannot be marked as reviewed without first resolving or documenting the contest.");
  }

  if (reasons.length > 0) return { allowed: false, reasons };

  return {
    allowed: true,
    reasons: [],
    evidence: {
      ...input.evidence,
      reviewStatus: "reviewed",
      reviewedByRole: input.reviewerRole.trim(),
      reviewedAt: input.reviewedAt,
    },
  };
}

export type ProjectStatus = "proposed" | "planned" | "active" | "blocked" | "completed" | "paused";

export type DeliveryActionStatus = "planned" | "in-progress" | "blocked" | "completed";

export interface DeliveryAction {
  id: string;
  title: string;
  description: string;
  accountableRole: string;
  dueAt: string;
  status: DeliveryActionStatus;
  deliveryEvidenceIds: string[];
}

export interface DeliveryProject {
  id: string;
  createdAt: string;
  decisionBriefId: string;
  themeId: string;
  title: string;
  objective: string;
  selectedOptionId: string;
  selectedOptionTitle: string;
  stewardRole: string;
  sourceEvidenceIds: string[];
  planningAuthorizationReference?: string;
  status: ProjectStatus;
  actions: DeliveryAction[];
}


export type ActionEvidenceAttachmentResult =
  | { allowed: true; action: DeliveryAction; reasons: [] }
  | { allowed: false; reasons: string[] };

/**
 * Attach reviewed evidence to an existing, unfinished action.
 * Evidence must belong to the same project and be reviewed by a role
 * distinct from the action's accountable role.
 */
export function attachReviewedDeliveryEvidence(input: {
  action: DeliveryAction;
  project: DeliveryProject;
  evidence: TraceableEvidence[];
  evidenceId: string;
}): ActionEvidenceAttachmentResult {
  const { action, project, evidence, evidenceId } = input;
  const reasons: string[] = [];

  if (!project.planningAuthorizationReference?.trim()) {
    reasons.push("An external authorization reference must be recorded before evidence can be attached to a delivery action.");
  }
  if (!["planned", "active", "blocked"].includes(project.status)) {
    reasons.push("Delivery evidence can only be attached while a project is planned, active or blocked.");
  }
  if (!project.actions.some((item) => item.id === action.id)) {
    reasons.push("The action does not belong to the selected project.");
  }
  if (action.status === "completed") {
    reasons.push("Completed actions are closed to evidence changes; preserve later evidence as a separate record.");
  }
  if (action.deliveryEvidenceIds.includes(evidenceId)) {
    reasons.push("This evidence item is already attached to the action.");
  }

  const selected = evidence.find((item) => item.id === evidenceId);
  if (!selected) {
    reasons.push("Choose an existing evidence item before attaching it.");
  } else {
    if (selected.projectId !== project.id) {
      reasons.push("Delivery evidence must be scoped to the same project as the action.");
    }
    if (!evidenceIsReviewed(selected)) {
      reasons.push("Only evidence with completed provenance review can be attached to a delivery action.");
    }
    if (
      selected.reviewedByRole?.trim().toLowerCase() ===
      action.accountableRole.trim().toLowerCase()
    ) {
      reasons.push("Delivery evidence must be reviewed by a role distinct from the action's accountable role.");
    }
  }

  if (reasons.length > 0) return { allowed: false, reasons };

  return {
    allowed: true,
    reasons: [],
    action: {
      ...action,
      deliveryEvidenceIds: [...action.deliveryEvidenceIds, evidenceId],
    },
  };
}

export type ProjectCreationResult =
  | { allowed: true; project: DeliveryProject; reasons: [] }
  | { allowed: false; reasons: string[] };

function isValidTimestamp(value: string): boolean {
  return Number.isFinite(Date.parse(value));
}

function evidenceIsReviewed(evidence: TraceableEvidence): boolean {
  return (
    evidence.reviewStatus === "reviewed" &&
    Boolean(evidence.reviewedByRole?.trim()) &&
    Boolean(evidence.reviewedAt && isValidTimestamp(evidence.reviewedAt)) &&
    assessEvidenceProvenance(evidence).provenanceComplete
  );
}

/**
 * Creates a proposed project from a facilitator-recorded endorsed brief.
 * The status label is not proof of a valid community mandate or authority.
 */
export function createProjectFromBrief(input: {
  id: string;
  createdAt: string;
  brief: CommunityDecisionBrief;
  evidence: TraceableEvidence[];
}): ProjectCreationResult {
  const { brief } = input;
  const reasons: string[] = [];

  if (brief.status !== "endorsed") {
    reasons.push("A project proposal can only be drafted from a brief recorded as endorsed.");
  }
  if (!brief.selectedOptionId) {
    reasons.push("The decision brief must identify a selected response option.");
  }
  if (brief.selectedOptionId && !brief.optionsConsidered.some((option) => option.id === brief.selectedOptionId)) {
    reasons.push("The selected response option must exist in the decision brief snapshot.");
  }
  if (!brief.firstStep.trim()) reasons.push("The decision brief must include a practical first step.");
  if (!brief.steward.trim()) reasons.push("The decision brief must name an accountable steward role.");

  const briefEvidence = input.evidence.filter(
    (item) =>
      (item.decisionBriefId === brief.id || item.themeId === brief.themeId) &&
      evidenceIsReviewed(item),
  );
  if (briefEvidence.length === 0) {
    reasons.push("At least one evidence item linked to this brief must have completed a provenance review.");
  }

  if (!isValidTimestamp(input.createdAt)) reasons.push("The project creation timestamp is invalid.");
  if (!input.id.trim()) reasons.push("A project identifier is required.");

  if (reasons.length > 0) return { allowed: false, reasons };

  return {
    allowed: true,
    reasons: [],
    project: {
      id: input.id,
      createdAt: input.createdAt,
      decisionBriefId: brief.id,
      themeId: brief.themeId,
      title: brief.selectedOptionTitle,
      objective: brief.firstStep,
      selectedOptionId: brief.selectedOptionId,
      selectedOptionTitle: brief.selectedOptionTitle,
      stewardRole: brief.steward,
      sourceEvidenceIds: briefEvidence.map((item) => item.id),
      status: "proposed",
      actions: [],
    },
  };
}

export type ProjectPlanningResult =
  | { allowed: true; project: DeliveryProject; reasons: [] }
  | { allowed: false; reasons: string[] };

/**
 * Records a facilitator-entered reference to an external authorization process.
 * The reference is not authenticated here and does not itself prove authority.
 */
export function recordProjectPlanningAuthorization(input: {
  project: DeliveryProject;
  authorizationReference: string;
}): ProjectPlanningResult {
  const reasons: string[] = [];

  if (input.project.status !== "proposed") {
    reasons.push("Only a proposed project can be moved to planned status.");
  }
  if (!input.authorizationReference.trim()) {
    reasons.push("An external authorization reference is required before planning.");
  }

  if (reasons.length > 0) return { allowed: false, reasons };

  return {
    allowed: true,
    reasons: [],
    project: {
      ...input.project,
      planningAuthorizationReference: input.authorizationReference.trim(),
      status: "planned",
    },
  };
}

export function evaluateActionCompletion(
  action: DeliveryAction,
  project: DeliveryProject,
  evidence: TraceableEvidence[],
): { allowed: boolean; reasons: string[] } {
  const reasons: string[] = [];

  if (project.status !== "active") {
    reasons.push("A delivery action can only be marked complete while its project is active.");
  }
  if (!project.planningAuthorizationReference?.trim()) {
    reasons.push("An external authorization reference must be recorded before delivery can be marked complete.");
  }
  if (action.status !== "in-progress" && action.status !== "completed") {
    reasons.push("An action must be started before it can be marked complete.");
  }
  if (!action.id.trim() || !action.title.trim()) {
    reasons.push("The action needs an identifier and a clear title.");
  }
  if (!action.accountableRole.trim()) reasons.push("An accountable role is required before completion.");
  if (action.deliveryEvidenceIds.length === 0) {
    reasons.push("At least one reviewed delivery-evidence item must support action completion.");
  }

  const indexedEvidence = new Map(evidence.map((item) => [item.id, item]));
  for (const evidenceId of action.deliveryEvidenceIds) {
    const item = indexedEvidence.get(evidenceId);
    if (!item) {
      reasons.push(`Delivery evidence '${evidenceId}' was not found.`);
      continue;
    }
    if (item.projectId !== project.id) {
      reasons.push(`Evidence '${item.title}' is not scoped to this project.`);
    }
    if (item.reviewedByRole?.trim().toLowerCase() === action.accountableRole.trim().toLowerCase()) {
      reasons.push("Delivery evidence was reviewed by the same role accountable for the action.");
    }
    if (!evidenceIsReviewed(item)) {
      reasons.push(`Evidence '${item.title}' has not completed provenance review.`);
    }
  }

  return { allowed: reasons.length === 0, reasons };
}

export function evaluateProjectCompletion(
  project: DeliveryProject,
  evidence: TraceableEvidence[],
): { allowed: boolean; reasons: string[] } {
  const reasons: string[] = [];

  if (project.status !== "active") {
    reasons.push("A project must be active before it can be marked completed.");
  }
  if (project.actions.length === 0) {
    reasons.push("A project needs at least one recorded action before it can be marked completed.");
  }

  for (const action of project.actions) {
    if (action.status !== "completed") {
      reasons.push(`Action '${action.title}' is not marked complete.`);
      continue;
    }
    const check = evaluateActionCompletion(action, project, evidence);
    reasons.push(...check.reasons);
  }

  return { allowed: reasons.length === 0, reasons };
}

export type OutcomeReviewStatus =
  | "unreviewed"
  | "review-requested"
  | "human-reviewed"
  | "contested";

export type OutcomeDirection =
  | "increase-is-desired"
  | "decrease-is-desired"
  | "maintain"
  | "descriptive";

export interface HumanOutcomeReview {
  reviewerRole: string;
  reviewedAt: string;
  method: string;
  notes: string;
}

export interface OutcomeRecord {
  id: string;
  projectId: string;
  indicator: string;
  definition: string;
  unit: string;
  direction: OutcomeDirection;
  baselineValue: number;
  baselineAt: string;
  observedValue: number;
  observedAt: string;
  sourceEvidenceIds: string[];
  verificationEvidenceIds: string[];
  interpretation: string;
  contextualFactors: string;
  reviewStatus: OutcomeReviewStatus;
  humanReview?: HumanOutcomeReview | null;
}

export interface OutcomeReviewResult {
  allowed: boolean;
  reasons: string[];
  outcome?: OutcomeRecord;
}

export function evaluateOutcomeReview(input: {
  outcome: OutcomeRecord;
  project: DeliveryProject;
  evidence: TraceableEvidence[];
  review: HumanOutcomeReview;
}): { allowed: boolean; reasons: string[] } {
  const { outcome, project, evidence, review } = input;
  const reasons: string[] = [];

  if (project.status !== "active" && project.status !== "completed") {
    reasons.push("An outcome review requires a project that is active or completed.");
  }
  if (!project.planningAuthorizationReference?.trim()) {
    reasons.push("An external authorization reference must be recorded before an outcome can be reviewed.");
  }
  if (outcome.reviewStatus === "contested") {
    reasons.push("A contested outcome cannot be overwritten by a human review; retain the contest and document its resolution separately.");
  }
  if (outcome.projectId !== project.id) reasons.push("The outcome is not linked to the selected project.");
  if (!outcome.indicator.trim()) reasons.push("A measurable or clearly described indicator is required.");
  if (!outcome.definition.trim()) reasons.push("The indicator definition is required.");
  if (!outcome.unit.trim()) reasons.push("The unit of measurement or description is required.");
  if (!Number.isFinite(outcome.baselineValue) || !Number.isFinite(outcome.observedValue)) {
    reasons.push("Baseline and observed values must be finite numbers.");
  }

  const baselineTime = Date.parse(outcome.baselineAt);
  const observedTime = Date.parse(outcome.observedAt);
  if (!Number.isFinite(baselineTime)) reasons.push("A valid baseline date is required.");
  if (!Number.isFinite(observedTime)) reasons.push("A valid observation date is required.");
  if (
    Number.isFinite(baselineTime) &&
    Number.isFinite(observedTime) &&
    observedTime <= baselineTime
  ) {
    reasons.push("The observed value must be dated after the baseline.");
  }

  if (!outcome.interpretation.trim()) reasons.push("Record what the observed change may mean, including its limits.");
  if (!outcome.contextualFactors.trim()) {
    reasons.push("Record other contextual factors; do not imply that the project caused the change.");
  }
  if (outcome.sourceEvidenceIds.length === 0) {
    reasons.push("At least one evidence item supporting the observation is required.");
  }
  if (outcome.verificationEvidenceIds.length === 0) {
    reasons.push("At least one separate verification-evidence item is required.");
  }

  const sourceIds = new Set(outcome.sourceEvidenceIds);
  if (outcome.verificationEvidenceIds.some((id) => sourceIds.has(id))) {
    reasons.push("Verification evidence must be separate from the evidence used to report the observation.");
  }

  const indexedEvidence = new Map(evidence.map((item) => [item.id, item]));
  const requiredEvidenceIds = [...outcome.sourceEvidenceIds, ...outcome.verificationEvidenceIds];
  for (const evidenceId of requiredEvidenceIds) {
    const item = indexedEvidence.get(evidenceId);
    if (!item) {
      reasons.push(`Outcome evidence '${evidenceId}' was not found.`);
      continue;
    }
    if (item.projectId !== project.id) {
      reasons.push(`Evidence '${item.title}' is not scoped to this project.`);
    }
    if (
      outcome.verificationEvidenceIds.includes(evidenceId) &&
      item.reviewedByRole?.trim().toLowerCase() === review.reviewerRole.trim().toLowerCase()
    ) {
      reasons.push("The verification evidence was reviewed by the same role now recording the outcome review.");
    }
    if (!evidenceIsReviewed(item)) {
      reasons.push(`Evidence '${item.title}' has not completed provenance review.`);
    }
  }

  if (!review.reviewerRole.trim()) reasons.push("A human reviewer's accountable role is required.");
  if (review.reviewerRole.trim().toLowerCase() === project.stewardRole.trim().toLowerCase()) {
    reasons.push("The human reviewer role must be distinct from the project's accountable steward role.");
  }
  if (!review.method.trim()) reasons.push("The verification method must be recorded.");
  if (!review.notes.trim()) reasons.push("The reviewer must record the scope and limitations of their review.");
  if (!isValidTimestamp(review.reviewedAt)) reasons.push("A valid human review timestamp is required.");
  if (isValidTimestamp(outcome.observedAt) && isValidTimestamp(review.reviewedAt) &&
      Date.parse(review.reviewedAt) < Date.parse(outcome.observedAt)) {
    reasons.push("The human review cannot pre-date the observation being reviewed.");
  }

  return { allowed: reasons.length === 0, reasons };
}

/**
 * Records that a distinct accountable role completed a human review.
 * It is a review log, not a claim that causation or impact has been proven.
 */
export function recordHumanOutcomeReview(input: {
  outcome: OutcomeRecord;
  project: DeliveryProject;
  evidence: TraceableEvidence[];
  review: HumanOutcomeReview;
}): OutcomeReviewResult {
  const check = evaluateOutcomeReview(input);
  if (!check.allowed) return { allowed: false, reasons: check.reasons };

  return {
    allowed: true,
    reasons: [],
    outcome: {
      ...input.outcome,
      reviewStatus: "human-reviewed",
      humanReview: { ...input.review },
    },
  };
}
