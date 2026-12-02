/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductDetail from "@/components/ProductDetail";
import { ArrowLink, Crumbs, SecHead } from "@/components/blocks";
import { CubeIcon, RulerIcon, TruckIcon } from "@/components/icons";
import { dict, href, type Locale } from "@/lib/i18n";
import { mediaUrl, pick, relatedProducts, setting, type Product } from "@/lib/content";

const HOW_ICONS = [RulerIcon, CubeIcon, TruckIcon];

export default function ProductPage({ locale, product }: { locale: Locale; product: Product }) {
  const t = dict(locale);
  const pp = t.product;
  const name = pick(product, "name", locale);
  const type = pick(product, "type", locale);
  const cat = t.categories[product.category];
  const description = pick(product, "description", locale) || t.ph.description;
  const frame = pick(product, "frame", locale) || t.ph.frame;
  const related = relatedProducts(product);
  const path = `/products/${product.slug}/`;

  return (
    <>
      <Header locale={locale} active="products" path={path} />
      <main>
        <section className="sec-tight">
          <div className="wrap">
            <Crumbs
              locale={locale}
              style={{ color: "#5B5750" }}
              trail={[
                { label: t.nav.products, path: "/products/" },
                { label: cat.short, path: `/products/?cat=${product.category}` },
                { label: name },
              ]}
            />
            <ProductDetail
              images={product.images.map((src, i) => ({ src: mediaUrl(src), alt: i === 0 ? name : `${name} (${i + 1})` }))}
              palette={pp.palette}
              colorLabel={pp.colorLabel}
              colorsNote={pp.colorsNote}
              orderLabel={pp.orderWa}
              waNumber={setting("whatsapp")}
              waTemplate={t.wa.modelColor(name, "{color}")}
              header={
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <span className="eyebrow">{cat.name}</span>
                  <h1 className="h2">{name}</h1>
                  <p style={{ fontSize: 14, color: "#5B5750" }}>
                    {pp.codeLabel}: {product.code || t.ph.code}
                  </p>
                </div>
              }
              description={<p className="lead">{description}</p>}
              spec={
                <dl className="spec">
                  <dt>{pp.spec.size[0]}</dt><dd>{pp.spec.size[1]}</dd>
                  <dt>{pp.spec.fabric[0]}</dt><dd>{pp.spec.fabric[1]}</dd>
                  <dt>{pp.spec.frame}</dt><dd>{frame}</dd>
                  <dt>{pp.spec.warranty[0]}</dt><dd>{pp.spec.warranty[1]}</dd>
                  <dt>{pp.spec.maintenance[0]}</dt><dd>{pp.spec.maintenance[1]}</dd>
                  <dt>{pp.spec.lead[0]}</dt><dd>{pp.spec.lead[1]}</dd>
                </dl>
              }
              quoteButton={
                <Link className="btn btn-navy" href={href(locale, "/contact/")} style={{ flex: "1 1 180px" }}>
                  {t.nav.quote}
                </Link>
              }
              note={
                <div className="note-box">
                  <CubeIcon width={24} height={24} stroke="#6B4A33" sw={1.8} style={{ flex: "none" }} />
                  <span style={{ color: "#5B5750" }}>{pp.note(type)}</span>
                </div>
              }
            />
          </div>
        </section>

        <section className="sec-tight on-dark">
          <div className="wrap">
            <SecHead eyebrow={pp.howEyebrow} title={pp.howTitle} />
            <div className="cards">
              {pp.how.map((c, i) => {
                const Icon = HOW_ICONS[i];
                return (
                  <div className="card" key={c.b} style={{ background: "#22305A", borderColor: "rgba(255,255,255,.1)" }}>
                    <span className="card-ic" style={{ background: "#E58A2E", color: "#16203A" }}><Icon /></span>
                    <h3 className="h3" style={{ color: "#ffffff" }}>{c.b}</h3>
                    <p style={{ color: "rgba(255,255,255,.75)" }}>{c.s}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="sec">
            <div className="wrap">
              <SecHead eyebrow={pp.relEyebrow} title={pp.relTitle} action={<ArrowLink locale={locale} path="/products/">{t.home.allProducts}</ArrowLink>} />
              <div className="pgrid">
                {related.map((r) => {
                  const rn = pick(r, "name", locale);
                  return (
                    <article className="pcard reveal" key={r.slug}>
                      <Link className="pcard-img" href={href(locale, `/products/${r.slug}/`)}>
                        <img src={mediaUrl(r.images[0])} alt={rn} loading="lazy" />
                        <span className="pcard-badge">{pick(r, "type", locale)}</span>
                      </Link>
                      <div className="pcard-body">
                        <h3 className="h3" style={{ fontSize: 18 }}>
                          <Link href={href(locale, `/products/${r.slug}/`)}>{rn}</Link>
                        </h3>
                        <small>{t.products.customizable}</small>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer locale={locale} />
    </>
  );
}
