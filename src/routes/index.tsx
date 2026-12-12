import { createFileRoute } from "@tanstack/react-router";
import Home from "../portfolio/site/Home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dinesh Kumar — Cybersecurity Engineer & Consultant" },
      { name: "description", content: "Security assessments, penetration testing and security consulting." },
      { property: "og:title", content: "Dinesh Kumar — Cybersecurity Engineer & Consultant" },
      { property: "og:description", content: "Incident response, threat detection and AI-driven security automation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});
