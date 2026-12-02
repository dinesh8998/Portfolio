import { createFileRoute } from "@tanstack/react-router";
import Admin from "../portfolio/pages/Admin";
import Layout from "../portfolio/components/Layout";
import portfolioCss from "../portfolio/index.css?url";
import appCss from "../portfolio/App.css?url";
import glossyCss from "../portfolio/glossy.css?url";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Dinesh Kumar" }, { name: "robots", content: "noindex" },
      { name: "description", content: "Portfolio administration for Dinesh Kumar." },
      { property: "og:title", content: "Admin — Dinesh Kumar" },
      { property: "og:description", content: "Dinesh Kumar portfolio administration." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "stylesheet", href: portfolioCss },
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: glossyCss },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  return (
    <Layout>
      <Admin />
    </Layout>
  );
}
