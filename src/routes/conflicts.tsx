import { createFileRoute } from "@tanstack/react-router";
import { ConflictsPage } from "@/features/lexforge/conflicts";
export const Route = createFileRoute("/conflicts")({
  head: () => ({
    meta: [
      { title: "LexForge — Conflict Matrix" },
      {
        name: "description",
        content:
          "Inspect cross-jurisdictional conflicts, exact legal text, severity, and proposed compliance controls.",
      },
      { property: "og:title", content: "LexForge — Conflict Matrix" },
      {
        property: "og:description",
        content:
          "Inspect cross-jurisdictional conflicts, exact legal text, severity, and proposed compliance controls.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ConflictsPage,
});
