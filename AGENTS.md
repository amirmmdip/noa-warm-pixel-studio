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

## Project rules (NOA landing page)
- Stack is TanStack Start (user asked for Next.js; not available on this platform). Keep one landing route at src/routes/index.tsx.
- All copy lives in src/i18n/fa.ts and en.ts (typed by src/i18n/types.ts); components never hardcode text. Persian is the default and the server-rendered language.
- Fonts go through the --font-primary CSS variable in src/styles.css; never set a font family in components, so the font can be swapped in one place.
- Contact URLs and the site domain live in src/config/site.ts; portfolio images in src/config/portfolio.ts (demo entries keep isDemo: true and show a demo badge).
- GSAP code lives in src/animations/ hooks, uses gsap.matchMedia with prefers-reduced-motion, and reverts on unmount. No smooth-scroll library.
- Use logical properties (ps/pe, start/end, inset-inline) so layouts mirror correctly between RTL and LTR.
- Growth estimator math is in src/lib/growth-estimate.ts with tests in src/test/; results are always labelled hypothetical.
