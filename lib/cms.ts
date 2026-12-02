import { cacheLife, cacheTag } from "next/cache";
import { createClient } from "next-sanity";
import { apiVersion, assertSanityEnv, dataset, projectId } from "@/sanity/env";
import type { L } from "@/lib/i18n";
import type { Block, Content, Doc, NavGroup, Permission } from "@/lib/types";

/** Cache tag for all docs content; the Sanity webhook revalidates it. */
export const DOCS_TAG = "docs";

const EMPTY: L = { en: "", km: "" };

const query = /* groq */ `{
  "groups": *[_type == "docGroup"] | order(order asc) { _id, title, ownerOnly },
  "pages": *[_type == "docPage" && defined(slug.current)] | order(order asc) {
    "slug": slug.current, title, navTitle, description, ownerOnly, "groupId": group._ref,
    sections[] {
      "id": anchor, title, ownerOnly,
      blocks[] {
        _type, text, title, alt, caption,
        items[] { en, km, title, body, ownerOnly, "slug": page->slug.current },
        "img": image.asset->{ url, "w": metadata.dimensions.width, "h": metadata.dimensions.height, "lqip": metadata.lqip }
      }
    }
  },
  "permissions": *[_type == "permission"] | order(order asc) { feature, cashier }
}`;

type RawItem = { en?: string; km?: string; title?: L; body?: L; ownerOnly?: boolean; slug?: string };
type RawBlock = {
  _type: string; text?: L; title?: L; items?: RawItem[]; alt?: L; caption?: L;
  img?: { url: string; w: number; h: number; lqip?: string } | null;
};
type Raw = {
  groups: { _id: string; title: L; ownerOnly?: boolean }[];
  pages: (Omit<Doc, "sections"> & {
    groupId?: string;
    sections?: { id: string; title: L; ownerOnly?: boolean; blocks?: RawBlock[] }[];
  })[];
  permissions: Permission[];
};

const lText = (v?: { en?: string; km?: string } | null): L => ({ en: v?.en ?? "", km: v?.km ?? "" });

function toBlock(b: RawBlock): Block | null {
  const items = b.items ?? [];
  switch (b._type) {
    case "paragraphBlock": return { type: "p", text: lText(b.text) };
    case "noteBlock": return { type: "note", text: lText(b.text) };
    case "stepsBlock": return { type: "steps", items: items.map(lText) };
    case "listBlock": return { type: "list", items: items.map(lText) };
    case "codeBlock": return { type: "code", title: b.title ? lText(b.title) : EMPTY, text: lText(b.text) };
    case "permissionsBlock": return { type: "perms" };
    case "imageBlock":
      if (!b.img?.url) return null; // image not uploaded yet
      return {
        type: "image",
        src: b.img.url,
        width: b.img.w,
        height: b.img.h,
        lqip: b.img.lqip,
        alt: lText(b.alt),
        caption: b.caption?.en || b.caption?.km ? lText(b.caption) : undefined,
      };
    case "cardsBlock":
      return {
        type: "cards",
        items: items
          .filter((c) => c.slug)
          .map((c) => ({ title: lText(c.title), body: lText(c.body), slug: c.slug!, ownerOnly: !!c.ownerOnly })),
      };
    default: return null;
  }
}

/** All docs content in one cached request. Refreshed by app/api/revalidate. */
export async function getContent(): Promise<Content> {
  "use cache";
  cacheTag(DOCS_TAG);
  // Live site: keep until the Sanity webhook revalidates. Dev: the webhook can't reach
  // localhost, so re-fetch after a few seconds and Studio edits show on refresh.
  if (process.env.NODE_ENV === "development") cacheLife("seconds");
  else cacheLife("max");

  assertSanityEnv();
  const client = createClient({ projectId, dataset, apiVersion, useCdn: true, perspective: "published" });
  const raw = await client.fetch<Raw>(query);

  // Don't keep an empty result for long (e.g. fetched before the first import),
  // or the site stays blank until the cache expires.
  if (raw.pages.length === 0) cacheLife("seconds");

  const docs: Doc[] = raw.pages.map((p) => ({
    slug: p.slug,
    title: lText(p.title),
    navTitle: p.navTitle ? lText(p.navTitle) : undefined,
    description: lText(p.description),
    ownerOnly: !!p.ownerOnly,
    sections: (p.sections ?? []).map((s) => ({
      id: s.id,
      title: lText(s.title),
      ownerOnly: !!s.ownerOnly,
      blocks: (s.blocks ?? []).map(toBlock).filter((b): b is Block => b !== null),
    })),
  }));

  const nav: NavGroup[] = raw.groups.map((g) => ({
    group: lText(g.title),
    ownerOnly: !!g.ownerOnly,
    items: raw.pages
      .filter((p) => p.groupId === g._id)
      .map((p) => ({ slug: p.slug, title: lText(p.navTitle ?? p.title), ownerOnly: !!p.ownerOnly })),
  }));

  return {
    docs,
    nav,
    order: nav.flatMap((g) => g.items.map((i) => i.slug)),
    permissions: raw.permissions.map((p) => ({ feature: lText(p.feature), cashier: p.cashier })),
  };
}
