import { describe, expect, it } from "vitest";

import {
  createEmptyWorkspace,
  createPriorityFromSource,
  isAlreadyPrioritized,
  summarizeWorkspace,
} from "@/lib/household-workspace";

describe("household workspace model", () => {
  it("starts with empty collections", () => {
    expect(createEmptyWorkspace()).toEqual({
      resources: [],
      needs: [],
      aspirations: [],
      evidence: [],
      priorities: [],
    });
  });

  it("summarizes working records without generating a household score", () => {
    const workspace = createEmptyWorkspace();
    workspace.resources.push({
      id: "r1",
      title: "Shared rainwater tank",
      area: "material",
      condition: "variable",
      details: "",
    });
    workspace.needs.push({
      id: "n1",
      title: "More reliable water access",
      area: "material",
      urgency: "immediate",
      details: "",
    });
    workspace.needs.push({
      id: "n2",
      title: "Improve home connectivity",
      area: "digital",
      urgency: "long-term",
      details: "",
    });

    const summary = summarizeWorkspace(workspace);

    expect(summary.total).toBe(3);
    expect(summary.counts.resources).toBe(1);
    expect(summary.counts.needs).toBe(2);
    expect(summary.openNeeds).toBe(1);
    expect(summary).not.toHaveProperty("score");
  });

  it("turns a selected need into an editable proposed priority", () => {
    const priority = createPriorityFromSource(
      { id: "n1", title: "Reliable water access", area: "material" },
      "need",
    );

    expect(priority).toMatchObject({
      id: "priority-n1",
      sourceId: "n1",
      sourceType: "need",
      title: "Reliable water access",
      stage: "proposed",
      steward: "shared",
    });
    expect(priority.rationale).toBe("");
    expect(priority.evidenceIds).toEqual([]);
    expect(isAlreadyPrioritized([priority], "n1")).toBe(true);
    expect(isAlreadyPrioritized([priority], "n2")).toBe(false);
  });
});
