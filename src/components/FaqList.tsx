"use client";

import { useState } from "react";
import { PlusIcon } from "./icons";

/* Warranty page FAQ accordion; the first answer starts open, as in the design. */
export default function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button type="button" className={`faq-q ${isOpen ? "open" : ""}`} aria-expanded={isOpen} aria-controls={`faq-a-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
              <span>{f.q}</span>
              <PlusIcon />
            </button>
            {isOpen && (
              <p className="faq-a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                {f.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
