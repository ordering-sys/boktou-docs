// Sanity Studio config. The Studio is hosted by Sanity (npm run studio:deploy),
// not by this Next.js app. Only members of the Sanity project can sign in.
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemaTypes";
import { apiVersion, dataset, projectId } from "./sanity/env";

export default defineConfig({
  name: "boktou-docs",
  title: "BokTou Docs",
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.documentTypeListItem("docPage").title("Doc pages"),
            S.documentTypeListItem("docGroup").title("Sidebar groups"),
            S.documentTypeListItem("permission").title("Permissions"),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
