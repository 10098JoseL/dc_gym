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

- This is the DC Gym Andahuaylas site: all user-facing copy is Spanish (`es-PE`), built with Next.js 16.5 App Router, React 19, and strict TypeScript.
- The only route is `src/app/page.tsx`, a single `"use client"` component containing every section and its data/constants. Metadata and `<html lang="es">` are in `src/app/layout.tsx`; all styling is in `src/app/globals.css` (hand-written classes and CSS variables).
- `src/components/site/*` and `src/components/store/Tienda.tsx` are unused legacy components: no route imports them and their CSS classes are not in `globals.css`. Edit `page.tsx`/`globals.css` for site changes, not those files. The structure section of `README.md` is stale on this point.
- Tailwind is installed and imported in `globals.css`, but the UI is styled with custom classes; follow the existing class/variable approach instead of adding utility classes.
- `src/app/layout.tsx` uses Next's generated `LayoutProps<"/">` type. Keep it rather than replacing it with hand-written layout props.
- Commands: `npm run dev`, `npm run lint`, `npx tsc --noEmit` (there is no typecheck script), and `npm run build` for a production check. Verify changes with `npm run lint` then `npx tsc --noEmit`; there is no test suite.
- Keep the gym's address, WhatsApp number, opening hours, and plan prices consistent wherever they appear. Confirm factual changes with the user instead of guessing. Plan prices currently live in the `plans` array in `page.tsx`.
- The contact form only shows a local confirmation and sends nothing; do not describe it as delivering messages. The legacy `Tienda` checkout is also non-functional unless its `WHATSAPP` constant is set.
- Reference images with root-relative paths. Backgrounds use `/images/dc-gym-0*.webp` and the logo is `/images/dc-gym-logo.jpg`.
- `node scripts/generate-gym-vector-art.mjs` regenerates only the five `public/images/dc-gym-0*.svg` illustrations; it does not produce the `.webp` files the site actually references.
- `next.config.ts` opts into `cacheComponents`, `partialPrefetching`, and a Turbopack CSS loader for `@tailwindcss/turbopack`; preserve these unless the task requires changing them.
