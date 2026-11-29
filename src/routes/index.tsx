import { createFileRoute } from "@tanstack/react-router";
import Home from "../portfolio/site/Home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dinesh Kumar — Cybersecurity Analyst & Consultant" },
      { name: "description", content: "Security assessments, penetration testing and security consulting." },
    ],
  }),
  component: Home,
});
