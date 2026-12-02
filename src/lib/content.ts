import raw from "../../content/site-data.json";
import type { Locale } from "./i18n";

/*
 * Content layer. Everything the site shows that the business may edit lives in
 * content/site-data.json, which `npm run sync` regenerates from the Google Sheet.
 * Keep this module the only place that reads that file, so it can later be
 * swapped for the dashboard's API without touching the pages.
 */

export type CategoryId = "bed" | "living" | "dining";
export type ProjectTag = "living" | "bed" | "dining" | "wardrobe";

type Localized = { ar: string; en: string };

export type MediaSlot = {
  image: string;
  alt_ar: string;
  alt_en: string;
  caption_ar: string;
  caption_en: string;
};

export type Product = {
  slug: string;
  category: CategoryId;
  name_ar: string;
  name_en: string;
  type_ar: string;
  type_en: string;
  images: string[];
  code: string;
  description_ar: string;
  description_en: string;
  frame_ar: string;
  frame_en: string;
};

export type Project = {
  title_ar: string;
  title_en: string;
  tag: ProjectTag;
  location_ar: string;
  location_en: string;
  images: string[];
};

export type Testimonial = {
  quote_ar: string;
  quote_en: string;
  name_ar: string;
  name_en: string;
  detail_ar: string;
  detail_en: string;
  photo?: string;
};

export type Faq = { q_ar: string; a_ar: string; q_en: string; a_en: string };

type SiteData = {
  settings: Record<string, Localized>;
  media: Record<string, MediaSlot>;
  products: Product[];
  projects: Project[];
  testimonials: Testimonial[];
  faq: Faq[];
};

const data = raw as unknown as SiteData;

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Public URL for an image stored under public/media (or an absolute URL). */
export function mediaUrl(name: string): string {
  if (!name) return "";
  if (/^https?:\/\//.test(name)) return name;
  return `${BASE}/media/${name.replace(/^\/?(media\/)?/, "")}`;
}

/** Pick the localized field `${key}_${locale}` from a row, falling back to Arabic. */
export function pick<T extends object>(row: T, key: string, locale: Locale): string {
  const r = row as Record<string, unknown>;
  const v = r[`${key}_${locale}`];
  if (typeof v === "string" && v.trim()) return v;
  const ar = r[`${key}_ar`];
  return locale === "en" ? "" : typeof ar === "string" ? ar : "";
}

/** A setting value; non-localized settings (numbers, URLs) live in the Arabic column. */
export function setting(key: string, locale: Locale = "ar"): string {
  const s = data.settings[key];
  if (!s) return "";
  return (locale === "en" && s.en?.trim() ? s.en : s.ar)?.trim() ?? "";
}

export function media(slot: string): MediaSlot | undefined {
  const m = data.media[slot];
  return m && m.image ? m : undefined;
}

export function mediaAlt(slot: string, locale: Locale): string {
  const m = data.media[slot];
  return m ? pick(m, "alt", locale) : "";
}

export const products = (): Product[] => data.products.filter((p) => p.slug && p.images.length);
export const getProduct = (slug: string) => products().find((p) => p.slug === slug);
export const projects = (): Project[] => data.projects.filter((p) => p.images.length);
export const testimonials = (): Testimonial[] => data.testimonials.filter((t) => t.quote_ar || t.quote_en);
export const faqs = (): Faq[] => data.faq.filter((f) => f.q_ar || f.q_en);

export function relatedProducts(p: Product, n = 4): Product[] {
  return products().filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, n);
}

// ---- Contact helpers --------------------------------------------------------

export function waLink(text: string): string {
  return `https://wa.me/${setting("whatsapp")}?text=${encodeURIComponent(text)}`;
}

export function telLink(): string {
  return `tel:+${setting("phone")}`;
}

export function mapLink(): string {
  return (
    setting("map_url") ||
    "https://www.google.com/maps/search/?api=1&query=%D8%AC%D8%B3%D8%B1%20%D8%A7%D9%84%D8%B3%D9%88%D9%8A%D8%B3%20%D8%A7%D9%84%D9%86%D8%B2%D9%87%D8%A9%202%20%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9"
  );
}

/** Lead destination passed to the client forms. */
export function leadTarget() {
  return {
    endpoint: setting("form_endpoint") || process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
    whatsapp: setting("whatsapp"),
  };
}
