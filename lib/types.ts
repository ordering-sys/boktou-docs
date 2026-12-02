import type { L } from "@/lib/i18n";

export type Role = "owner" | "cashier";

export type Block =
  | { type: "p"; text: L }
  | { type: "steps"; items: L[] }
  | { type: "list"; items: L[] }
  | { type: "note"; text: L }
  | { type: "code"; title: L; text: L }
  | { type: "perms" }
  | { type: "image"; src: string; width: number; height: number; lqip?: string; alt: L; caption?: L }
  | { type: "cards"; items: { title: L; body: L; slug: string; ownerOnly?: boolean }[] };

export type Section = { id: string; title: L; ownerOnly?: boolean; blocks: Block[] };

export type Doc = {
  slug: string;
  title: L;
  /** Short name for the sidebar; defaults to `title`. */
  navTitle?: L;
  description: L;
  ownerOnly?: boolean;
  sections: Section[];
};

export type Permission = { feature: L; cashier: "yes" | "no" | "approval" };

/** Sidebar data, passed from the server layout to the client Sidebar. */
export type NavGroup = {
  group: L;
  ownerOnly?: boolean;
  items: { slug: string; title: L; ownerOnly?: boolean }[];
};

export type Content = {
  docs: Doc[];
  nav: NavGroup[];
  /** Reading order, for Previous / Next. */
  order: string[];
  permissions: Permission[];
};
