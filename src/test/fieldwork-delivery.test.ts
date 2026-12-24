import { describe, expect, it } from "vitest";

import {
  attachReviewedDeliveryEvidence,
  createProjectFromBrief,
  evaluateActionCompletion,
  evaluateOutcomeReview,
  evaluateProjectCompletion,
  recordHumanOutcomeReview,
  recordProjectPlanningAuthorization,
  reviewEvidenceMetadata,
  type DeliveryAction,
  type DeliveryProject,
  type OutcomeRecord,
  type TraceableEvidence,
} from "@/lib/fieldwork-delivery";
import type { CommunityDecisionBrief } from "@/lib/community-intelligence";

const brief: CommunityDecisionBrief = {
  id: "brief-water",
  createdAt: "2026-12-01T10:00:00.000Z",
  themeId: "theme-water",
  themeTitle: "Reliable community water access",
  decisionQuestion: "How should maintenance be strengthened?",
  selectedOptionId: "option-maintenance",
  selectedOptionTitle: "Locally stewarded maintenance",
  optionsConsidered: [{
    id: "option-maintenance",
    themeId: "theme-water",
    title: "Locally stewarded maintenance",
    approach: "Agree a transparent maintenance process.",
    tradeoffs: {
      equity: "promising",
      feasibility: "mixed",
      durability: "promising",
      ecology: "unknown",
    },
    risks: "Maintenance work could fall on too few people.",
    safeguards: "Rotate roles and document responsibilities.",
    evidenceBasis: "Community discussion and service records.",
    evidenceGaps: "Current condition data is incomplete.",
  }],
  rationale: "The recorded process selected a locally stewarded approach.",
  voicesToHear: "People unable to attend the first meeting.",
  unresolvedIssues: "Long-term maintenance costs.",
  safeguards: "Transparent roles and regular review.",
  firstStep: "Convene a service-point mapping and maintenance meeting.",
  steward: "Community project coordinator",
  reviewWindow: "At the end of the first quarter",
  status: "endorsed",
};

function evidenceRecord(input: {
  id: string;
  themeId?: string;
  decisionBriefId?: string;
  projectId?: string;
  sourceLabel?: string;
}): TraceableEvidence {
  const draft: TraceableEvidence = {
    id: input.id,
    title: input.sourceLabel ?? input.id,
    sourceLabel: input.sourceLabel ?? "Community water-service record",
    sourceType: "Service record",
    collectionMethod: "Document review",
    collectedAt: "2026-12-05T10:00:00.000Z",
    limitations: "Records cover only the participating service points.",
    accessBasis: "community-authorized",
    permissionReference: "permission-ref-01",
    finding: "The service record documents interruptions and maintenance visits.",
    ...(input.themeId ? { themeId: input.themeId } : {}),
    ...(input.decisionBriefId ? { decisionBriefId: input.decisionBriefId } : {}),
    ...(input.projectId ? { projectId: input.projectId } : {}),
    reviewStatus: "draft",
  };

  const reviewed = reviewEvidenceMetadata({
    evidence: draft,
    reviewerRole: "Evidence reviewer",
    reviewedAt: "2026-12-06T10:00:00.000Z",
  });

  if (!reviewed.allowed || !reviewed.evidence) {
    throw new Error(reviewed.reasons.join("; "));
  }
  return reviewed.evidence;
}

const project: DeliveryProject = {
  id: "project-water",
  createdAt: "2026-12-07T10:00:00.000Z",
  decisionBriefId: brief.id,
  themeId: brief.themeId,
  title: brief.selectedOptionTitle,
  objective: brief.firstStep,
  selectedOptionId: brief.selectedOptionId,
  selectedOptionTitle: brief.selectedOptionTitle,
  stewardRole: "Community project coordinator",
  sourceEvidenceIds: ["evidence-decision"],
  planningAuthorizationReference: "AUTH-REF-01",
  status: "active",
  actions: [],
};

const outcome: OutcomeRecord = {
  id: "outcome-water",
  projectId: project.id,
  indicator: "Days without service interruption per month",
  definition: "Number of calendar days in the month when the service point was available.",
  unit: "days per month",
  direction: "increase-is-desired",
  baselineValue: 19,
  baselineAt: "2026-12-01T00:00:00.000Z",
  observedValue: 25,
  observedAt: "2027-03-01T00:00:00.000Z",
  sourceEvidenceIds: ["evidence-observation"],
  verificationEvidenceIds: ["evidence-verification"],
  interpretation: "Recorded availability increased over the observation period.",
  contextualFactors: "Rainfall and a separate county repair programme may also have influenced service availability.",
  reviewStatus: "unreviewed",
};

const humanReview = {
  reviewerRole: "Independent monitoring reviewer",
  reviewedAt: "2027-03-15T10:00:00.000Z",
  method: "Cross-check sampled service logs with a documented site inspection.",
  notes: "The check covered the named service point and period; it does not establish causation.",
};

describe("fieldwork delivery traceability", () => {
  it("requires complete provenance before evidence can be marked reviewed", () => {
    const item = evidenceRecord({ id: "evidence-1" });
    expect(item.reviewStatus).toBe("reviewed");
    expect(item.reviewedByRole).toBe("Evidence reviewer");

    const { reviewedByRole: _reviewedByRole, reviewedAt: _reviewedAt, ...itemWithoutReview } = item;
    const incomplete = reviewEvidenceMetadata({
      evidence: {
        ...itemWithoutReview,
        reviewStatus: "draft",
        limitations: "",
      },
      reviewerRole: "",
      reviewedAt: "not-a-date",
    });

    expect(incomplete.allowed).toBe(false);
    expect(incomplete.reasons).toContain("Evidence limitations must be recorded.");
    expect(incomplete.reasons).toContain("A reviewing role is required.");
  });

  it("creates a proposed project only from an endorsed brief with a selected path and reviewed evidence", () => {
    const result = createProjectFromBrief({
      id: "project-new",
      createdAt: "2026-12-07T10:00:00.000Z",
      brief,
      evidence: [evidenceRecord({ id: "evidence-brief", decisionBriefId: brief.id })],
    });

    expect(result.allowed).toBe(true);
    if (!result.allowed) return;
    expect(result.project.status).toBe("proposed");
    expect(result.project.sourceEvidenceIds).toEqual(["evidence-brief"]);
    expect(result.project.actions).toEqual([]);
  });

  it("requires a recorded external authorization reference before moving a proposal to planned", () => {
    const proposal = { ...project, status: "proposed" as const };

    const missingReference = recordProjectPlanningAuthorization({
      project: proposal,
      authorizationReference: "  ",
    });
    expect(missingReference.allowed).toBe(false);
    if (!missingReference.allowed) {
      expect(missingReference.reasons).toContain("An external authorization reference is required before planning.");
    }

    const planned = recordProjectPlanningAuthorization({
      project: proposal,
      authorizationReference: "  AUTH-REF-2026-001  ",
    });
    expect(planned.allowed).toBe(true);
    if (planned.allowed) {
      expect(planned.project.status).toBe("planned");
      expect(planned.project.planningAuthorizationReference).toBe("AUTH-REF-2026-001");
    }

    const alreadyActive = recordProjectPlanningAuthorization({
      project,
      authorizationReference: "AUTH-REF-2026-002",
    });
    expect(alreadyActive.allowed).toBe(false);
  });

  it("carries reviewed evidence from the shared theme into a later decision project", () => {
    const themeEvidence = evidenceRecord({
      id: "evidence-theme",
      themeId: brief.themeId,
    });
    const result = createProjectFromBrief({
      id: "project-from-theme",
      createdAt: "2026-12-07T10:00:00.000Z",
      brief,
      evidence: [themeEvidence],
    });

    expect(result.allowed).toBe(true);
    if (!result.allowed) return;
    expect(result.project.sourceEvidenceIds).toEqual(["evidence-theme"]);
  });

  it("does not promote deliberation or a brief without reviewed evidence into a project", () => {
    const openBrief = { ...brief, status: "deliberating" as const };
    const openResult = createProjectFromBrief({
      id: "project-blocked",
      createdAt: "2026-12-07T10:00:00.000Z",
      brief: openBrief,
      evidence: [evidenceRecord({ id: "evidence-brief", decisionBriefId: brief.id })],
    });
    expect(openResult.allowed).toBe(false);
    if (!openResult.allowed) {
      expect(openResult.reasons).toContain(
        "A project proposal can only be drafted from a brief recorded as endorsed.",
      );
    }

    const noEvidence = createProjectFromBrief({
      id: "project-no-evidence",
      createdAt: "2026-12-07T10:00:00.000Z",
      brief,
      evidence: [],
    });
    expect(noEvidence.allowed).toBe(false);
  });

  it("requires project-scoped reviewed evidence before an action can be marked complete", () => {
    const action: DeliveryAction = {
      id: "action-map-points",
      title: "Map shared service points",
      description: "Record a broad service-point inventory.",
      accountableRole: "Field coordinator",
      dueAt: "2027-01-31T00:00:00.000Z",
      status: "in-progress",
      deliveryEvidenceIds: [],
    };

    expect(evaluateActionCompletion(action, project, []).allowed).toBe(false);

    const withEvidence = {
      ...action,
      deliveryEvidenceIds: ["evidence-action"],
    };
    const scopedEvidence = evidenceRecord({
      id: "evidence-action",
      projectId: project.id,
      sourceLabel: "Service-point mapping record",
    });
    expect(evaluateActionCompletion(withEvidence, project, [scopedEvidence]).allowed).toBe(true);
    expect(
      evaluateActionCompletion({ ...withEvidence, status: "planned" }, project, [scopedEvidence]).allowed,
    ).toBe(false);
    expect(
      evaluateActionCompletion({ ...withEvidence, status: "blocked" }, project, [scopedEvidence]).allowed,
    ).toBe(false);
    expect(evaluateActionCompletion(withEvidence, { ...project, status: "proposed" }, [scopedEvidence]).allowed).toBe(false);
    expect(
      evaluateActionCompletion(withEvidence, { ...project, planningAuthorizationReference: "" }, [scopedEvidence]).allowed,
    ).toBe(false);

    const wrongProjectEvidence = evidenceRecord({
      id: "evidence-action",
      projectId: "another-project",
    });
    expect(evaluateActionCompletion(withEvidence, project, [wrongProjectEvidence]).allowed).toBe(false);

    const selfReviewedEvidence = {
      ...scopedEvidence,
      reviewedByRole: action.accountableRole,
    };
    const selfReview = evaluateActionCompletion(withEvidence, project, [selfReviewedEvidence]);
    expect(selfReview.allowed).toBe(false);
    expect(selfReview.reasons).toContain(
      "Delivery evidence was reviewed by the same role accountable for the action.",
    );
  });


  it("attaches later evidence only when it is reviewed, project-scoped and independently reviewed", () => {
    const action: DeliveryAction = {
      id: "action-later-evidence",
      title: "Complete the service-point repair",
      description: "Record the repair and supporting evidence.",
      accountableRole: "Maintenance lead",
      dueAt: "2027-01-31T00:00:00.000Z",
      status: "in-progress",
      deliveryEvidenceIds: [],
    };
    const activeProject = { ...project, actions: [action] };
    const projectEvidence = evidenceRecord({ id: "evidence-later", projectId: project.id });

    const attached = attachReviewedDeliveryEvidence({
      action,
      project: activeProject,
      evidence: [projectEvidence],
      evidenceId: projectEvidence.id,
    });
    expect(attached.allowed).toBe(true);
    if (attached.allowed) {
      expect(attached.action.deliveryEvidenceIds).toEqual([projectEvidence.id]);
    }

    const wrongProject = evidenceRecord({ id: "evidence-wrong-project", projectId: "another-project" });
    const rejected = attachReviewedDeliveryEvidence({
      action,
      project: activeProject,
      evidence: [wrongProject],
      evidenceId: wrongProject.id,
    });
    expect(rejected.allowed).toBe(false);

    const selfReviewed = {
      ...projectEvidence,
      reviewedByRole: action.accountableRole,
    };
    const selfReviewRejected = attachReviewedDeliveryEvidence({
      action,
      project: activeProject,
      evidence: [selfReviewed],
      evidenceId: selfReviewed.id,
    });
    expect(selfReviewRejected.allowed).toBe(false);
  });

  it("marks a project complete only after every action has reviewed delivery evidence", () => {
    const action: DeliveryAction = {
      id: "action-finished",
      title: "Complete a service-point repair",
      description: "Record and review the repair.",
      accountableRole: "Maintenance lead",
      dueAt: "2027-01-31T00:00:00.000Z",
      status: "completed",
      deliveryEvidenceIds: ["evidence-action"],
    };
    const activeProject = { ...project, actions: [action] };
    const deliveryEvidence = evidenceRecord({
      id: "evidence-action",
      projectId: project.id,
      sourceLabel: "Repair acceptance record",
    });

    expect(evaluateProjectCompletion(activeProject, [deliveryEvidence]).allowed).toBe(true);
    expect(
      evaluateProjectCompletion({ ...activeProject, status: "proposed" }, [deliveryEvidence]).allowed,
    ).toBe(false);
    expect(
      evaluateProjectCompletion({ ...activeProject, actions: [{ ...action, status: "in-progress" }] }, [deliveryEvidence]).allowed,
    ).toBe(false);
    expect(evaluateProjectCompletion({ ...activeProject, actions: [] }, []).allowed).toBe(false);
  });

  it("requires baseline and observation dates in order, separate reviewed verification evidence and a distinct reviewer role", () => {
    const evidence = [
      evidenceRecord({ id: "evidence-observation", projectId: project.id }),
      evidenceRecord({ id: "evidence-verification", projectId: project.id }),
    ];

    expect(
      evaluateOutcomeReview({ outcome, project, evidence, review: humanReview }).allowed,
    ).toBe(true);
    expect(
      evaluateOutcomeReview({ outcome, project: { ...project, status: "proposed" }, evidence, review: humanReview }).allowed,
    ).toBe(false);
    expect(
      evaluateOutcomeReview({ outcome: { ...outcome, reviewStatus: "contested" }, project, evidence, review: humanReview }).allowed,
    ).toBe(false);
    expect(
      evaluateOutcomeReview({ outcome, project: { ...project, planningAuthorizationReference: "" }, evidence, review: humanReview }).allowed,
    ).toBe(false);

    expect(
      evaluateOutcomeReview({
        outcome: { ...outcome, observedAt: "2026-11-01T00:00:00.000Z" },
        project,
        evidence,
        review: humanReview,
      }).allowed,
    ).toBe(false);

    expect(
      evaluateOutcomeReview({
        outcome: { ...outcome, observedAt: outcome.baselineAt },
        project,
        evidence,
        review: humanReview,
      }).allowed,
    ).toBe(false);

    expect(
      evaluateOutcomeReview({
        outcome: { ...outcome, verificationEvidenceIds: ["evidence-observation"] },
        project,
        evidence,
        review: humanReview,
      }).allowed,
    ).toBe(false);

    expect(
      evaluateOutcomeReview({
        outcome,
        project,
        evidence,
        review: { ...humanReview, reviewerRole: project.stewardRole },
      }).allowed,
    ).toBe(false);

    const selfReviewedVerification = [
      evidence[0],
      { ...evidence[1], reviewedByRole: humanReview.reviewerRole },
    ];
    const sameRoleReview = evaluateOutcomeReview({
      outcome,
      project,
      evidence: selfReviewedVerification,
      review: humanReview,
    });
    expect(sameRoleReview.allowed).toBe(false);
    expect(sameRoleReview.reasons).toContain(
      "The verification evidence was reviewed by the same role now recording the outcome review.",
    );
  });

  it("records a human review without converting it into an automatic impact or causal claim", () => {
    const evidence = [
      evidenceRecord({ id: "evidence-observation", projectId: project.id }),
      evidenceRecord({ id: "evidence-verification", projectId: project.id }),
    ];

    const result = recordHumanOutcomeReview({
      outcome,
      project,
      evidence,
      review: humanReview,
    });

    expect(result.allowed).toBe(true);
    if (!result.allowed || !result.outcome) return;
    expect(result.outcome.reviewStatus).toBe("human-reviewed");
    expect(result.outcome.humanReview?.reviewerRole).toBe(humanReview.reviewerRole);
    expect(result.outcome.contextualFactors).toContain("Rainfall");
    expect(result.outcome).not.toHaveProperty("impactScore");
  });
});
