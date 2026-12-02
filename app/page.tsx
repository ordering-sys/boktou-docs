import { redirect } from "next/navigation";
import { getContent } from "@/lib/cms";

// Open the feature guide, or the first page if it was renamed in the CMS.
export default async function Home() {
  const { docs, order } = await getContent();
  const slug = docs.some((d) => d.slug === "feature-guide") ? "feature-guide" : order[0];
  if (slug) redirect(`/docs/${slug}`);

  // No published pages yet.
  return (
    <main style={{ maxWidth: 560, margin: "15vh auto", padding: 24, textAlign: "center" }}>
      <h1 style={{ fontSize: 24, marginBottom: 8 }}>No docs published yet</h1>
      <p style={{ color: "var(--text-secondary)" }}>Please check back soon.</p>
    </main>
  );
}
