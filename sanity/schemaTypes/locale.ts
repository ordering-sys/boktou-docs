import { defineType, defineField } from "sanity";

/** English + Khmer text, the same `{ en, km }` shape the site renders. */
export const localeString = defineType({
  name: "localeString",
  title: "Text (EN / KM)",
  type: "object",
  fields: [
    defineField({ name: "en", title: "English", type: "string", validation: (r) => r.required() }),
    defineField({ name: "km", title: "ខ្មែរ (Khmer)", type: "string", validation: (r) => r.required() }),
  ],
});

export const localeText = defineType({
  name: "localeText",
  title: "Paragraph (EN / KM)",
  type: "object",
  fields: [
    defineField({ name: "en", title: "English", type: "text", rows: 3, validation: (r) => r.required() }),
    defineField({ name: "km", title: "ខ្មែរ (Khmer)", type: "text", rows: 3, validation: (r) => r.required() }),
  ],
});
