import type { ReflectionDomainId } from "@/lib/household-reflection";

export type ResourceCondition = "reliable" | "variable" | "constrained";
export type NeedUrgency = "immediate" | "near-term" | "long-term";
export type AspirationHorizon = "near-term" | "within-year" | "longer-term";
export type EvidenceKind =
  | "lived-experience"
  | "community-record"
  | "service-data"
  | "public-research"
  | "other";
export type PrioritySteward = "household" | "community" | "institution" | "shared";
export type PriorityStage = "proposed" | "underway" | "learning" | "completed";
export type PrioritySource = "need" | "aspiration";

export interface ResourceEntry {
  id: string;
  title: string;
  area: ReflectionDomainId;
  condition: ResourceCondition;
  details: string;
}

export interface NeedEntry {
  id: string;
  title: string;
  area: ReflectionDomainId;
  urgency: NeedUrgency;
  details: string;
}

export interface AspirationEntry {
  id: string;
  title: string;
  area: ReflectionDomainId;
  horizon: AspirationHorizon;
  details: string;
}

export interface EvidenceEntry {
  id: string;
  source: string;
  kind: EvidenceKind;
  area: ReflectionDomainId;
  finding: string;
  limitation: string;
}

export interface PriorityEntry {
  id: string;
  sourceId: string;
  sourceType: PrioritySource;
  title: string;
  area: ReflectionDomainId;
  rationale: string;
  firstStep: string;
  steward: PrioritySteward;
  stage: PriorityStage;
  evidenceIds: string[];
}

export interface HouseholdWorkspaceData {
  resources: ResourceEntry[];
  needs: NeedEntry[];
  aspirations: AspirationEntry[];
  evidence: EvidenceEntry[];
  priorities: PriorityEntry[];
}

export function createEmptyWorkspace(): HouseholdWorkspaceData {
  return {
    resources: [],
    needs: [],
    aspirations: [],
    evidence: [],
    priorities: [],
  };
}

export function summarizeWorkspace(workspace: HouseholdWorkspaceData) {
  const counts = {
    resources: workspace.resources.length,
    needs: workspace.needs.length,
    aspirations: workspace.aspirations.length,
    evidence: workspace.evidence.length,
    priorities: workspace.priorities.length,
  };

  return {
    counts,
    total: Object.values(counts).reduce((sum, count) => sum + count, 0),
    openNeeds: workspace.needs.filter((need) => need.urgency !== "long-term").length,
    proposedPriorities: workspace.priorities.filter(
      (priority) => priority.stage === "proposed",
    ).length,
    completedPriorities: workspace.priorities.filter(
      (priority) => priority.stage === "completed",
    ).length,
  };
}

export function createPriorityFromSource(
  source: Pick<NeedEntry | AspirationEntry, "id" | "title" | "area">,
  sourceType: PrioritySource,
): PriorityEntry {
  return {
    id: `priority-${source.id}`,
    sourceId: source.id,
    sourceType,
    title: source.title,
    area: source.area,
    rationale: "",
    firstStep: "",
    steward: "shared",
    stage: "proposed",
    evidenceIds: [],
  };
}

export function isAlreadyPrioritized(
  priorities: PriorityEntry[],
  sourceId: string,
): boolean {
  return priorities.some((priority) => priority.sourceId === sourceId);
}
