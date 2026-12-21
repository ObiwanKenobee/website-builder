import { describe, expect, it } from "vitest";

import { evidenceBriefs, researchDocuments, workingPapers } from "@/lib/research-papers";

describe("research library", () => {
  it("contains the eight foundational working papers", () => {
    expect(workingPapers).toHaveLength(8);
    expect(workingPapers.map((paper) => paper.slug)).toContain("household-as-infrastructure");
    expect(workingPapers.map((paper) => paper.slug)).toContain("measuring-flourishing-africa");
  });

  it("contains evidence briefs separately from the working-paper series", () => {
    expect(evidenceBriefs).toHaveLength(2);
    expect(evidenceBriefs.every((document) => document.kind === "Evidence brief")).toBe(true);
  });

  it("provides source content and keywords for every public document", () => {
    expect(researchDocuments).toHaveLength(10);
    for (const document of researchDocuments) {
      expect(document.content).toContain("# ");
      expect(document.keywords.length).toBeGreaterThan(0);
      expect(document.summary.length).toBeGreaterThan(40);
    }
  });
});
