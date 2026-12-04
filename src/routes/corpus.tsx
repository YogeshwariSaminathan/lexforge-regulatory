import { createFileRoute } from "@tanstack/react-router";
import { CorpusPage } from "@/features/lexforge/corpus";
export const Route = createFileRoute("/corpus")({
  head: () => ({
    meta: [
      { title: "LexForge — Corpus Manager" },
      {
        name: "description",
        content:
          "Manage source provisions and verify every legal quotation against stored corpus text.",
      },
      { property: "og:title", content: "LexForge — Corpus Manager" },
      {
        property: "og:description",
        content:
          "Manage source provisions and verify every legal quotation against stored corpus text.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CorpusPage,
});
