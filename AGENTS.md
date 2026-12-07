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

- This repository is the DC Gym Andahuaylas website, written in Spanish with Next.js App Router, React, and TypeScript.
- The main page and its sections currently live together in `src/app/page.tsx`. The root layout and metadata are in `src/app/layout.tsx`; global styles are in `src/app/globals.css`.
- Keep the page's gym details, prices, contact number, address, and opening hours consistent wherever they appear. Confirm any factual changes to these business details with the user rather than guessing.
- The contact form currently only shows a local confirmation message; it does not send or store submissions. Do not imply that it delivers messages unless a real destination is implemented.
- Static images are under `public/images/`. Use root-relative URLs such as `/images/hero.jpg` when referencing them.
- Use the `@/*` TypeScript alias for imports from `src/`. Keep TypeScript strict and follow the existing ESLint configuration.
- Available scripts: `npm run dev`, `npm run build`, `npm run start`, and `npm run lint`.
- Before changing Next.js APIs or conventions, follow the installed Next.js documentation instructions in the generated block above. The installed version is pinned in `package.json`.
