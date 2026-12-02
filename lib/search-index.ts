import type { L } from "@/lib/i18n";
import type { Block, Content } from "@/lib/types";

/** One searchable hit: a whole page or one section of it. */
export type SearchEntry = {
  slug: string;
  /** Section id for `#anchor`; absent for the page itself. */
  anchor?: string;
  page: L;
  title: L;
  /** Lower-cased text to match against, per language. */
  text: L;
  ownerOnly?: boolean;
};

function blockText(b: Block): L[] {
  switch (b.type) {
    case "p":
    case "note":
      return [b.text];
    case "steps":
    case "list":
      return b.items;
    case "code":
      return [b.title, b.text];
    case "cards":
      return b.items.flatMap((c) => [c.title, c.body]);
    case "image":
      return b.caption ? [b.alt, b.caption] : [b.alt];
    default:
      return [];
  }
}

const join = (parts: L[]): L => ({
  en: parts.map((p) => p.en).join(" ").toLowerCase(),
  km: parts.map((p) => p.km).join(" ").toLowerCase(),
});

export function buildSearchIndex({ docs }: Content): SearchEntry[] {
  return docs.flatMap((d) => [
    { slug: d.slug, page: d.title, title: d.title, text: join([d.title, d.description]), ownerOnly: d.ownerOnly },
    ...d.sections.map((s) => ({
      slug: d.slug,
      anchor: s.id,
      page: d.title,
      title: s.title,
      text: join([s.title, ...s.blocks.flatMap(blockText)]),
      ownerOnly: d.ownerOnly || s.ownerOnly,
    })),
  ]);
}
