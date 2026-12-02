import { Suspense, type ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { getContent } from "@/lib/cms";
import { buildSearchIndex } from "@/lib/search-index";

// Docs chrome (header + sidebar) for all /docs pages; the 404 page outside /docs has none.
// The content fetch sits inside <Suspense>: with a short cacheLife (dev, or an empty
// Sanity result) it counts as dynamic data and must not block prerendering.
export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <Suspense fallback={<div className="shell" aria-busy="true" />}>
      <DocsChrome>{children}</DocsChrome>
    </Suspense>
  );
}

async function DocsChrome({ children }: { children: ReactNode }) {
  const content = await getContent();
  return (
    <>
      <Header searchIndex={buildSearchIndex(content)} />
      <div className="shell">
        <Sidebar nav={content.nav} />
        {children}
      </div>
      <Footer />
    </>
  );
}
