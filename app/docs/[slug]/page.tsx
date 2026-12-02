import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/cms";
import { ui } from "@/lib/i18n";
import DocBlock, { InfoIcon } from "@/components/DocBlocks";
import T from "@/components/T";
import Toc from "@/components/Toc";

export async function generateStaticParams() {
  const { docs } = await getContent();
  return docs.map((d) => ({ slug: d.slug }));
}

// Tab title and search snippet use English; the page body follows the language switch.
export async function generateMetadata({ params }: PageProps<"/docs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const doc = (await getContent()).docs.find((d) => d.slug === slug);
  return doc ? { title: doc.title.en, description: doc.description.en } : {};
}

type Params = PageProps<"/docs/[slug]">["params"];

// Reading `params` sits inside <Suspense> so navigations stay instant.
export default function DocPage({ params }: PageProps<"/docs/[slug]">) {
  return (
    <Suspense fallback={<main className="content" aria-busy="true" />}>
      <DocContent params={params} />
    </Suspense>
  );
}

function OwnerBadge() {
  return <span className="badge"><T v={ui.ownerOnly} /></span>;
}

async function DocContent({ params }: { params: Params }) {
  const { slug } = await params;
  const { docs, nav, order, permissions } = await getContent();
  const getDoc = (s: string) => docs.find((d) => d.slug === s);
  const doc = getDoc(slug);
  if (!doc) notFound();

  const group = nav.find((g) => g.items.some((i) => i.slug === slug));
  const i = order.indexOf(slug);
  const prev = i > 0 ? getDoc(order[i - 1]) : undefined;
  const next = i < order.length - 1 ? getDoc(order[i + 1]) : undefined;

  return (
    <>
      <main className="content">
        {doc.ownerOnly && (
          <div className="locked" role="note"><T v={ui.lockedPage} /></div>
        )}
        <article className={`article${doc.ownerOnly ? " owner-only" : ""}`}>
          <div className="crumbs">
            <T v={ui.docs} /><span className="sep">/</span>{group && <T v={group.group} />}<span className="sep">/</span><span className="here"><T v={doc.title} /></span>
          </div>
          <h1 className="title"><T v={doc.title} /></h1>
          <p className="lead"><T v={doc.description} /></p>
          {slug === "feature-guide" && (
            <div className="note">
              <InfoIcon />
              <div>
                <T v={ui.audienceNote1} /><strong><T v={ui.owner} /></strong><T v={ui.audienceAnd} /><strong><T v={ui.cashier} /></strong>
                <T v={ui.audienceNote2} /><OwnerBadge /><T v={ui.audienceNote3} />
              </div>
            </div>
          )}
          {doc.sections.map((s) => (
            <section key={s.id} className={s.ownerOnly ? "owner-only" : undefined}>
              <h2 id={s.id}>
                <T v={s.title} />
                {s.ownerOnly && <OwnerBadge />}
              </h2>
              {s.blocks.map((b, n) => <DocBlock key={`${s.id}-${n}`} block={b} permissions={permissions} />)}
            </section>
          ))}
          <nav className="pager" aria-label="Pages">
            {prev && (
              <Link href={`/docs/${prev.slug}`} className={prev.ownerOnly ? "owner-only" : undefined}>
                <small><T v={ui.previous} /></small><strong><T v={prev.title} /></strong>
              </Link>
            )}
            {next && (
              <Link href={`/docs/${next.slug}`} className={`next${next.ownerOnly ? " owner-only" : ""}`}>
                <small><T v={ui.next} /></small><strong><T v={next.title} /></strong>
              </Link>
            )}
          </nav>
        </article>
      </main>
      <Toc items={doc.sections.map((s) => ({ id: s.id, title: s.title, ownerOnly: s.ownerOnly }))} />
    </>
  );
}
