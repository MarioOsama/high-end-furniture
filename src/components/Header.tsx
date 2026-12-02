"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandMark, CloseIcon, MenuIcon } from "./icons";
import { dict, href, type Locale } from "@/lib/i18n";

export type NavId = "home" | "products" | "projects" | "about" | "warranty" | "contact" | "";

type Props = {
  locale: Locale;
  active: NavId;
  /** Locale-neutral path of the current page, used by the language switch. */
  path: string;
};

const ITEMS: { id: Exclude<NavId, "">; path: string }[] = [
  { id: "home", path: "/" },
  { id: "products", path: "/products/" },
  { id: "projects", path: "/projects/" },
  { id: "about", path: "/about/" },
  { id: "warranty", path: "/warranty/" },
  { id: "contact", path: "/contact/" },
];

export default function Header({ locale, active, path }: Props) {
  const [open, setOpen] = useState(false);
  const t = dict(locale);
  const other: Locale = locale === "ar" ? "en" : "ar";

  const links = ITEMS.map((l) => (
    <Link
      key={l.id}
      href={href(locale, l.path)}
      className={l.id === active ? "is-active" : ""}
      aria-current={l.id === active ? "page" : undefined}
      onClick={() => setOpen(false)}
    >
      {t.nav[l.id]}
    </Link>
  ));

  return (
    <header className="he hdr" dir={t.dir} style={{ color: "#ffffff" }}>
      <div className="wrap">
        <div className="hdr-in">
          <Link className="brand" href={href(locale, "/")} aria-label="High-End Furniture">
            <BrandMark />
            <span className="brand-name">
              <b>High-End Furniture</b>
              <span>{t.brandSub}</span>
            </span>
          </Link>
          <nav className="nav" aria-label={t.nav.label}>
            {links}
          </nav>
          <div className="hdr-actions">
            <Link className="lang" href={href(other, path)} hrefLang={other} lang={other} aria-label={t.nav.langName}>
              {t.nav.langLabel}
            </Link>
            <Link className="btn btn-primary" href={href(locale, "/contact/")}>
              {t.nav.quote}
            </Link>
            <button
              className="burger"
              type="button"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(!open)}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="mnav" id="mobile-nav" aria-label={t.nav.label}>
            {links}
            <Link className="btn btn-primary" href={href(locale, "/contact/")} onClick={() => setOpen(false)}>
              {t.nav.quote}
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
