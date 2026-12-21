import { describe, expect, it } from "vitest";

import { evidenceBriefs, researchDocuments, researchResources, workingPapers } from "@/lib/research-papers";

describe("research library", () => {
  it("contains the eight foundational working papers", () => {
    expect(workingPapers).toHaveLength(8);
    expect(workingPapers.find((paper) => paper.slug === "household-as-infrastructure")?.version).toBe("0.2");
    expect(workingPapers.map((paper) => paper.slug)).toContain("household-as-infrastructure");
    expect(workingPapers.map((paper) => paper.slug)).toContain("measuring-flourishing-africa");
  });

  it("contains evidence briefs separately from the working-paper series", () => {
    expect(evidenceBriefs).toHaveLength(2);
    expect(evidenceBriefs.every((document) => document.kind === "Evidence brief")).toBe(true);
  });

  it("contains source-review and methods resources separately", () => {
    expect(researchResources).toHaveLength(2);
    expect(researchResources.every((document) => document.kind === "Research resource")).toBe(true);
    expect(researchResources.map((document) => document.slug)).toContain("household-infrastructure-pilot-protocol");
  });

  it("provides source content and keywords for every public document", () => {
    expect(researchDocuments).toHaveLength(12);
    for (const document of researchDocuments) {
      expect(document.content).toContain("# ");
      expect(document.keywords.length).toBeGreaterThan(0);
      expect(document.summary.length).toBeGreaterThan(40);
    }
  });
});
