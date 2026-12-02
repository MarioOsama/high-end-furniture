/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MiniForm from "@/components/MiniForm";
import { ArrowLink, SecHead } from "@/components/blocks";
import { CubeIcon, ShieldIcon, TruckIcon, WhatsAppIcon, WrenchIcon } from "@/components/icons";
import { dict, href, type Locale } from "@/lib/i18n";
import { leadTarget, media, mediaUrl, pick, setting, testimonials, waLink } from "@/lib/content";

const TRUST_ICONS = [ShieldIcon, WrenchIcon, CubeIcon, TruckIcon];
const MAT_COLORS = [
  "linear-gradient(135deg, #8A5E3C, #5A3B24)",
  "linear-gradient(135deg, #8FA38E, #5E7563)",
  "linear-gradient(135deg, #C9CED6, #8B95A3)",
  "linear-gradient(135deg, #2C3A63, #16203A)",
];
const TILES = ["a", "b", "c", "d", "e", "f", "g"] as const;

const statCard: React.CSSProperties = { display: "flex", flexDirection: "column", gap: 10, padding: "22px 24px", borderRadius: 16, background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)" };
const statNum: React.CSSProperties = { display: "block", fontSize: "clamp(56px, 5.4vw, 78px)", fontWeight: 700, lineHeight: 1, color: "#F0A04B", fontFamily: "var(--font-latin)", fontVariantNumeric: "tabular-nums" };
const statLabel: React.CSSProperties = { display: "block", fontSize: 18, fontWeight: 500, lineHeight: 1.5, color: "rgba(255,255,255,.92)" };

export default function HomePage({ locale }: { locale: Locale }) {
  const t = dict(locale);
  const h = t.home;
  const wa = waLink(t.wa.general);
  const hero = media("hero");
  const reviews = testimonials();

  return (
    <>
      <Header locale={locale} active="home" path="/" />
      <main>
        {/* Hero */}
        <section className="hero" aria-label={h.heroLabel}>
          <div className="hero-copy">
            <span className="eyebrow rise">{h.eyebrow}</span>
            <h1 className="h1 rise d1">
              {h.h1a}
              <span>{h.h1b}</span>
            </h1>
            <p className="lead rise d2">{h.lead}</p>
            <div className="hero-ctas rise d3">
              <Link className="btn btn-primary" href={href(locale, "/contact/")}>{t.nav.quote}</Link>
              <a className="btn btn-light" href={wa} target="_blank" rel="noopener">
                <WhatsAppIcon />
                {t.wa.float}
              </a>
            </div>
            <div className="hero-stats rise d4" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 16, borderTop: 0, paddingTop: 8 }}>
              {h.stats.map((s) => (
                <div key={s.n} style={statCard}>
                  <b style={statNum}><bdi dir="ltr">{s.n}</bdi></b>
                  <span style={statLabel}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
          {/* One static photo, fading into the navy on the side of the copy (as in the design). */}
          <div className="hero-media">
            {hero && (
              <img
                src={mediaUrl(hero.image)}
                alt={pick(hero, "alt", locale)}
                fetchPriority="high"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 62%" }}
              />
            )}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                background: `linear-gradient(to ${locale === "ar" ? "left" : "right"}, #16203A 0%, rgba(22,32,58,.82) 10%, rgba(22,32,58,.35) 28%, rgba(22,32,58,0) 50%)`,
                pointerEvents: "none",
              }}
            />
          </div>
        </section>

        {/* Trust strip */}
        <section className="trust" aria-label={h.trustLabel}>
          {h.trust.map((x, i) => {
            const Icon = TRUST_ICONS[i];
            return (
              <div className="trust-item" key={x.b}>
                <span className="trust-ic"><Icon /></span>
                <div><b>{x.b}</b><span>{x.s}</span></div>
              </div>
            );
          })}
        </section>

        {/* Marquee */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...h.marquee, ...h.marquee].map((m, i) => (
              <span key={i}>{m}</span>
            ))}
          </div>
        </div>

        {/* Categories */}
        <section className="sec">
          <div className="wrap">
            <SecHead eyebrow={h.catsEyebrow} title={h.catsTitle} lead={h.catsLead} action={<ArrowLink locale={locale} path="/products/">{h.allProducts}</ArrowLink>} />
            <div className="cats">
              {(["bed", "living", "dining"] as const).map((c) => {
                const m = media(`cat-${c}`);
                return (
                  <Link className="cat reveal" key={c} href={`${href(locale, "/products/")}?cat=${c}`}>
                    {m && <img src={mediaUrl(m.image)} alt={pick(m, "alt", locale)} loading="lazy" />}
                    <div className="cat-body">
                      <small>{t.categories[c].kicker}</small>
                      <h3 className="h3">{t.categories[c].name}</h3>
                      <span className="cat-go">{h.viewModels} <span aria-hidden="true">{t.arrow}</span></span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Projects mosaic */}
        <section className="sec" style={{ background: "#ECE4D9", paddingTop: "clamp(64px, 9vw, 120px)" }}>
          <div className="wrap">
            <SecHead eyebrow={h.projEyebrow} title={h.projTitle} lead={h.projLead} action={<ArrowLink locale={locale} path="/projects/">{h.allProjects}</ArrowLink>} />
            <div className="mosaic">
              {TILES.map((k) => {
                const m = media(`tile-${k}`);
                if (!m) return null;
                return (
                  <Link className={`tile t-${k} reveal`} key={k} href={href(locale, "/projects/")}>
                    <img src={mediaUrl(m.image)} alt={pick(m, "alt", locale)} loading="lazy" />
                    <span className="tile-cap">{pick(m, "caption", locale)}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="sec on-dark">
          <div className="wrap">
            <SecHead eyebrow={h.stepsEyebrow} title={h.stepsTitle} action={<Link className="btn btn-primary" href={href(locale, "/contact/")}>{h.stepsCta}</Link>} />
            <ol className="steps" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {h.steps.map((s) => (
                <li className="step reveal" key={s.b}>
                  <div>
                    <b style={{ display: "block", marginBottom: 4 }}>{s.b}</b>
                    <span>{s.s}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Craft */}
        <section className="sec">
          <div className="wrap split">
            <div className="stack-img reveal-x">
              <div className="a">{media("craft-a") && <img src={mediaUrl(media("craft-a")!.image)} alt={pick(media("craft-a")!, "alt", locale)} loading="lazy" />}</div>
              <div className="b">{media("craft-b") && <img src={mediaUrl(media("craft-b")!.image)} alt={pick(media("craft-b")!, "alt", locale)} loading="lazy" />}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <span className="eyebrow">{h.craftEyebrow}</span>
              <h2 className="h2">{h.craftTitle}</h2>
              <p className="lead">{h.craftLead}</p>
              <div className="mat-list">
                {h.mats.map((m, i) => (
                  <div className="mat" key={m.b}>
                    <i style={{ background: MAT_COLORS[i] }} />
                    <div><b>{m.b}</b><span>{m.s}</span></div>
                  </div>
                ))}
              </div>
              <ArrowLink locale={locale} path="/about/" style={{ alignSelf: "flex-start" }}>{h.craftMore}</ArrowLink>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="sec-tight" style={{ background: "#ECE4D9" }}>
          <div className="wrap">
            <SecHead eyebrow={h.quotesEyebrow} title={h.quotesTitle} action={reviews.length ? undefined : <span className="placeholder-note">{h.quotesNote}</span>} />
            <div className="quotes">
              {reviews.length
                ? reviews.map((r, i) => (
                    <figure className="quote is-real" style={{ margin: 0 }} key={i}>
                      <q>{pick(r, "quote", locale)}</q>
                      <figcaption className="quote-who">
                        {r.photo ? <img src={mediaUrl(r.photo)} alt="" /> : <i />}
                        <div><b>{pick(r, "name", locale)}</b><span>{pick(r, "detail", locale)}</span></div>
                      </figcaption>
                    </figure>
                  ))
                : [0, 1, 2].map((i) => (
                    <figure className="quote" style={{ margin: 0 }} key={i}>
                      <q>{t.ph.quote}</q>
                      <figcaption className="quote-who">
                        <i />
                        <div><b>{t.ph.quoteName}</b><span>{t.ph.quoteDetail}</span></div>
                      </figcaption>
                    </figure>
                  ))}
            </div>
          </div>
        </section>

        {/* B2B */}
        <section className="sec">
          <div className="wrap">
            <div className="b2b reveal">
              <div className="b2b-img">{media("b2b") && <img src={mediaUrl(media("b2b")!.image)} alt={pick(media("b2b")!, "alt", locale)} loading="lazy" />}</div>
              <div className="b2b-copy">
                <span className="eyebrow">{h.b2bEyebrow}</span>
                <h2 className="h2">{h.b2bTitle}</h2>
                <p className="lead">{h.b2bLead}</p>
                <div className="chips">
                  {h.b2bChips.map((c) => <span className="chip" key={c}>{c}</span>)}
                </div>
                <Link className="btn btn-navy" href={href(locale, "/contact/")} style={{ alignSelf: "flex-start" }}>{h.b2bCta}</Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA + mini form */}
        <section className="sec" id="contact" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="cta-band on-dark">
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <span className="eyebrow">{h.ctaEyebrow}</span>
                <h2 className="h2">{h.ctaTitle}</h2>
                <p className="lead">{h.ctaLead}</p>
                <a className="btn btn-wa" href={wa} target="_blank" rel="noopener" style={{ alignSelf: "flex-start" }}>
                  <WhatsAppIcon />
                  <bdi dir="ltr">{setting("whatsapp_display", locale)}</bdi>
                </a>
              </div>
              <div style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 18, padding: "clamp(20px, 3vw, 32px)" }}>
                <MiniForm locale={locale} target={leadTarget()} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
