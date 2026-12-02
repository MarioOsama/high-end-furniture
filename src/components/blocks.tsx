import Link from "next/link";
import type { ReactNode } from "react";
import { dict, href, type Locale } from "@/lib/i18n";

/* Small server-rendered building blocks reused across pages. */

export function Crumbs({ locale, trail, style }: { locale: Locale; trail: { label: string; path?: string }[]; style?: React.CSSProperties }) {
  const t = dict(locale);
  const items = [{ label: t.nav.home, path: "/" }, ...trail];
  return (
    <nav className="crumbs" aria-label={t.crumbs} style={style}>
      {items.map((c, i) => {
        const last = i === items.length - 1;
        return (
          <span key={i} style={{ display: "contents" }}>
            {c.path && !last ? <Link href={href(locale, c.path)}>{c.label}</Link> : <span style={last && style?.color ? { color: "#16203A" } : undefined} aria-current={last ? "page" : undefined}>{c.label}</span>}
            {!last && <span aria-hidden="true">/</span>}
          </span>
        );
      })}
    </nav>
  );
}

/* Inner page navy hero ("phero"). */
export function PageHero({ locale, crumb, title, lead }: { locale: Locale; crumb: string; title: string; lead: string }) {
  return (
    <section className="phero">
      <div className="wrap" style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
        <Crumbs locale={locale} trail={[{ label: crumb }]} />
        <h1 className="h1 rise" style={{ fontSize: "clamp(34px, 4.4vw, 56px)" }}>{title}</h1>
        <p className="lead rise d1">{lead}</p>
      </div>
    </section>
  );
}

/* Navy rounded call-to-action band with copy on one side and buttons on the other. */
export function CtaBand({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <section className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="cta-band on-dark">
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <h2 className="h2">{title}</h2>
            <p className="lead">{lead}</p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "flex-end" }}>{children}</div>
        </div>
      </div>
    </section>
  );
}

export function SecHead({ eyebrow, title, lead, action }: { eyebrow: string; title: ReactNode; lead?: string; action?: ReactNode }) {
  return (
    <div className="sec-head">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="h2">{title}</h2>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {action}
    </div>
  );
}

export function ArrowLink({ locale, path, children, style }: { locale: Locale; path: string; children: ReactNode; style?: React.CSSProperties }) {
  return (
    <Link className="link-arrow" href={href(locale, path)} style={style}>
      {children} <span aria-hidden="true">{dict(locale).arrow}</span>
    </Link>
  );
}
