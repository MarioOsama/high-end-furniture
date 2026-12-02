import type { Metadata } from "next";
import { dict, href, type Locale } from "./i18n";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "";

/** Page metadata with Arabic/English alternates. `path` is locale-neutral. */
export function pageMeta(locale: Locale, path: string, title?: string, description?: string): Metadata {
  const t = dict(locale);
  return {
    ...(SITE ? { metadataBase: new URL(SITE) } : {}),
    title: title ? `${title} — ${t.meta.siteName}` : `${t.meta.siteName} · ${t.brandSub}`,
    description: description || t.meta.description,
    alternates: { languages: { ar: href("ar", path), en: href("en", path) } },
    openGraph: {
      siteName: t.meta.siteName,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      type: "website",
    },
  };
}
