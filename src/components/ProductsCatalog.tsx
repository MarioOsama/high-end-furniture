"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export type CatalogItem = {
  slug: string;
  href: string;
  img: string;
  name: string;
  cat: string;
  catLabel: string;
  type: string;
  wa: string;
};

type Labels = {
  filters: string;
  section: string;
  type: string;
  allTypes: string;
  notFound: string;
  notFoundText: string;
  sendWa: string;
  models: string;
  codesNote: string;
  customizable: string;
  orderLike: string;
  details: string;
};

type Props = {
  items: CatalogItem[];
  cats: { id: string; label: string }[];
  labels: Labels;
  waGeneral: string;
};

/* Products page: category + piece-type filters over the model grid. */
export default function ProductsCatalog({ items, cats, labels, waGeneral }: Props) {
  const [cat, setCat] = useState("all");
  const [type, setType] = useState("all");

  // Category links from the home page and footer arrive as ?cat=bed|living|dining.
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("cat");
    if (c && cats.some((x) => x.id === c)) setCat(c); // eslint-disable-line react-hooks/set-state-in-effect
  }, [cats]);

  function pickCat(id: string) {
    setCat(id);
    setType("all");
    const url = new URL(window.location.href);
    if (id === "all") url.searchParams.delete("cat");
    else url.searchParams.set("cat", id);
    window.history.replaceState(null, "", url);
  }

  const inCat = items.filter((p) => cat === "all" || p.cat === cat);
  const typeList = ["all", ...Array.from(new Set(inCat.map((p) => p.type)))];
  const activeType = typeList.includes(type) ? type : "all";
  const shown = inCat.filter((p) => activeType === "all" || p.type === activeType);

  return (
    <div className="wrap cat-layout">
      <aside className="filters" aria-label={labels.filters}>
        <div>
          <h4>{labels.section}</h4>
          <div className="opts" style={{ flexDirection: "column", alignItems: "stretch" }}>
            {cats.map((c) => {
              const count = c.id === "all" ? items.length : items.filter((p) => p.cat === c.id).length;
              return (
                <button key={c.id} type="button" className={`opt ${c.id === cat ? "on" : ""}`} aria-pressed={c.id === cat} onClick={() => pickCat(c.id)} style={{ justifyContent: "space-between" }}>
                  <span>{c.label}</span>
                  <span style={{ opacity: 0.7, fontSize: 13 }}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <h4>{labels.type}</h4>
          <div className="opts">
            {typeList.map((t) => (
              <button key={t} type="button" className={`opt ${t === activeType ? "on" : ""}`} aria-pressed={t === activeType} onClick={() => setType(t)}>
                {t === "all" ? labels.allTypes : t}
              </button>
            ))}
          </div>
        </div>
        <div className="note-box" style={{ flexDirection: "column", gap: 10 }}>
          <b style={{ color: "#16203A" }}>{labels.notFound}</b>
          <span style={{ color: "#5B5750" }}>{labels.notFoundText}</span>
          <a className="btn btn-wa" href={waGeneral} target="_blank" rel="noopener" style={{ minHeight: 44, fontSize: 15 }}>
            {labels.sendWa}
          </a>
        </div>
      </aside>

      <div className="catalog">
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <p style={{ fontSize: 15, color: "#5B5750" }} aria-live="polite">
            <b style={{ color: "#16203A" }}>{shown.length}</b> {labels.models}
          </p>
          <span className="placeholder-note">{labels.codesNote}</span>
        </div>
        <div className="pgrid">
          {shown.map((p) => (
            <article className="pcard rise" key={p.slug}>
              <Link className="pcard-img" href={p.href}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt={p.name} loading="lazy" />
                <span className="pcard-badge">{p.type}</span>
              </Link>
              <div className="pcard-body">
                <small>{p.catLabel}</small>
                <h3 className="h3" style={{ fontSize: 18 }}>
                  <Link href={p.href}>{p.name}</Link>
                </h3>
                <small>{labels.customizable}</small>
              </div>
              <div className="pcard-actions">
                <a className="btn btn-wa" href={p.wa} target="_blank" rel="noopener">{labels.orderLike}</a>
                <Link className="btn btn-ghost" href={p.href}>{labels.details}</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
