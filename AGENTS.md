<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project notes

- DC Gym Andahuaylas marketing site: Spanish (`es-PE`) copy, Next.js 16.5 App Router, React 19, strict TypeScript. No CI workflows and no automated test suite.
- Single route: `src/app/page.tsx` is a `"use client"` page containing all sections/data/constants. Metadata and `<html lang="es">` live in `src/app/layout.tsx`; styling is hand-written in `src/app/globals.css` (CSS variables/custom classes).
- `src/components/site/*` and `src/components/store/Tienda.tsx` are unused legacy code (no route imports; their classes are not in `globals.css`). Edit `page.tsx`/`globals.css` for site changes. `README.md` structure section is stale on this point.
- Tailwind is installed/imported in `globals.css`, but the UI uses custom classes; follow existing class/variable patterns instead of utility classes.
- Keep `src/app/layout.tsx` using Next's generated `LayoutProps<"/">` type.
- Commands: `npm run dev`, `npm run lint` (`eslint`), `npx tsc --noEmit` (no `typecheck` script), `npm run build`. Verify changes with `npm run lint` then `npx tsc --noEmit`.
- Keep gym facts consistent wherever they appear (address, WhatsApp number/link, opening hours, plan names/prices). Confirm factual changes with the user. Plan prices currently live in the `plans` array in `src/app/page.tsx`.
- Contact form is local-only (`submitContact` prevents default, sets local state, resets form); do not describe it as sending messages. Legacy `Tienda` checkout is also non-functional unless its `WHATSAPP` constant is set.
- Use root-relative image paths. Site backgrounds reference `/images/dc-gym-0*.webp`; logo is `/images/dc-gym-logo.jpg`.
- `node scripts/generate-gym-vector-art.mjs` regenerates only `public/images/dc-gym-0*.svg` illustrations; it does not produce the `.webp` files referenced by the site.
- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, and a Turbopack CSS loader for `@tailwindcss/turbopack`; preserve unless the task requires changing them.
