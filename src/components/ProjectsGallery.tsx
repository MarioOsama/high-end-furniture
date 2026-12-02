"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, CloseIcon } from "./icons";

export type ProjectCard = { title: string; tag: string; tagLabel: string; location: string; images: string[] };

type Labels = {
  filterLabel: string;
  all: string;
  open: string; // "{t}" is replaced by the title
  close: string;
  prev: string;
  next: string;
  shot: string; // "{i}" and "{n}"
};

/* Projects page: tag filter, project cards and a full-screen photo viewer. */
export default function ProjectsGallery({ projects, tags, labels, rtl }: { projects: ProjectCard[]; tags: { id: string; label: string }[]; labels: Labels; rtl: boolean }) {
  const [tag, setTag] = useState("all");
  const [open, setOpen] = useState(-1);
  const [shot, setShot] = useState(0);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const cur = open >= 0 ? projects[open] : null;
  const n = cur?.images.length ?? 0;
  const next = useCallback(() => setShot((s) => (s + 1) % Math.max(n, 1)), [n]);
  const prev = useCallback(() => setShot((s) => (s - 1 + Math.max(n, 1)) % Math.max(n, 1)), [n]);
  const close = useCallback(() => {
    setOpen(-1);
    lastFocus.current?.focus();
  }, []);

  useEffect(() => {
    if (!cur) return;
    closeBtn.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      // Arrow keys follow the reading direction.
      if (e.key === "ArrowRight") (rtl ? prev : next)();
      if (e.key === "ArrowLeft") (rtl ? next : prev)();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [cur, close, next, prev, rtl]);

  const shown = projects.map((p, i) => ({ ...p, i })).filter((p) => tag === "all" || p.tag === tag);
  const filters = [{ id: "all", label: labels.all }, ...tags];

  return (
    <>
      <div className="filter-row" role="group" aria-label={labels.filterLabel}>
        {filters.map((f) => (
          <button key={f.id} type="button" className={`opt ${f.id === tag ? "on" : ""}`} aria-pressed={f.id === tag} onClick={() => setTag(f.id)}>
            {f.label}
          </button>
        ))}
      </div>
      <div className="proj-grid">
        {shown.map((p) => (
          <article className="proj rise" key={p.i}>
            <button
              type="button"
              onClick={(e) => {
                lastFocus.current = e.currentTarget;
                setOpen(p.i);
                setShot(0);
              }}
              aria-label={labels.open.replace("{t}", p.title)}
              style={{ all: "unset", cursor: "pointer", display: "block", borderRadius: 14 }}
            >
              <div className="proj-imgs">
                {[0, 1, 2].map((k) => (
                  <div key={k}>
                    {p.images[k] && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.images[k]} alt="" loading="lazy" />
                    )}
                  </div>
                ))}
              </div>
            </button>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
              <div>
                <h2 className="h3">{p.title}</h2>
                <p style={{ fontSize: 14, color: "#5B5750" }}>{p.location}</p>
              </div>
              <span className="chip">{p.tagLabel}</span>
            </div>
          </article>
        ))}
      </div>

      {cur && (
        <div role="dialog" aria-modal="true" aria-label={cur.title} style={{ position: "fixed", inset: 0, zIndex: 80, background: "rgba(12,17,32,.92)", display: "flex", flexDirection: "column", animation: "heFade .3s ease" }}>
          <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", minHeight: 80, color: "#ffffff", gap: 12 }}>
            <div>
              <h2 className="h3" style={{ color: "#ffffff" }}>{cur.title}</h2>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,.7)" }}>
                {cur.location} · {labels.shot.replace("{i}", String(shot + 1)).replace("{n}", String(n))}
              </p>
            </div>
            <button ref={closeBtn} type="button" onClick={close} aria-label={labels.close} style={{ width: 48, height: 48, flex: "none", borderRadius: "50%", border: "1px solid rgba(255,255,255,.3)", background: "transparent", color: "#ffffff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <CloseIcon width={22} height={22} />
            </button>
          </div>
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 16, padding: "0 16px 16px", minHeight: 0 }}>
            <button type="button" className="lightbox-nav" onClick={prev} aria-label={labels.prev} style={navBtn}>
              {rtl ? <ChevronRight width={22} height={22} /> : <ChevronLeft width={22} height={22} />}
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={cur.images[shot]} className="lightbox-img" src={cur.images[shot]} alt={cur.title} />
            <button type="button" className="lightbox-nav" onClick={next} aria-label={labels.next} style={navBtn}>
              {rtl ? <ChevronLeft width={22} height={22} /> : <ChevronRight width={22} height={22} />}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

const navBtn = { width: 52, height: 52, flex: "none", borderRadius: "50%", border: 0, background: "#ffffff", color: "#16203A", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" } as const;
