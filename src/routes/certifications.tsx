import { createFileRoute } from "@tanstack/react-router";
import Certifications from "../portfolio/site/Certs";

export const Route = createFileRoute("/certifications")({
  head: () => ({ meta: [
    { title: "Cybersecurity Certifications — Dinesh Kumar" },
    { name: "description", content: "Explore Dinesh Kumar's cybersecurity credentials and an animated network traffic map." },
    { property: "og:title", content: "Cybersecurity Certifications — Dinesh Kumar" },
    { property: "og:description", content: "Professional cybersecurity credentials, with a network security visualization." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Certifications,
});
