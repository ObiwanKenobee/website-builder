import { describe, expect, it } from "vitest";

import { summarizeReflection } from "@/lib/household-reflection";

describe("summarizeReflection", () => {
  it("returns an empty reflection before the user makes selections", () => {
    expect(summarizeReflection({})).toEqual({
      total: 6,
      explored: 0,
      supported: [],
      growing: [],
      strained: [],
    });
  });

  it("groups the selected dimensions without calculating a composite score", () => {
    const summary = summarizeReflection({
      material: "strained",
      care: "growing",
      relationships: "supported",
    });

    expect(summary.explored).toBe(3);
    expect(summary.total).toBe(6);
    expect(summary.strained.map((domain) => domain.id)).toEqual(["material"]);
    expect(summary.growing.map((domain) => domain.id)).toEqual(["care"]);
    expect(summary.supported.map((domain) => domain.id)).toEqual(["relationships"]);
    expect(summary).not.toHaveProperty("score");
  });
});
