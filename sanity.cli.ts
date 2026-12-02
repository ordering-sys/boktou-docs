// Config for the Sanity CLI (`npm run studio`, `npm run studio:deploy`).
// The CLI only exposes env vars starting with SANITY_STUDIO_ (from .env / .env.local).
import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET || "production",
  },
  // Hosted at https://<studioHost>.sanity.studio. Fill this in on first deploy (the CLI asks if empty).
  studioHost: process.env.SANITY_STUDIO_HOST,
  deployment: { autoUpdates: true },
});
