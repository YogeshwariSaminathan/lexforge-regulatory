import { createFileRoute } from "@tanstack/react-router";
import { AnalysisPage } from "@/features/lexforge/analysis";
export const Route = createFileRoute("/analysis")({
  head: () => ({
    meta: [
      { title: "LexForge — New Analysis" },
      {
        name: "description",
        content:
          "Analyze a feature through five simulated regulatory agents with exact source verification.",
      },
      { property: "og:title", content: "LexForge — New Analysis" },
      {
        property: "og:description",
        content:
          "Analyze a feature through five simulated regulatory agents with exact source verification.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AnalysisPage,
});
