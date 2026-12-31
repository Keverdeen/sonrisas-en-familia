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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Linting

The `lint` script runs Oxlint with the rules in `oxlint.config.ts`.
Run it after changing code and fix each finding in the code: do not disable a
rule, add an ignore or add a cast. Fix type errors first.

Common findings:

- Unhandled promise: `await` it, return it or give it a `.catch()`. Use `void`
  only when a failure needs no handling.
- `as` cast: check the value instead.
- `sort()` or `reverse()`: use `toSorted()` or `toReversed()`.
- Impure render: read the clock, random values and refs in an effect or a
  handler.
- Component defined inside a component: move it to module level.
- File over 600 lines: move a component, hook or helper into its own file.

## Landing-page architecture
- Keep reusable visual primitives in `src/components/dental-design.tsx` and clinic presentation in `src/components/dental-landing.tsx`; share one booking action to prevent inconsistent CTA behavior.
- Define the clinic palette, typography, and spacing as semantic CSS tokens in `src/styles.css`; keep clinic photos and logos as pre-compressed WebP files in `src/assets`, exported with their width variants from `src/assets/images.ts` and rendered with `srcSet`/`sizes`, because the owner requires optimized media stored in the repository.
- Appointment requests share the clinic's GoHighLevel embed helpers in `src/components/appointment-modal.tsx`: the popup and inline section use unique iframe IDs with the provider's exact attributes, frames stay in place once mounted, and one provider script handles both instances. Preload the closed popup after the initial render without recording a form view, to reduce first-click waiting; the inline form mounts near the viewport without the native lazy flag, which interferes with the provider's automatic resizing.

## Vercel deployment
- Build and upload Vercel output from a temporary copy, then remove any local `.vercel` directory, because generated deployment bundles are not app source and must not enter preview linting.

## Advertising measurement
- Load TikTok through the shared per-purpose consent gate; mount consent controls at the root so every page supports withdrawal, and never derive appointment conversions or customer matching from form fields. Server copies of events go through `src/lib/tiktok-events.server.ts`, which reuses the browser event's ID for deduplication, strips query strings and refuses privacy-signal requests; its access token is read from the host's environment, because the live site runs outside Lovable.
