import { createFileRoute } from "@tanstack/react-router";
import Certifications from "../portfolio/site/Certs";

export const Route = createFileRoute("/certifications")({
  head: () => ({ meta: [{ title: "Certificates — Dinesh Kumar" }] }),
  component: Certifications,
});
