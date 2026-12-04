import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/features/lexforge/dashboard";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LexForge — Compliance Dashboard" },
      {
        name: "description",
        content:
          "Your cross-jurisdictional regulatory landscape: conflict risk, exact citations, and professional review.",
      },
      { property: "og:title", content: "LexForge — Compliance Dashboard" },
      {
        property: "og:description",
        content:
          "Your cross-jurisdictional regulatory landscape: conflict risk, exact citations, and professional review.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});
