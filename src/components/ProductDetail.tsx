"use client";

import { useState, type ReactNode } from "react";
import { WhatsAppIcon } from "./icons";

type Props = {
  images: { src: string; alt: string }[];
  palette: { name: string; hex: string }[];
  colorLabel: string;
  colorsNote: string;
  orderLabel: string;
  waNumber: string;
  /** WhatsApp message; "{color}" is replaced with the chosen colour. */
  waTemplate: string;
  header: ReactNode;
  description: ReactNode;
  spec: ReactNode;
  quoteButton: ReactNode;
  note: ReactNode;
};

/* Product page top: gallery with thumbnails, colour swatches and the order buttons. */
export default function ProductDetail(p: Props) {
  const [img, setImg] = useState(0);
  const [color, setColor] = useState(0);
  const current = p.images[img] ?? p.images[0];
  const colorName = p.palette[color]?.name ?? "";

  return (
    <div className="pdp">
      <div>
        <div className="gallery-main">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={current.src} src={current.src} alt={current.alt} />
        </div>
        {p.images.length > 1 && (
          <div className="thumbs">
            {p.images.map((t, i) => (
              <button key={t.src} type="button" className={`thumb ${i === img ? "on" : ""}`} aria-label={t.alt} aria-pressed={i === img} onClick={() => setImg(i)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        {p.header}
        {p.description}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <b style={{ fontSize: 15.5, color: "#16203A" }}>
            {p.colorLabel}: {colorName}
          </b>
          <div className="swatches">
            {p.palette.map((c, i) => (
              <button key={c.hex} type="button" className={`sw ${i === color ? "on" : ""}`} style={{ background: c.hex }} aria-label={c.name} aria-pressed={i === color} onClick={() => setColor(i)} />
            ))}
          </div>
          <span style={{ fontSize: 13.5, color: "#5B5750" }}>{p.colorsNote}</span>
        </div>
        {p.spec}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <a className="btn btn-wa" href={`https://wa.me/${p.waNumber}?text=${encodeURIComponent(p.waTemplate.replace("{color}", colorName))}`} target="_blank" rel="noopener" style={{ flex: "1 1 220px" }}>
            <WhatsAppIcon />
            {p.orderLabel}
          </a>
          {p.quoteButton}
        </div>
        {p.note}
      </div>
    </div>
  );
}
