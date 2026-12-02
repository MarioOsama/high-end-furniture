import Link from "next/link";
import { BrandMark, FacebookIcon, WhatsAppIcon } from "./icons";
import { dict, href, type Locale } from "@/lib/i18n";
import { setting, telLink, waLink } from "@/lib/content";

export default function Footer({ locale }: { locale: Locale }) {
  const t = dict(locale);
  const hours = setting("hours", locale) || t.ph.hours;
  const ar = locale === "ar";

  return (
    <div className="he" dir={t.dir} style={{ color: "#1F1F1F" }}>
      <footer className="ftr">
        <div className="wrap">
          <div className="ftr-grid">
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <Link className="brand" href={href(locale, "/")} aria-label="High-End Furniture" style={{ color: "#ffffff" }}>
                <BrandMark />
                <span className="brand-name">
                  <b>High-End Furniture</b>
                  <span>{t.brandSub}</span>
                </span>
              </Link>
              <p style={{ fontSize: 15, lineHeight: 1.8, maxWidth: ar ? "34ch" : "36ch" }}>{t.footer.about}</p>
              <div style={{ display: "flex", gap: 10 }}>
                <a className="social" href={setting("facebook")} aria-label={t.footer.facebook} target="_blank" rel="noopener">
                  <FacebookIcon />
                </a>
                <a className="social" href={waLink(t.wa.general)} aria-label="WhatsApp" target="_blank" rel="noopener">
                  <WhatsAppIcon />
                </a>
              </div>
            </div>
            <div>
              <h4>{t.footer.site}</h4>
              <ul>
                <li><Link href={href(locale, "/products/")}>{t.nav.products}</Link></li>
                <li><Link href={href(locale, "/projects/")}>{t.nav.projects}</Link></li>
                <li><Link href={href(locale, "/about/")}>{t.nav.about}</Link></li>
                <li><Link href={href(locale, "/warranty/")}>{t.nav.warranty}</Link></li>
                <li><Link href={href(locale, "/contact/")}>{t.nav.quote}</Link></li>
              </ul>
            </div>
            <div>
              <h4>{t.footer.sections}</h4>
              <ul>
                {(["bed", "living", "dining"] as const).map((c) => (
                  <li key={c}>
                    <Link href={`${href(locale, "/products/")}?cat=${c}`}>{t.categories[c].name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>{t.footer.factory}</h4>
              <ul>
                <li>{setting("address", locale)}</li>
                <li>{hours}</li>
                <li>
                  <a href={telLink()} dir="ltr">
                    {setting("phone_display", locale)}
                  </a>
                </li>
                <li>
                  <a href={waLink(t.wa.general)} dir="ltr" target="_blank" rel="noopener">
                    {setting("whatsapp_display", locale)} · WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="ftr-bottom">
            <span>{t.footer.rights}</span>
            <span>{t.footer.delivery}</span>
          </div>
        </div>
      </footer>
      <a className="wa-float" href={waLink(t.wa.general)} aria-label={t.wa.float} target="_blank" rel="noopener">
        <WhatsAppIcon />
        <span>{t.wa.float}</span>
      </a>
    </div>
  );
}
