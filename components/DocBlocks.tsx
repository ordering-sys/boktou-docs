import Link from "next/link";
import type { Block, Permission } from "@/lib/types";
import { ui } from "@/lib/i18n";
import T from "@/components/T";
import DocImage from "@/components/DocImage";

export function InfoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16h.01" /></svg>
  );
}

export default function DocBlock({ block, permissions }: { block: Block; permissions: Permission[] }) {
  switch (block.type) {
    case "p":
      return <p><T v={block.text} /></p>;
    case "steps":
      return <ol>{block.items.map((s) => <li key={s.en}><T v={s} /></li>)}</ol>;
    case "list":
      return <ul>{block.items.map((s) => <li key={s.en}><T v={s} /></li>)}</ul>;
    case "note":
      return <div className="note"><InfoIcon /><div><T v={block.text} /></div></div>;
    case "image":
      return <DocImage src={block.src} width={block.width} height={block.height} lqip={block.lqip} alt={block.alt} caption={block.caption} />;
    case "code":
      return (
        <div className="code">
          {block.title.en && <div className="code-title"><T v={block.title} /></div>}
          <pre><T v={block.text} /></pre>
        </div>
      );
    case "cards":
      return (
        <div className="cards">
          {block.items.map((c) => (
            <Link key={c.slug} href={`/docs/${c.slug}`} className={`card${c.ownerOnly ? " owner-only" : ""}`}>
              <div className="card-title"><T v={c.title} /></div>
              <div className="card-body"><T v={c.body} /></div>
            </Link>
          ))}
        </div>
      );
    case "perms":
      return (
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th><T v={ui.feature} /></th><th><T v={ui.owner} /></th><th><T v={ui.cashier} /></th></tr></thead>
            <tbody>
              {permissions.map((p) => (
                <tr key={p.feature.en}>
                  <td><T v={p.feature} /></td>
                  <td className="yes"><T v={ui.yes} /></td>
                  <td className={p.cashier}><T v={ui[p.cashier]} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}
