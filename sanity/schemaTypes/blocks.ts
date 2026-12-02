import { defineType, defineField, defineArrayMember } from "sanity";

const enOf = (v: unknown) => (v as { en?: string } | undefined)?.en;

export const paragraphBlock = defineType({
  name: "paragraphBlock",
  title: "Paragraph",
  type: "object",
  fields: [defineField({ name: "text", type: "localeText", validation: (r) => r.required() })],
  preview: { select: { t: "text" }, prepare: ({ t }) => ({ title: enOf(t) ?? "Paragraph", subtitle: "Paragraph" }) },
});

export const stepsBlock = defineType({
  name: "stepsBlock",
  title: "Numbered steps",
  type: "object",
  fields: [defineField({ name: "items", type: "array", of: [defineArrayMember({ type: "localeString" })], validation: (r) => r.min(1) })],
  preview: { select: { i: "items" }, prepare: ({ i }) => ({ title: `${(i ?? []).length} steps`, subtitle: "Numbered steps" }) },
});

export const listBlock = defineType({
  name: "listBlock",
  title: "Bullet list",
  type: "object",
  fields: [defineField({ name: "items", type: "array", of: [defineArrayMember({ type: "localeString" })], validation: (r) => r.min(1) })],
  preview: { select: { i: "items" }, prepare: ({ i }) => ({ title: `${(i ?? []).length} items`, subtitle: "Bullet list" }) },
});

export const noteBlock = defineType({
  name: "noteBlock",
  title: "Note",
  type: "object",
  fields: [defineField({ name: "text", type: "localeText", validation: (r) => r.required() })],
  preview: { select: { t: "text" }, prepare: ({ t }) => ({ title: enOf(t) ?? "Note", subtitle: "Note" }) },
});

export const codeBlock = defineType({
  name: "codeBlock",
  title: "Code / shortcuts box",
  type: "object",
  fields: [
    defineField({ name: "title", type: "localeString" }),
    defineField({ name: "text", type: "localeText", validation: (r) => r.required() }),
  ],
  preview: { select: { t: "title" }, prepare: ({ t }) => ({ title: enOf(t) ?? "Code", subtitle: "Code box" }) },
});

export const cardsBlock = defineType({
  name: "cardsBlock",
  title: "Link cards",
  type: "object",
  fields: [
    defineField({
      name: "items",
      type: "array",
      of: [
        defineArrayMember({
          name: "card",
          type: "object",
          fields: [
            defineField({ name: "title", type: "localeString", validation: (r) => r.required() }),
            defineField({ name: "body", type: "localeString", validation: (r) => r.required() }),
            defineField({ name: "page", title: "Links to", type: "reference", to: [{ type: "docPage" }], validation: (r) => r.required() }),
            defineField({ name: "ownerOnly", title: "Owner only", type: "boolean", initialValue: false }),
          ],
          preview: { select: { t: "title.en", o: "ownerOnly" }, prepare: ({ t, o }) => ({ title: t, subtitle: o ? "Owner only" : undefined }) },
        }),
      ],
    }),
  ],
  preview: { select: { i: "items" }, prepare: ({ i }) => ({ title: `${(i ?? []).length} cards`, subtitle: "Link cards" }) },
});

export const imageBlock = defineType({
  name: "imageBlock",
  title: "Image / screenshot",
  type: "object",
  fields: [
    defineField({ name: "image", type: "image", options: { hotspot: true }, validation: (r) => r.required() }),
    defineField({
      name: "alt",
      title: "Alt text",
      type: "localeString",
      description: "Describe what the image shows, for screen readers and if it fails to load.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "caption", title: "Caption (optional)", type: "localeString" }),
  ],
  preview: {
    select: { media: "image", a: "alt.en", c: "caption.en" },
    prepare: ({ media, a, c }) => ({ title: c || a || "Image", subtitle: "Image", media }),
  },
});

export const permissionsBlock = defineType({
  name: "permissionsBlock",
  title: "Permissions table",
  type: "object",
  description: "Shows the rows from “Permissions”.",
  fields: [defineField({ name: "show", type: "boolean", initialValue: true, hidden: true })],
  preview: { prepare: () => ({ title: "Who can do what", subtitle: "Permissions table" }) },
});

export const blockTypes = ["paragraphBlock", "stepsBlock", "listBlock", "noteBlock", "imageBlock", "codeBlock", "cardsBlock", "permissionsBlock"];
