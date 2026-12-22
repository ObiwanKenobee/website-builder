import { describe, expect, it } from "vitest";

import {
  createDecisionBrief,
  createEmptyCommunityIntelligence,
  summarizeCommunityIntelligence,
  type CommunityTheme,
  type DecisionOption,
} from "@/lib/community-intelligence";

const theme: CommunityTheme = {
  id: "theme-water",
  title: "Reliable community water access",
  area: "material",
  signal: "pressure",
  scope: "ward",
  affectedGroups: "People who rely on shared water points",
  description: "Water access is variable across the area.",
  existingResponses: "Community members coordinate informal repairs.",
};

const option: DecisionOption = {
  id: "option-maintain",
  themeId: theme.id,
  title: "Support locally stewarded maintenance",
  approach: "Agree a transparent maintenance and referral process.",
  tradeoffs: {
    equity: "promising",
    feasibility: "mixed",
    durability: "promising",
    ecology: "unknown",
  },
  risks: "Maintenance responsibilities could fall on a small group.",
  safeguards: "Rotate roles and publish agreed contributions.",
  evidenceBasis: "Community discussion and service records.",
  evidenceGaps: "No current condition assessment of all water points.",
};

describe("community intelligence model", () => {
  it("starts with empty collections rather than fabricated community data", () => {
    expect(createEmptyCommunityIntelligence()).toEqual({
      themes: [],
      assets: [],
      partners: [],
      options: [],
      briefs: [],
    });
  });

  it("summarizes signals and commitments without producing a community score", () => {
    const data = createEmptyCommunityIntelligence();
    data.themes.push(theme);
    data.themes.push({ ...theme, id: "theme-enterprise", signal: "opportunity" });
    data.assets.push({
      id: "asset-1",
      title: "Community repair skills",
      type: "skills",
      steward: "community",
      contribution: "Local knowledge of basic maintenance.",
      themeId: theme.id,
    });
    data.partners.push({
      id: "partner-1",
      organisation: "County water office",
      role: "Technical support",
      contribution: "Review maintenance requirements.",
      engagement: "committed",
      themeId: theme.id,
    });

    const summary = summarizeCommunityIntelligence(data);

    expect(summary).toMatchObject({
      themes: 2,
      pressures: 1,
      opportunities: 1,
      assets: 1,
      partners: 1,
      committedPartners: 1,
      options: 0,
      briefs: 0,
      endorsedBriefs: 0,
    });
    expect(summary).not.toHaveProperty("score");
  });

  it("creates an auditable brief snapshot without forcing a decision", () => {
    const brief = createDecisionBrief({
      id: "brief-1",
      createdAt: "2026-12-21T10:00:00.000Z",
      theme,
      decisionQuestion: "How should maintenance be supported?",
      selectedOption: null,
      options: [option],
      rationale: "",
      voicesToHear: "People who use the water points most often.",
      unresolvedIssues: "Condition and cost estimates need verification.",
      safeguards: "No household contribution is assumed.",
      firstStep: "Convene a community review.",
      steward: "Shared community and county stewardship",
      reviewWindow: "After the initial review meeting",
      status: "deliberating",
    });

    expect(brief.selectedOptionId).toBe("");
    expect(brief.selectedOptionTitle).toContain("deliberation remains open");
    expect(brief.optionsConsidered).toHaveLength(1);
    expect(brief.optionsConsidered[0]?.tradeoffs.ecology).toBe("unknown");
    expect(brief).toHaveProperty("unresolvedIssues");
  });
});
