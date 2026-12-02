import NotFound from "@/components/NotFound";

// Unknown doc slug (e.g. /docs/old-page): shown inside the docs header and sidebar.
export default function DocsNotFound() {
  return (
    <main className="content">
      <NotFound />
    </main>
  );
}
