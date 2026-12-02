@AGENTS.md

# guide-doc

Documentation site for BokTou's admin dashboard. Readers are **Owner** and **Cashier** accounts only.

## Commands

- `npm run dev` — local dev server
- `npm run build` — production build (also runs the type check)
- `npm run lint` — ESLint
- `npm run studio` — run the Sanity Studio locally (http://localhost:3333)
- `npm run studio:deploy` — deploy the hosted Studio to `https://<SANITY_STUDIO_HOST>.sanity.studio` (needs a Sanity login; re-run after changing `sanity/schemaTypes/`)

## Stack

Next.js 16 (App Router, `cacheComponents` on), React 19, Tailwind 4 via `@tailwindcss/turbopack`. Styling is plain CSS classes in `app/globals.css`, with search in `app/search.css`, the language switch in `app/header.css`, the sidebar in `app/sidebar.css`, the main article in `app/content.css`, "On this page" in `app/toc.css` (component `components/Toc.tsx` highlights the section being read) and language rules in `app/i18n.css` (separate files because the dev server sometimes missed rules appended to globals.css); Tailwind is imported but not used yet. Content comes from **Sanity** (CMS).

Env: copy `.env.example` to `.env.local` (a plain `.env` also works; both are git-ignored). Builds and dev need `NEXT_PUBLIC_SANITY_PROJECT_ID`; the Sanity CLI needs `SANITY_STUDIO_PROJECT_ID` (it only exposes the `SANITY_STUDIO_` prefix), read via `sanity/env.ts`. Never read or print the values in `.env` / `.env.local`. Env values are read when the dev server starts: restart it after changing them.

## Content (Sanity)

- Editors use the **hosted** Sanity Studio at `https://<SANITY_STUDIO_HOST>.sanity.studio` (config: `sanity.config.ts`, `sanity.cli.ts`). It is not part of this Next.js app: there is no `/studio` route. Only Sanity project members can sign in; manage them at sanity.io/manage → Members.
- Schemas: `sanity/schemaTypes/` — `docPage` (sections of blocks), `docGroup` (sidebar groups), `permission` (role table). Text fields are `localeString` / `localeText` with `en` + `km`.
- `lib/cms.ts` — `getContent()` fetches everything in one GROQ query, maps it to the types in `lib/types.ts`, and is cached with `'use cache'` + `cacheTag("docs")`; `cacheLife("max")` in production, `"seconds"` in development (the webhook can't reach localhost). An empty result is cached for seconds only, so a first import shows up quickly.
- Locally, published Studio edits show after a page refresh (a few seconds). If content still looks stale, restart `npm run dev`.
- `app/api/revalidate/route.ts` — Sanity webhook (signed with `SANITY_REVALIDATE_SECRET`) calls `revalidateTag("docs", { expire: 0 })`.
- `scripts/import-to-sanity.mjs` + `scripts/seed-content.json` — one-time import of the original content (already run). Re-running **overwrites** edits made in the Studio (fixed IDs), so don't re-run once people edit there. Needs `SANITY_WRITE_TOKEN`, which should be removed from env afterwards.
- Adding a block type: schema in `sanity/schemaTypes/blocks.ts` (+ `blockTypes`), mapping in `toBlock()` in `lib/cms.ts`, `Block` in `lib/types.ts`, rendering in `components/DocBlocks.tsx`, and searchable text in `blockText()` in `lib/search-index.ts`.

## Layout

- `app/docs/layout.tsx` — header + sidebar for docs pages.
- `app/docs/[slug]/page.tsx` — renders one doc: breadcrumbs, sections, Previous/Next, "On this page".
- `components/DocBlocks.tsx` — renders the content block types (`p`, `steps`, `list`, `note`, `image`, `code`, `cards`, `perms`; images via `components/DocImage.tsx` with a click-to-enlarge dialog. `next.config.ts` only allows this project's images on `cdn.sanity.io`). See “Adding a block type” above.
- `components/Header.tsx` — logo, search, language switch (flag buttons, `components/Flag.tsx`: inline SVG because emoji flags don't render on Windows), theme switch (client). Theme and language changes animate with the View Transitions API (circle reveal / fade); skipped when unsupported or with reduced motion.
- `components/Search.tsx` — header search (client): `Ctrl K` focuses it, arrow keys + Enter pick a result, Esc closes. Matches the current language, hides owner-only hits for cashiers. The index is built on the server by `lib/search-index.ts` (one entry per page and per section, text lower-cased per language) and passed down from `app/docs/layout.tsx`. A new block type needs its text added to `blockText()` there to be searchable.
- `components/RoleSwitch.tsx` — Owner/Cashier switch with icons at the top of the sidebar (client). Labels are `white-space: nowrap` so the Khmer “អ្នកគិតលុយ” stays on one line.
- `components/Footer.tsx` — footer under docs pages: tagline, social contact icons (`SOCIALS` array: Facebook, Telegram, TikTok), Back to top (client `components/BackToTop.tsx`, smooth scroll), copyright (year hard-coded).
- `components/Sidebar.tsx` — nav with active link (client).
- `app/page.tsx` — redirects `/` to `/docs/feature-guide` (or the first page if that slug is gone). With no published pages it shows a message.
- `app/not-found.tsx` — 404 for unknown URLs, standalone with the logo. `app/docs/not-found.tsx` — 404 for unknown doc slugs, inside the docs header + sidebar. Both render `components/NotFound.tsx` (its "Go back" button is the client `components/BackButton.tsx`).

## Conventions

- **Colours come from the admin dashboard.** Tokens in `app/globals.css` copy `admin-dashboard/app/globals.css` (`.admin-workspace` dark and light). Keep them in sync; don't introduce new hues. Dark is the default theme; light is `:root[data-theme="light"]`.
- **Logo:** `components/BokTouLogo.tsx` and the `.bt-logo*` CSS are copies from `public-website` (`components/marketing/BokTouLogo.tsx`, `app/marketing.css`). Change them there first, then copy here. Same for the favicons `app/favicon.ico`, `app/icon.svg`, `app/apple-icon.png` (copied from `public-website/app/`).
- **Languages (en/km):** every user-facing string is `{ en, km }` (`L` in `lib/i18n.ts`). UI strings go in `ui` there; content is edited in Sanity. Render with `<T v={…} />`, which outputs both; `app/i18n.css` shows the one in `<html data-lang>`. Client components that need a plain string (placeholder, aria-label) use `useHtmlData("lang")`. Check Khmer wraps cleanly.
- **Fonts:** Poppins + Noto Sans Khmer (Khmer text must render), JetBrains Mono for code.
- **Owner-only content:** the “Owner only” checkbox in Sanity on a page, sidebar group, section or card. It gets the `owner-only` class, hidden by CSS when `<html data-role="cashier">`.
- Theme, role and language are stored in `localStorage` (`docs-theme`, `docs-role`, `docs-lang`) and applied by the boot script in `app/layout.tsx` before paint. Read/write them with `useHtmlData` / `setHtmlData` (`lib/use-html-data.ts`).
- Page params are a Promise: `PageProps<"/docs/[slug]">` and `await params`.

## Known gaps

- The role switch is **visual only**, not access control. Real restriction needs the admin-dashboard's auth (or serving the docs inside the dashboard).
- Browser tab titles are English only (metadata is built at build time).
- `npm install` reported known vulnerabilities in Sanity's dependencies; not yet reviewed (`npm audit`).
- Imported page text is placeholder written without checking the dashboard. Verify menu names, the refund rule and keyboard shortcuts against the real dashboard before publishing.
