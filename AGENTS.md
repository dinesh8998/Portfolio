<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Portfolio code imported from GitHub dinesh8998/Portfolio lives in src/portfolio (files marked @ts-nocheck, plain CSS); routes in src/routes just mount its pages. Why: keep the original site 1:1.
- Public pages (/ and /certifications) use the professional dark design in src/portfolio/site (site.css, mobile-first, no Tailwind); /admin keeps the original components plus glossy.css, loaded only in its route head. Why: the user wanted a unique design, not a template reskin.
- Contact form submissions are inserted server-side (src/lib/contact.functions.ts, admin client) into public.contact_submissions; no anon policies. Why: visitors must never read submissions.
- Packet Defender keeps its deterministic rules separate from its React view and stores only a local best score. Why: gameplay is testable and requires no visitor account or backend writes.
- The certificates page uses declarative SVG network traffic with separate desktop/mobile layouts and browser-native pause controls. Why: animation stays lightweight, respects reduced motion, and does not imply real monitoring.
- Homepage profile facts use elapsed-time animation frames with reserved text space; reduced motion reveals all facts immediately, including before hydration, and stops active typing without replay. Why: typing must stay steady without layout shifts or hiding facts from assistive technology.
- Enquiry inbox lives in the Admin Enquiries tab; its server functions (src/lib/enquiries.functions.ts) require a signed-in caller and check has_role admin through the caller's client, and AI drafts (src/lib/enquiries.server.ts, AI Gateway SDK) are only saved as editable text, never sent. Why: enquiries are private and the owner must review every reply.
- Admin signs in with the generated backend client and is gated on the admin role in public.user_roles; the owner role is granted by a database trigger on the owner's verified email. Why: no hardcoded credentials or client-side admin checks.
