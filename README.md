# BokTou Docs (guide-doc)

The user guide for the BokTou admin dashboard. It is written for **Owner** and **Cashier** accounts, in **English and Khmer**, with dark and light themes.

Features:

- **Search** in the header (`Ctrl K`), in the current language; cashiers don't see owner-only results.
- **Language switch** (English / ខ្មែរ flags) and **theme switch** (dark / light), remembered per browser.
- **Owner / Cashier switch** in the sidebar that hides owner-only pages, sections and cards.
- Friendly **404 page** for unknown addresses.

Content is managed in **Sanity** (a CMS). Editors use the hosted Sanity Studio at `https://<SANITY_STUDIO_HOST>.sanity.studio`; the site reads the content and refreshes when it is published.

## Requirements

- Node.js 22+
- Access to the Sanity project (ask an existing member to invite you at sanity.io/manage → Members)

## Setup

1. Install packages:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill it in:

   | Variable | What it is | Where |
   |---|---|---|
   | `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project ID | Everywhere |
   | `NEXT_PUBLIC_SANITY_DATASET` | Dataset name (default `production`) | Everywhere |
   | `SANITY_REVALIDATE_SECRET` | Long random string, shared with the webhook | Live site |
   | `SANITY_STUDIO_PROJECT_ID` / `SANITY_STUDIO_DATASET` | Same project ID and dataset, for the Studio CLI | Developer machines |
| `SANITY_STUDIO_HOST` | Studio address name (`<name>.sanity.studio`) | Developer machines |
   | `SANITY_WRITE_TOKEN` | Editor token, only for the import script | Remove after use |

   Make a random secret with:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
3. Start the dev server and open http://localhost:3000:
   ```bash
   npm run dev
   ```

## Editing content

1. Open the Studio at `https://<SANITY_STUDIO_HOST>.sanity.studio` and sign in with your Sanity account (you must be invited at sanity.io/manage → Members).
2. Edit **Doc pages**, **Sidebar groups** or **Permissions**. Every text has an English and a ខ្មែរ (Khmer) field. Tick **Owner only** to hide a page, group, section or card from cashiers. Add screenshots with the **Image / screenshot** block.
3. Press **Publish**.

On the live site, published changes appear within seconds (via the webhook). Locally, refresh the page after a few seconds; if they still look stale, restart `npm run dev`.

### Deploying the Studio

The Studio is hosted by Sanity, separately from this site. Deploy it once, and again whenever `sanity/schemaTypes/` changes:

```bash
npx sanity login        # first time only
npm run studio:deploy   # uses SANITY_STUDIO_* from .env / .env.local
```

To try Studio changes before deploying: `npm run studio` (http://localhost:3333).

## Deploying

1. Set `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` and `SANITY_REVALIDATE_SECRET` on the host. Do **not** set `SANITY_WRITE_TOKEN`.
2. In sanity.io/manage → API:
   - **CORS origins:** add the live domain (and `http://localhost:3000` for local editing), with credentials allowed.
   - **Webhooks:** URL `https://<your-domain>/api/revalidate`, trigger on create / update / delete, filter `_type in ["docPage", "docGroup", "permission"]`, secret = `SANITY_REVALIDATE_SECRET`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server at http://localhost:3000 |
| `npm run build` | Production build (needs the Sanity env values) |
| `npm run start` | Run the production build |
| `npm run lint` | ESLint |
| `npm run studio` | Sanity Studio locally (http://localhost:3333) |
| `npm run studio:deploy` | Deploy the hosted Studio |
| `node --env-file=.env.local scripts/import-to-sanity.mjs` | One-time import of the original content. **Overwrites** Studio edits; already done, don't re-run. |

## Project structure

```
app/
  docs/[slug]/page.tsx    one doc page
  docs/layout.tsx         header + sidebar
  docs/not-found.tsx      404 for unknown doc pages
  not-found.tsx           404 for other URLs
  api/revalidate/         Sanity webhook
components/               Header, Search, Sidebar, RoleSwitch, DocBlocks, Flag, logo, …
lib/cms.ts                fetches + caches content from Sanity
lib/i18n.ts               English / Khmer UI strings
lib/search-index.ts       builds the search index from the content
sanity/schemaTypes/       content types used in the Studio
sanity.config.ts          Studio config (hosted on sanity.studio)
sanity.cli.ts             Sanity CLI config (deploy)
scripts/                  one-time import
```

## Good to know

- The Owner/Cashier switch only changes what is shown; it is not access control.
- Colours, logo and favicons are copied from `admin-dashboard` and `public-website`; change them there first.
