// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import { FieldworkDeliveryStudio } from "@/components/fieldwork-delivery-studio";
import type { CommunityDecisionBrief, CommunityTheme } from "@/lib/community-intelligence";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const waterTheme = {
  id: "theme-water",
  title: "Reliable community water access",
  area: "household-wellbeing",
  signal: "need",
  scope: "community",
  affectedGroups: "Residents who rely on the shared service point",
  description: "Service interruptions affect daily water access.",
  existingResponses: "Residents already coordinate informal maintenance.",
} as unknown as CommunityTheme;

const waterBrief: CommunityDecisionBrief = {
  id: "brief-water",
  createdAt: "2027-01-08T10:00:00.000Z",
  themeId: waterTheme.id,
  themeTitle: waterTheme.title,
  decisionQuestion: "How should routine maintenance be strengthened?",
  selectedOptionId: "option-maintenance",
  selectedOptionTitle: "Locally stewarded maintenance",
  optionsConsidered: [{
    id: "option-maintenance",
    themeId: waterTheme.id,
    title: "Locally stewarded maintenance",
    approach: "Agree a transparent maintenance and escalation process.",
    tradeoffs: {
      equity: "promising",
      feasibility: "mixed",
      durability: "promising",
      ecology: "unknown",
    },
    risks: "A small number of residents could carry too much unpaid work.",
    safeguards: "Rotate responsibilities and record agreed support.",
    evidenceBasis: "Community discussion and service records.",
    evidenceGaps: "The current condition of every service point is not known.",
  }],
  rationale: "The recorded option strengthens local stewardship with explicit safeguards.",
  voicesToHear: "People unable to attend the first deliberation.",
  unresolvedIssues: "Long-term maintenance costs and specialist repairs.",
  safeguards: "Transparent roles, escalation and periodic review.",
  firstStep: "Map the shared service point and agree a maintenance schedule.",
  steward: "Community project coordinator",
  reviewWindow: "Review after the first quarter",
  status: "endorsed",
};

function setField(container: HTMLElement, id: string, value: string) {
  const field = container.querySelector<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  >(`#${id}`);
  if (!field) throw new Error(`Expected field #${id} to exist.`);
  fireEvent.change(field, { target: { value } });
}

function optionValue(container: HTMLElement, id: string, label: string) {
  const select = container.querySelector<HTMLSelectElement>(`#${id}`);
  if (!select) throw new Error(`Expected select #${id} to exist.`);
  const option = Array.from(select.options).find((item) => item.textContent?.trim() === label);
  if (!option) throw new Error(`Option "${label}" was not available in #${id}.`);
  return option.value;
}

function firstAvailableValue(container: HTMLElement, id: string) {
  const select = container.querySelector<HTMLSelectElement>(`#${id}`);
  if (!select) throw new Error(`Expected select #${id} to exist.`);
  const option = Array.from(select.options).find((item) => item.value !== "");
  if (!option) throw new Error(`No selectable record was available in #${id}.`);
  return option.value;
}

function addEvidence(
  container: HTMLElement,
  title: string,
  targetKind: "theme" | "project",
  targetId?: string,
  collectedAt = "2027-01-20",
) {
  setField(container, "delivery-evidence-target-kind", targetKind);
  setField(
    container,
    "delivery-evidence-target",
    targetId ?? firstAvailableValue(container, "delivery-evidence-target"),
  );
  setField(container, "delivery-evidence-title", title);
  setField(container, "delivery-evidence-source", `${title} source`);
  setField(container, "delivery-evidence-date", collectedAt);
  setField(container, "delivery-evidence-limitation", "The record covers the stated service point and observation period only.");
  setField(container, "delivery-evidence-reviewer", "Evidence reviewer");

  fireEvent.click(screen.getByRole("button", { name: "Add evidence draft" }));
  fireEvent.click(screen.getByRole("button", { name: "Review provenance fields" }));
  expect(screen.getAllByText("reviewed").length).toBeGreaterThan(0);
}

describe("fieldwork delivery workspace integration", () => {
  it("carries a water-service record from theme evidence through a proposal, evidenced action and human-reviewed outcome", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2027-01-10T10:00:00.000Z"));

    const { container } = render(
      <FieldworkDeliveryStudio briefs={[waterBrief]} themes={[waterTheme]} />,
    );

    // Evidence may be registered against the community theme before the decision.
    addEvidence(container, "Water-service baseline record", "theme", waterTheme.id, "2027-01-09");

    // An endorsed brief plus reviewed theme evidence creates only a proposal.
    setField(
      container,
      "delivery-project-brief",
      optionValue(container, "delivery-project-brief", "How should routine maintenance be strengthened? (endorsed)"),
    );
    fireEvent.click(screen.getByRole("button", { name: "Create proposed project" }));
    expect(screen.getByText(/Project created as a proposal/)).toBeTruthy();
    expect(screen.getByText("1 proposals")).toBeTruthy();

    // A recorded external authorization reference is required before planning.
    fireEvent.change(screen.getByLabelText(/External authorization reference/), {
      target: { value: "AUTH-REF-WATER-001" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Record reference & mark planned" }));
    expect(screen.getByText("planned")).toBeTruthy();

    // A project-scoped record is reviewed and attached to an accountable action.
    vi.setSystemTime(new Date("2027-01-11T10:00:00.000Z"));
    addEvidence(container, "Service-point repair record", "project", undefined, "2027-01-11");
    setField(container, "delivery-action-title", "Complete the priority service-point repair");
    setField(container, "delivery-action-owner", "Maintenance coordinator");
    setField(
      container,
      "delivery-action-evidence",
      optionValue(container, "delivery-action-evidence", "Service-point repair record"),
    );
    fireEvent.click(screen.getByRole("button", { name: "Add planned action" }));
    expect(screen.queryByRole("button", { name: "Mark complete with evidence" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    expect(screen.getByRole("button", { name: "Mark complete with evidence" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark complete with evidence" }));
    expect(screen.getByText(/Action marked complete with reviewed delivery evidence/)).toBeTruthy();


    // An action can be created before its delivery evidence exists.
    setField(container, "delivery-action-title", "Verify the completed repair");
    setField(container, "delivery-action-owner", "Maintenance coordinator");
    fireEvent.click(screen.getByRole("button", { name: "Add planned action" }));
    fireEvent.click(screen.getByRole("button", { name: "Start" }));

    // Evidence registered later can be attached after its provenance review.
    addEvidence(container, "Follow-up site check", "project", undefined, "2027-01-12");
    const attachSelect = container.querySelector<HTMLSelectElement>(
      'select[id^="delivery-action-attach-evidence-"]',
    );
    if (!attachSelect) throw new Error("Expected a late evidence attachment selector.");
    const lateEvidenceOption = Array.from(attachSelect.options).find(
      (option) => option.textContent?.trim() === "Follow-up site check",
    );
    if (!lateEvidenceOption) throw new Error("The reviewed follow-up evidence was not available.");
    fireEvent.change(attachSelect, { target: { value: lateEvidenceOption.value } });
    fireEvent.click(screen.getByRole("button", { name: "Attach evidence" }));
    expect(screen.getByText(/Reviewed delivery evidence attached to the action/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark complete with evidence" }));
    expect(screen.getByText(/Action marked complete with reviewed delivery evidence/)).toBeTruthy();

    // Project completion requires every recorded action to pass its evidence gate.
    fireEvent.click(screen.getByRole("button", { name: "Mark project complete" }));
    expect(screen.getByText(/Project marked complete after all recorded actions passed the evidence gate/)).toBeTruthy();

    // A completed project is closed to new actions.
    setField(container, "delivery-action-title", "Attempted late action");
    setField(container, "delivery-action-owner", "Maintenance coordinator");
    fireEvent.click(screen.getByRole("button", { name: "Add planned action" }));
    expect(screen.getByText(/Completed projects are closed to new actions/)).toBeTruthy();

    // Separate project-scoped evidence records support the later outcome observation.
    vi.setSystemTime(new Date("2027-01-21T10:00:00.000Z"));
    addEvidence(container, "Water-service observation log", "project", undefined, "2027-01-20");
    addEvidence(container, "Independent service-point check", "project", undefined, "2027-01-20");

    setField(container, "delivery-outcome-indicator", "Days of reliable water service per month");
    setField(container, "delivery-outcome-definition", "Count of calendar days when the service point was available.");
    setField(container, "delivery-outcome-unit", "days per month");
    setField(container, "delivery-outcome-baseline", "19");
    setField(container, "delivery-outcome-baseline-date", "2027-01-10");
    setField(container, "delivery-outcome-observed", "25");
    setField(container, "delivery-outcome-observed-date", "2027-01-20");
    setField(
      container,
      "delivery-outcome-source-evidence",
      optionValue(container, "delivery-outcome-source-evidence", "Water-service observation log"),
    );
    setField(
      container,
      "delivery-outcome-verification-evidence",
      optionValue(container, "delivery-outcome-verification-evidence", "Independent service-point check"),
    );
    setField(container, "delivery-outcome-interpretation", "Recorded availability was higher at the later observation.");
    setField(container, "delivery-outcome-context", "Rainfall, other repairs and seasonal demand may also have influenced service availability.");
    fireEvent.click(screen.getByRole("button", { name: "Add unreviewed outcome" }));

    fireEvent.change(screen.getByLabelText("Reviewer's accountable role"), {
      target: { value: "Independent monitoring reviewer" },
    });
    fireEvent.change(screen.getByLabelText("Verification method"), {
      target: { value: "Cross-check the service log against a separately recorded site check." },
    });
    fireEvent.change(screen.getByLabelText("Review scope and limitations"), {
      target: { value: "The review covers the stated service point and dates; it does not establish causation." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Record human review" }));

    expect(screen.getByText(/Human outcome review recorded/)).toBeTruthy();
    expect(screen.getByText("human reviewed")).toBeTruthy();
    expect(screen.getByText(/does not prove that the project caused the observed change/)).toBeTruthy();
    expect(screen.getByText(/does not prove source truth, representativeness, causal attribution or independent audit/)).toBeTruthy();
  });
});
