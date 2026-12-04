import { createFileRoute } from "@tanstack/react-router";
import { ArchitecturePage } from "@/features/lexforge/architecture";
export const Route = createFileRoute("/architecture")({
  head: () => ({
    meta: [
      { title: "LexForge — Compliance Architecture" },
      {
        name: "description",
        content:
          "Review regional storage, access policies, audit controls, and legal safety safeguards.",
      },
      { property: "og:title", content: "LexForge — Compliance Architecture" },
      {
        property: "og:description",
        content:
          "Review regional storage, access policies, audit controls, and legal safety safeguards.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArchitecturePage,
});
