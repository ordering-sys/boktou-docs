import { defineType, defineField, defineArrayMember } from "sanity";
import { blockTypes } from "./blocks";

export const docGroup = defineType({
  name: "docGroup",
  title: "Sidebar group",
  type: "document",
  fields: [
    defineField({ name: "title", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "order", type: "number", description: "Lower comes first.", validation: (r) => r.required() }),
    defineField({ name: "ownerOnly", title: "Owner only", type: "boolean", initialValue: false }),
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { t: "title.en", o: "order" }, prepare: ({ t, o }) => ({ title: t, subtitle: `#${o}` }) },
});

const section = defineArrayMember({
  name: "section",
  title: "Section",
  type: "object",
  fields: [
    defineField({ name: "title", type: "localeString", validation: (r) => r.required() }),
    defineField({
      name: "anchor",
      title: "Anchor",
      type: "string",
      description: "Link id used by “On this page”, e.g. quick-start. Lowercase letters, numbers and dashes.",
      validation: (r) => r.required().regex(/^[a-z0-9-]+$/),
    }),
    defineField({ name: "ownerOnly", title: "Owner only", type: "boolean", initialValue: false }),
    defineField({ name: "blocks", title: "Content", type: "array", of: blockTypes.map((t) => defineArrayMember({ type: t })) }),
  ],
  preview: { select: { t: "title.en", o: "ownerOnly" }, prepare: ({ t, o }) => ({ title: t, subtitle: o ? "Owner only" : undefined }) },
});

export const docPage = defineType({
  name: "docPage",
  title: "Doc page",
  type: "document",
  fields: [
    defineField({ name: "title", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title.en" }, validation: (r) => r.required() }),
    defineField({ name: "navTitle", title: "Sidebar title", type: "localeString", description: "Optional shorter name for the sidebar." }),
    defineField({ name: "description", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "group", title: "Sidebar group", type: "reference", to: [{ type: "docGroup" }], validation: (r) => r.required() }),
    defineField({ name: "order", type: "number", description: "Position inside its group. Lower comes first.", validation: (r) => r.required() }),
    defineField({ name: "ownerOnly", title: "Owner only", type: "boolean", initialValue: false }),
    defineField({ name: "sections", type: "array", of: [section] }),
  ],
  preview: {
    select: { t: "title.en", g: "group.title.en", o: "ownerOnly" },
    prepare: ({ t, g, o }) => ({ title: t, subtitle: [g, o ? "Owner only" : null].filter(Boolean).join(" · ") }),
  },
});

export const permission = defineType({
  name: "permission",
  title: "Permission",
  type: "document",
  fields: [
    defineField({ name: "feature", type: "localeString", validation: (r) => r.required() }),
    defineField({
      name: "cashier",
      title: "Cashier can",
      type: "string",
      options: { list: [{ title: "Yes", value: "yes" }, { title: "No", value: "no" }, { title: "Needs owner approval", value: "approval" }], layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "order", type: "number", validation: (r) => r.required() }),
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { t: "feature.en", c: "cashier" }, prepare: ({ t, c }) => ({ title: t, subtitle: `Cashier: ${c}` }) },
});
