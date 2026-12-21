import type { ReflectionDomainId } from "@/lib/household-reflection";

export type CommunitySignalType = "pressure" | "opportunity";
export type CommunityScope = "settlement" | "ward" | "sub-county" | "county" | "other";
export type CommunityAssetType =
  | "ecological"
  | "infrastructure"
  | "skills"
  | "social"
  | "civic";
export type CommunitySteward =
  | "community"
  | "public"
  | "civil-society"
  | "private"
  | "shared";
export type PartnerEngagement =
  | "identified"
  | "invited"
  | "exploring"
  | "committed"
  | "delivered";
export type TradeoffRating = "promising" | "mixed" | "unknown";
export type TradeoffDimension = "equity" | "feasibility" | "durability" | "ecology";
export type DecisionStatus = "deliberating" | "endorsed" | "paused" | "reviewing";

export interface CommunityTheme {
  id: string;
  title: string;
  area: ReflectionDomainId;
  signal: CommunitySignalType;
  scope: CommunityScope;
  affectedGroups: string;
  description: string;
  existingResponses: string;
}

export interface CommunityAsset {
  id: string;
  title: string;
  type: CommunityAssetType;
  steward: CommunitySteward;
  contribution: string;
  themeId: string;
}

export interface PartnerCommitment {
  id: string;
  organisation: string;
  role: string;
  contribution: string;
  engagement: PartnerEngagement;
  themeId: string;
}

export interface OptionTradeoffs {
  equity: TradeoffRating;
  feasibility: TradeoffRating;
  durability: TradeoffRating;
  ecology: TradeoffRating;
}

export interface DecisionOption {
  id: string;
  themeId: string;
  title: string;
  approach: string;
  tradeoffs: OptionTradeoffs;
  risks: string;
  safeguards: string;
  evidenceBasis: string;
  evidenceGaps: string;
}

export interface DecisionOptionSnapshot extends DecisionOption {}

export interface CommunityDecisionBrief {
  id: string;
  createdAt: string;
  themeId: string;
  themeTitle: string;
  decisionQuestion: string;
  selectedOptionId: string;
  selectedOptionTitle: string;
  optionsConsidered: DecisionOptionSnapshot[];
  rationale: string;
  voicesToHear: string;
  unresolvedIssues: string;
  safeguards: string;
  firstStep: string;
  steward: string;
  reviewWindow: string;
  status: DecisionStatus;
}

export interface CommunityIntelligenceData {
  themes: CommunityTheme[];
  assets: CommunityAsset[];
  partners: PartnerCommitment[];
  options: DecisionOption[];
  briefs: CommunityDecisionBrief[];
}

export function createEmptyCommunityIntelligence(): CommunityIntelligenceData {
  return {
    themes: [],
    assets: [],
    partners: [],
    options: [],
    briefs: [],
  };
}

export function summarizeCommunityIntelligence(data: CommunityIntelligenceData) {
  return {
    themes: data.themes.length,
    pressures: data.themes.filter((theme) => theme.signal === "pressure").length,
    opportunities: data.themes.filter((theme) => theme.signal === "opportunity").length,
    assets: data.assets.length,
    partners: data.partners.length,
    committedPartners: data.partners.filter(
      (partner) => partner.engagement === "committed" || partner.engagement === "delivered",
    ).length,
    options: data.options.length,
    briefs: data.briefs.length,
    endorsedBriefs: data.briefs.filter((brief) => brief.status === "endorsed").length,
  };
}

export function createDecisionBrief(input: {
  id: string;
  createdAt: string;
  theme: CommunityTheme;
  decisionQuestion: string;
  selectedOption: DecisionOption | null;
  options: DecisionOption[];
  rationale: string;
  voicesToHear: string;
  unresolvedIssues: string;
  safeguards: string;
  firstStep: string;
  steward: string;
  reviewWindow: string;
  status: DecisionStatus;
}): CommunityDecisionBrief {
  return {
    id: input.id,
    createdAt: input.createdAt,
    themeId: input.theme.id,
    themeTitle: input.theme.title,
    decisionQuestion: input.decisionQuestion,
    selectedOptionId: input.selectedOption?.id ?? "",
    selectedOptionTitle: input.selectedOption?.title ?? "No option selected — deliberation remains open",
    optionsConsidered: input.options.map((option) => ({
      ...option,
      tradeoffs: { ...option.tradeoffs },
    })),
    rationale: input.rationale,
    voicesToHear: input.voicesToHear,
    unresolvedIssues: input.unresolvedIssues,
    safeguards: input.safeguards,
    firstStep: input.firstStep,
    steward: input.steward,
    reviewWindow: input.reviewWindow,
    status: input.status,
  };
}
