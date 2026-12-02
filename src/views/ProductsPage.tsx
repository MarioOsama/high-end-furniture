import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductsCatalog from "@/components/ProductsCatalog";
import { Crumbs } from "@/components/blocks";
import { dict, href, type Locale } from "@/lib/i18n";
import { mediaUrl, pick, products, waLink } from "@/lib/content";

export default function ProductsPage({ locale }: { locale: Locale }) {
  const t = dict(locale);
  const p = t.products;
  const items = products().map((x) => {
    const name = pick(x, "name", locale);
    return {
      slug: x.slug,
      href: href(locale, `/products/${x.slug}/`),
      img: mediaUrl(x.images[0]),
      name,
      cat: x.category,
      catLabel: t.categories[x.category].name,
      type: pick(x, "type", locale),
      wa: waLink(t.wa.model(name)),
    };
  });
  const cats = [
    { id: "all", label: p.allCats },
    ...(["bed", "living", "dining"] as const).map((c) => ({ id: c, label: t.categories[c].short })),
  ];

  return (
    <>
      <Header locale={locale} active="products" path="/products/" />
      <main>
        <section className="phero">
          <div className="wrap" style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
            <Crumbs locale={locale} trail={[{ label: t.nav.products }]} />
            <h1 className="h1 rise" style={{ fontSize: "clamp(34px, 4.4vw, 56px)" }}>{p.h1}</h1>
            <p className="lead rise d1">{p.lead}</p>
          </div>
        </section>

        <section className="sec-tight">
          <ProductsCatalog
            items={items}
            cats={cats}
            waGeneral={waLink(t.wa.design)}
            labels={{
              filters: p.filters,
              section: p.section,
              type: p.type,
              allTypes: p.allTypes,
              notFound: p.notFound,
              notFoundText: p.notFoundText,
              sendWa: p.sendWa,
              models: p.models,
              codesNote: p.codesNote,
              customizable: p.customizable,
              orderLike: p.orderLike,
              details: p.details,
            }}
          />
        </section>

        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="cta-band on-dark">
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <h2 className="h2">{p.ctaTitle}</h2>
                <p className="lead">{p.ctaLead}</p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "flex-end" }}>
                <Link className="btn btn-primary" href={href(locale, "/contact/")}>{t.nav.quote}</Link>
                <Link className="btn btn-light" href={href(locale, "/projects/")}>{p.ctaProjects}</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
