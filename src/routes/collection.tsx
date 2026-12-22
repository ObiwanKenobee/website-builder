import { createFileRoute } from "@tanstack/react-router";

import { RhffDataCollection } from "@/components/rhff-data-collection";

export const Route = createFileRoute("/collection")({
  head: () => ({
    meta: [
      { title: "Data Entry & Validation — Regenerative Home Platform" },
      {
        name: "description",
        content:
          "A dictionary-driven RHFF data-entry prototype with validation and local CSV export for the scoring-free analysis pipeline.",
      },
    ],
  }),
  component: CollectionPage,
});

function CollectionPage() {
  return <RhffDataCollection />;
}
