import { createFileRoute } from "@tanstack/react-router";

import { RhffMeasurementStudio } from "@/components/rhff-measurement-studio";

export const Route = createFileRoute("/measurement")({
  head: () => ({
    meta: [
      { title: "Measurement Studio — Regenerative Home Platform" },
      {
        name: "description",
        content:
          "Explore RHFF domain evidence, data quality and approved aggregate research outputs without reducing household flourishing to a score.",
      },
    ],
  }),
  component: MeasurementPage,
});

function MeasurementPage() {
  return <RhffMeasurementStudio />;
}
