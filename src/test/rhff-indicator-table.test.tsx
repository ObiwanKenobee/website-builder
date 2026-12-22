import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { RhffIndicatorTable } from "@/components/rhff-indicator-table";
import { rhffIndicators } from "@/lib/rhff-measurement";

describe("RHFF indicator table", () => {
  it("shows a paginated catalogue and advances to the next page", () => {
    render(
      <RhffIndicatorTable
        indicators={rhffIndicators}
        selectedIndicatorIds={[]}
        onToggleIndicator={vi.fn()}
        onSelectForObservation={vi.fn()}
      />,
    );

    expect(screen.getByText("Showing 10 of 64 filtered indicators")).toBeInTheDocument();
    expect(screen.getByText("Page 1 of 7")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next page" }));

    expect(screen.getByText("Page 2 of 7")).toBeInTheDocument();
  });

  it("sorts the catalogue by indicator name", () => {
    render(
      <RhffIndicatorTable
        indicators={rhffIndicators.slice(0, 10)}
        selectedIndicatorIds={[]}
        onToggleIndicator={vi.fn()}
        onSelectForObservation={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Sort by Indicator" }));

    const body = screen.getByRole("table").querySelector("tbody");
    expect(body).not.toBeNull();
    const firstRow = within(body as HTMLElement).getAllByRole("row")[0];
    expect(within(firstRow).getByText("Access time to essential services")).toBeInTheDocument();
  });

  it("keeps selection and record-evidence actions connected to the indicator ID", () => {
    const onToggleIndicator = vi.fn();
    const onSelectForObservation = vi.fn();
    const indicator = rhffIndicators[0];

    render(
      <RhffIndicatorTable
        indicators={indicator ? [indicator] : []}
        selectedIndicatorIds={[]}
        onToggleIndicator={onToggleIndicator}
        onSelectForObservation={onSelectForObservation}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: `Add ${indicator?.name} to module` }));
    fireEvent.click(screen.getByRole("button", { name: "Record evidence" }));

    expect(onToggleIndicator).toHaveBeenCalledWith(indicator?.id);
    expect(onSelectForObservation).toHaveBeenCalledWith(indicator?.id);
  });
});
