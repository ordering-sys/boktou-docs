// One-time import of the original docs (scripts/seed-content.json) into Sanity.
// Safe to re-run: documents use fixed IDs, so a second run overwrites rather than duplicates.
//
// Usage (from guide-doc/):
//   node --env-file=.env.local scripts/import-to-sanity.mjs
// Needs NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET and SANITY_WRITE_TOKEN (an Editor token).

import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_WRITE_TOKEN;
if (!projectId || !token) {
  console.error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_WRITE_TOKEN in .env.local first.");
  process.exit(1);
}

const client = createClient({ projectId, dataset, token, apiVersion: "2025-01-01", useCdn: false });
const seed = JSON.parse(readFileSync(new URL("./seed-content.json", import.meta.url), "utf8"));

const key = () => randomUUID().slice(0, 12);
const ls = (v) => ({ _type: "localeString", en: v.en, km: v.km });
const lt = (v) => ({ _type: "localeText", en: v.en, km: v.km });
const pageId = (slug) => `docPage-${slug}`;

function block(b) {
  const base = { _key: key() };
  switch (b.type) {
    case "p": return { ...base, _type: "paragraphBlock", text: lt(b.text) };
    case "note": return { ...base, _type: "noteBlock", text: lt(b.text) };
    case "steps": return { ...base, _type: "stepsBlock", items: b.items.map((i) => ({ _key: key(), ...ls(i) })) };
    case "list": return { ...base, _type: "listBlock", items: b.items.map((i) => ({ _key: key(), ...ls(i) })) };
    case "code": return { ...base, _type: "codeBlock", title: ls(b.title), text: lt(b.text) };
    case "perms": return { ...base, _type: "permissionsBlock" };
    case "cards":
      return {
        ...base,
        _type: "cardsBlock",
        items: b.items.map((c) => ({
          _key: key(),
          _type: "card",
          title: ls(c.title),
          body: ls(c.body),
          ownerOnly: !!c.ownerOnly,
          page: { _type: "reference", _ref: pageId(c.slug) },
        })),
      };
    default: throw new Error(`Unknown block type ${b.type}`);
  }
}

const tx = client.transaction();

seed.nav.forEach((g, gi) => {
  const groupId = `docGroup-${gi + 1}`;
  tx.createOrReplace({ _id: groupId, _type: "docGroup", title: ls(g.group), order: gi + 1, ownerOnly: !!g.ownerOnly });

  g.slugs.forEach((slug, pi) => {
    const d = seed.docs.find((x) => x.slug === slug);
    if (!d) throw new Error(`Missing doc ${slug}`);
    tx.createOrReplace({
      _id: pageId(slug),
      _type: "docPage",
      title: ls(d.title),
      slug: { _type: "slug", current: slug },
      ...(d.navTitle ? { navTitle: ls(d.navTitle) } : {}),
      description: ls(d.description),
      group: { _type: "reference", _ref: groupId },
      order: pi + 1,
      ownerOnly: !!d.ownerOnly,
      sections: d.sections.map((s) => ({
        _key: key(),
        _type: "section",
        title: ls(s.title),
        anchor: s.id,
        ownerOnly: !!s.ownerOnly,
        blocks: s.blocks.map(block),
      })),
    });
  });
});

seed.permissions.forEach((p, i) => {
  tx.createOrReplace({ _id: `permission-${i + 1}`, _type: "permission", feature: ls(p.feature), cashier: p.cashier, order: i + 1 });
});

const res = await tx.commit();
console.log(`Imported ${res.results.length} documents into ${projectId}/${dataset}.`);
