#!/usr/bin/env node
/*
 * content/site-data.json → one CSV per sheet tab (default: content/sheet-csv/).
 * Used to seed the Google Sheet the first time, and to test the sync round trip.
 *   node scripts/export-csv.mjs [outDir]
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SETTING_NOTES, TABS, toCsv } from "./sheet-schema.mjs";

const outDir = process.argv[2] || "content/sheet-csv";
const data = JSON.parse(readFileSync("content/site-data.json", "utf8"));
mkdirSync(outDir, { recursive: true });

const list = (a) => (a || []).join("\n");
const rows = {
  settings: Object.entries(data.settings).map(([key, v]) => [key, v.ar, v.en, SETTING_NOTES[key] || ""]),
  media: Object.entries(data.media).map(([slot, m]) => [slot, m.image, m.alt_ar, m.alt_en, m.caption_ar, m.caption_en, ""]),
  products: data.products.map((p) => TABS.products.map((k) => (k === "images" ? list(p.images) : p[k]))),
  projects: data.projects.map((p) => TABS.projects.map((k) => (k === "images" ? list(p.images) : p[k]))),
  testimonials: data.testimonials.map((t) => TABS.testimonials.map((k) => t[k] || "")),
  faq: data.faq.map((f) => TABS.faq.map((k) => f[k])),
};

for (const [tab, headers] of Object.entries(TABS)) {
  writeFileSync(join(outDir, `${tab}.csv`), toCsv([headers, ...rows[tab]]));
}
console.log(`Wrote ${Object.keys(TABS).length} CSV files to ${outDir}`);
