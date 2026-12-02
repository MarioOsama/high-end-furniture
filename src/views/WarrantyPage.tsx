import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqList from "@/components/FaqList";
import { Crumbs } from "@/components/blocks";
import { ChatIcon, ShieldIcon, WrenchIcon } from "@/components/icons";
import { dict, type Locale } from "@/lib/i18n";
import { faqs, pick, setting, waLink } from "@/lib/content";

export default function WarrantyPage({ locale }: { locale: Locale }) {
  const t = dict(locale);
  const w = t.warranty;
  const coverage = setting("warranty_coverage", locale) || t.ph.coverage;
  const items = faqs().map((f, i) => ({
    q: pick(f, "q", locale),
    // The coverage question falls back to its bracketed placeholder until answered.
    a: pick(f, "a", locale) || (i === 1 ? t.ph.coverageFaq : ""),
  }));

  return (
    <>
      <Header locale={locale} active="warranty" path="/warranty/" />
      <main>
        <section className="phero">
          <div className="wrap" style={{ position: "relative", zIndex: 1 }}>
            <Crumbs locale={locale} trail={[{ label: t.nav.warranty }]} />
            <div className="split" style={{ alignItems: "end" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <h1 className="h1 rise" style={{ fontSize: "clamp(34px, 4.4vw, 56px)" }}>{w.h1}</h1>
                <p className="lead rise d1">{w.lead}</p>
              </div>
              <div style={{ display: "flex", gap: "clamp(24px, 4vw, 56px)", justifyContent: "flex-start" }} className="rise d2">
                <div><div className="big-num">7</div><b style={{ fontSize: 18 }}>{w.years}</b></div>
                <div><div className="big-num" style={{ color: "#ffffff" }}>6</div><b style={{ fontSize: 18 }}>{w.months}</b></div>
              </div>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <div className="cards">
              <div className="card reveal">
                <span className="card-ic"><ShieldIcon sw={1.8} /></span>
                <h2 className="h3">{w.c1}</h2>
                <p>{w.c1Text} {coverage}</p>
              </div>
              <div className="card reveal">
                <span className="card-ic"><WrenchIcon sw={1.8} /></span>
                <h2 className="h3">{w.c2}</h2>
                <p>{w.c2Text}</p>
              </div>
              <div className="card reveal">
                <span className="card-ic"><ChatIcon /></span>
                <h2 className="h3">{w.c3}</h2>
                <p>{w.c3Text}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" style={{ background: "#ECE4D9" }}>
          <div className="wrap split" style={{ alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, position: "sticky", top: 100 }}>
              <span className="eyebrow">{w.faqEyebrow}</span>
              <h2 className="h2">{w.faqTitle}</h2>
              <p className="lead">{w.faqLead}</p>
              <a className="btn btn-wa" href={waLink(t.wa.question)} target="_blank" rel="noopener" style={{ alignSelf: "flex-start" }}>{w.askWa}</a>
            </div>
            <FaqList items={items} />
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
