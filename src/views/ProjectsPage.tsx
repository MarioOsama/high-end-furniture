import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectsGallery from "@/components/ProjectsGallery";
import { CtaBand, PageHero } from "@/components/blocks";
import { dict, href, type Locale } from "@/lib/i18n";
import { mediaUrl, pick, projects } from "@/lib/content";

export default function ProjectsPage({ locale }: { locale: Locale }) {
  const t = dict(locale);
  const p = t.projects;
  const cards = projects().map((x) => ({
    title: pick(x, "title", locale),
    tag: x.tag,
    tagLabel: t.projectTags[x.tag],
    location: pick(x, "location", locale) || t.ph.location,
    images: x.images.map(mediaUrl),
  }));
  const tags = (Object.keys(t.projectTags) as (keyof typeof t.projectTags)[]).map((k) => ({ id: k, label: t.projectTags[k] }));

  return (
    <>
      <Header locale={locale} active="projects" path="/projects/" />
      <main>
        <PageHero locale={locale} crumb={t.nav.projects} title={p.h1} lead={p.lead} />
        <section className="sec-tight">
          <div className="wrap">
            <ProjectsGallery
              projects={cards}
              tags={tags}
              rtl={locale === "ar"}
              labels={{ filterLabel: p.filterLabel, all: p.all, open: p.open("{t}"), close: p.close, prev: p.prev, next: p.next, shot: p.shot("{i}", "{n}") }}
            />
          </div>
        </section>
        <CtaBand title={p.ctaTitle} lead={p.ctaLead}>
          <Link className="btn btn-primary" href={href(locale, "/contact/")}>{t.nav.quote}</Link>
          <Link className="btn btn-light" href={href(locale, "/products/")}>{p.ctaProducts}</Link>
        </CtaBand>
      </main>
      <Footer locale={locale} />
    </>
  );
}
