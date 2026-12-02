/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Crumbs, SecHead } from "@/components/blocks";
import { HomeIcon, RulerIcon, ShieldIcon, StarIcon } from "@/components/icons";
import { dict, href, type Locale } from "@/lib/i18n";
import { mapLink, media, mediaUrl, pick, setting } from "@/lib/content";

const WHY_ICONS = [HomeIcon, StarIcon, RulerIcon, ShieldIcon];

/* A photo slot that shows the bracketed placeholder until the sheet has an image. */
function PhotoSlot({ slot, locale, placeholder, style }: { slot: string; locale: Locale; placeholder: string; style: React.CSSProperties }) {
  const m = media(slot);
  if (!m) return <div className="ph-box" style={style}>{placeholder}</div>;
  return (
    <div style={{ ...style, borderRadius: 14, overflow: "hidden" }}>
      <img src={mediaUrl(m.image)} alt={pick(m, "alt", locale)} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
}

export default function AboutPage({ locale }: { locale: Locale }) {
  const t = dict(locale);
  const a = t.about;
  const hero = media("about-hero");
  const tl = [
    { year: setting("timeline_1_year", locale) || t.ph.tl1Year, text: setting("timeline_1_text", locale) || t.ph.tl1Text },
    { year: setting("timeline_2_year", locale) || t.ph.tl2Year, text: setting("timeline_2_text", locale) || t.ph.tl2Text },
    { year: a.today, text: a.todayText },
  ];

  return (
    <>
      <Header locale={locale} active="about" path="/about/" />
      <main>
        <section className="hero" style={{ minHeight: "min(72vh, 680px)" }}>
          <div className="hero-copy">
            <Crumbs locale={locale} trail={[{ label: t.nav.about }]} style={{ margin: 0 }} />
            <span className="eyebrow rise">{a.eyebrow}</span>
            <h1 className="h1 rise d1" style={{ fontSize: "clamp(34px, 4.6vw, 60px)" }}>
              {a.h1a}
              <span>{a.h1b}</span>
            </h1>
            <p className="lead rise d2">{a.lead}</p>
          </div>
          <div className="hero-media">
            {hero && (
              <div className="hero-slide on">
                <img src={mediaUrl(hero.image)} alt={pick(hero, "alt", locale)} />
              </div>
            )}
          </div>
        </section>

        <section className="sec">
          <div className="wrap split">
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <span className="eyebrow">{a.storyEyebrow}</span>
              <h2 className="h2">{a.storyTitle}</h2>
              <p className="lead">{setting("story", locale) || t.ph.story}</p>
              <div className="timeline" style={{ marginTop: 8 }}>
                {tl.map((x, i) => (
                  <div className="tl" key={i} style={i === tl.length - 1 ? { paddingBottom: 0 } : undefined}>
                    <b style={{ color: "#16203A" }}>{x.year}</b>
                    <p style={{ color: "#5B5750" }}>{x.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 14 }}>
              <PhotoSlot slot="about-factory" locale={locale} placeholder={t.ph.factory} style={{ gridRow: "span 2", minHeight: 420 }} />
              <PhotoSlot slot="about-craftsmen" locale={locale} placeholder={t.ph.craftsmen} style={{ minHeight: 200 }} />
              <PhotoSlot slot="about-showroom" locale={locale} placeholder={t.ph.showroom} style={{ minHeight: 200 }} />
            </div>
          </div>
        </section>

        <section className="sec on-dark">
          <div className="wrap">
            <SecHead eyebrow={a.whyEyebrow} title={a.whyTitle} />
            <div className="cards">
              {a.why.map((c, i) => {
                const Icon = WHY_ICONS[i];
                return (
                  <div className="card reveal" key={c.b} style={{ background: "#22305A", borderColor: "rgba(255,255,255,.1)" }}>
                    <span className="card-ic" style={{ background: "#E58A2E", color: "#16203A" }}>
                      {i === 3 ? <ShieldIcon sw={1.8} /> : <Icon />}
                    </span>
                    <h3 className="h3" style={{ color: "#ffffff" }}>{c.b}</h3>
                    <p style={{ color: "rgba(255,255,255,.75)" }}>{c.s}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <div className="b2b">
              <div className="map-card" style={{ minHeight: 360, borderRadius: 0 }}>
                <div className="map-pin">
                  <i />
                  <b style={{ color: "#16203A", fontSize: 18, marginTop: 10 }}>{setting("address", locale)}</b>
                  {!setting("map_url") && <span style={{ color: "#5B5750", fontSize: 14 }}>{t.ph.mapLink}</span>}
                </div>
              </div>
              <div className="b2b-copy">
                <span className="eyebrow">{a.visitEyebrow}</span>
                <h2 className="h2">{a.visitTitle}</h2>
                <p className="lead">{a.visitLead}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                  <Link className="btn btn-navy" href={href(locale, "/contact/")}>{a.book}</Link>
                  <a className="btn btn-ghost" href={mapLink()} target="_blank" rel="noopener">{a.openMap}</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
