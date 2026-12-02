// Public values: the project ID and dataset are not secrets.
// NEXT_PUBLIC_* is read by the docs site; SANITY_STUDIO_* by the hosted Studio (Sanity CLI only exposes that prefix).
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || process.env.SANITY_STUDIO_PROJECT_ID || "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || process.env.SANITY_STUDIO_DATASET || "production";
export const apiVersion = "2025-01-01";

export function assertSanityEnv() {
  if (!projectId) {
    throw new Error("NEXT_PUBLIC_SANITY_PROJECT_ID is not set. Copy .env.example to .env.local and fill it in.");
  }
}
