import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
import { PageHero } from "@/components/blocks";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { dict, type Locale } from "@/lib/i18n";
import { leadTarget, mapLink, setting, telLink, waLink } from "@/lib/content";

export default function ContactPage({ locale }: { locale: Locale }) {
  const t = dict(locale);
  const c = t.contact;
  const wa = waLink(t.wa.quote);

  return (
    <>
      <Header locale={locale} active="contact" path="/contact/" />
      <main>
        <PageHero locale={locale} crumb={t.nav.contact} title={c.h1} lead={c.lead} />
        <section className="sec-tight">
          <div className="wrap cat-layout" style={{ flexDirection: "row-reverse", alignItems: "flex-start" }}>
            <aside style={{ flex: "1 1 300px", maxWidth: 400, display: "flex", flexDirection: "column", gap: 16 }}>
              <a className="card" href={wa} target="_blank" rel="noopener" style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
                <span className="card-ic" style={{ background: "#1F8F4E", color: "#ffffff" }}><WhatsAppIcon /></span>
                <div>
                  <b style={{ display: "block", color: "#16203A" }}>{c.whatsapp}</b>
                  <span dir="ltr" style={{ color: "#5B5750" }}>{setting("whatsapp_display", locale)}</span>
                </div>
              </a>
              <a className="card" href={telLink()} style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
                <span className="card-ic"><PhoneIcon /></span>
                <div>
                  <b style={{ display: "block", color: "#16203A" }}>{c.call}</b>
                  <span dir="ltr" style={{ color: "#5B5750" }}>{setting("phone_display", locale)}</span>
                </div>
              </a>
              <div className="map-card" style={{ minHeight: 260 }}>
                <div className="map-pin">
                  <i />
                  <b style={{ color: "#16203A", fontSize: 17, marginTop: 10 }}>{c.factory}</b>
                  <span style={{ color: "#5B5750", fontSize: 15 }}>{setting("address", locale)}</span>
                  <span style={{ color: "#5B5750", fontSize: 14 }}>{setting("hours", locale) || t.ph.hours}</span>
                  <a className="link-arrow" href={mapLink()} target="_blank" rel="noopener" style={{ marginTop: 6 }}>{c.openMaps}</a>
                </div>
              </div>
            </aside>
            <div style={{ flex: "999 1 520px", minWidth: 0, background: "#ffffff", border: "1px solid rgba(22,32,58,.14)", borderRadius: 18, padding: "clamp(20px, 3.5vw, 40px)" }}>
              <QuoteForm locale={locale} target={leadTarget()} waHref={wa} />
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
