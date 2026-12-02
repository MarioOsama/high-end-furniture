#!/usr/bin/env node
/*
 * Google Sheet → content/site-data.json (+ images into public/media/drive/).
 *
 *   SHEET_ID=<id> npm run sync          read the live sheet (must be "anyone with the link can view")
 *   npm run sync -- --from-dir <dir>     read <tab>.csv files instead (tests / offline)
 *
 * Never breaks the build: if SHEET_ID is missing or the sheet can't be read,
 * it keeps the committed content/site-data.json and exits 0 with a warning.
 * Rows with problems are skipped and reported, never published half-broken.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import sharp from "sharp";
import { CATEGORIES, PROJECT_TAGS, TABS, TAB_GIDS, parseCsv, rowsToObjects, splitList } from "./sheet-schema.mjs";

const OUT = "content/site-data.json";
const MEDIA = "public/media";
const DRIVE_DIR = "drive";
const MAX_PX = 1600;

const args = process.argv.slice(2);
const fromDir = args.includes("--from-dir") ? args[args.indexOf("--from-dir") + 1] : "";
const sheetId = process.env.SHEET_ID || "";
const warnings = [];
const warn = (m) => { warnings.push(m); console.warn("⚠ " + m); };

const gids = { ...TAB_GIDS };
for (const pair of (process.env.SHEET_GIDS || "").split(",").filter(Boolean)) {
  const [k, v] = pair.split("=");
  if (k && v) gids[k.trim()] = Number(v);
}

async function readTab(tab) {
  if (fromDir) return readFileSync(join(fromDir, `${tab}.csv`), "utf8");
  // The export endpoint returns every cell as displayed (no per-column type guessing, unlike gviz).
  const url = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gids[tab]}`;
  const res = await fetch(url, { redirect: "follow" });
  const type = res.headers.get("content-type") || "";
  if (!res.ok || !type.includes("csv")) {
    throw new Error(`tab "${tab}": HTTP ${res.status} (${type || "no type"}). Is the sheet shared as "anyone with the link can view"?`);
  }
  return res.text();
}

/** Make sure each tab has the columns we expect (catches a wrong gid or a renamed header). */
function checkHeaders(tab, rows) {
  const have = new Set((rows[0] || []).map((h) => h.trim()));
  const required = TABS[tab].filter((h) => h !== "note");
  const missing = required.filter((h) => !have.has(h));
  if (missing.length) throw new Error(`tab "${tab}" is missing column(s): ${missing.join(", ")}`);
}

function annotate(msg) {
  // Shows up as a yellow warning on the GitHub Actions run, so a stale site is noticed.
  if (process.env.GITHUB_ACTIONS) console.log(`::warning title=Content sync::${msg}`);
}

/* ---------- images ---------- */

function driveId(v) {
  const m =
    v.match(/drive\.google\.com\/file\/d\/([\w-]{20,})/) ||
    v.match(/[?&]id=([\w-]{20,})/) ||
    v.match(/googleusercontent\.com\/d\/([\w-]{20,})/);
  return m ? m[1] : "";
}

const imageCache = new Map();

/** Resolve one sheet image cell to a file name under public/media, downloading if needed. */
async function resolveImage(value, where) {
  if (!value) return "";
  if (imageCache.has(value)) return imageCache.get(value);
  let result = "";
  const id = driveId(value);
  if (id || /^https?:\/\//.test(value)) {
    const name = `${DRIVE_DIR}/${id || createHash("sha1").update(value).digest("hex").slice(0, 16)}.jpg`;
    const dest = join(MEDIA, name);
    if (existsSync(dest)) result = name;
    else {
      const url = id ? `https://drive.google.com/uc?export=download&id=${id}` : value;
      try {
        const res = await fetch(url, { redirect: "follow" });
        const type = res.headers.get("content-type") || "";
        if (!res.ok || !type.startsWith("image/")) {
          throw new Error(`HTTP ${res.status}, ${type || "no type"} — is the file shared as "anyone with the link"?`);
        }
        const buf = Buffer.from(await res.arrayBuffer());
        mkdirSync(join(MEDIA, DRIVE_DIR), { recursive: true });
        await sharp(buf).rotate().resize({ width: MAX_PX, height: MAX_PX, fit: "inside", withoutEnlargement: true })
          .jpeg({ quality: 82, mozjpeg: true }).toFile(dest);
        result = name;
      } catch (e) {
        warn(`${where}: image not downloaded (${value}): ${e.message}`);
      }
    }
  } else {
    const local = value.replace(/^\/?(media\/)?/, "");
    if (existsSync(join(MEDIA, local))) result = local;
    else warn(`${where}: image "${value}" not found in public/media and is not a Drive link`);
  }
  imageCache.set(value, result);
  return result;
}

async function resolveList(cell, where) {
  const out = [];
  for (const v of splitList(cell)) {
    const r = await resolveImage(v, where);
    if (r) out.push(r);
  }
  return out;
}

/* ---------- tabs ---------- */

function pickFields(row, keys) {
  return Object.fromEntries(keys.map((k) => [k, row[k] ?? ""]));
}

async function build(tabs) {
  const settings = {};
  for (const r of tabs.settings) {
    if (!r.key) continue;
    settings[r.key] = { ar: r.value_ar || "", en: r.value_en || "" };
  }
  for (const k of ["whatsapp", "phone"]) {
    if (!settings[k]?.ar) throw new Error(`settings: "${k}" is empty — refusing to publish a site without it`);
  }

  const media = {};
  for (const r of tabs.media) {
    if (!r.slot) continue;
    media[r.slot] = {
      image: await resolveImage(r.image, `media/${r.slot}`),
      alt_ar: r.alt_ar, alt_en: r.alt_en, caption_ar: r.caption_ar, caption_en: r.caption_en,
    };
  }

  const products = [];
  const slugs = new Set();
  for (const [i, r] of tabs.products.entries()) {
    const where = `products row ${i + 2}`;
    const slug = (r.slug || "").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
    if (!slug || !r.name_ar) { warn(`${where}: skipped (slug and name_ar are required)`); continue; }
    if (slugs.has(slug)) { warn(`${where}: skipped (duplicate slug "${slug}")`); continue; }
    if (!CATEGORIES.includes(r.category)) { warn(`${where}: skipped (category must be one of ${CATEGORIES.join(", ")})`); continue; }
    const images = await resolveList(r.images, `${where} (${slug})`);
    if (!images.length) { warn(`${where}: skipped (${slug} has no usable image)`); continue; }
    slugs.add(slug);
    products.push({ ...pickFields(r, TABS.products), slug, images });
  }

  const projects = [];
  for (const [i, r] of tabs.projects.entries()) {
    const where = `projects row ${i + 2}`;
    if (!r.title_ar) { warn(`${where}: skipped (title_ar is required)`); continue; }
    if (!PROJECT_TAGS.includes(r.tag)) { warn(`${where}: skipped (tag must be one of ${PROJECT_TAGS.join(", ")})`); continue; }
    const images = await resolveList(r.images, where);
    if (!images.length) { warn(`${where}: skipped (no usable image)`); continue; }
    projects.push({ ...pickFields(r, TABS.projects), images });
  }

  const testimonials = [];
  for (const [i, r] of tabs.testimonials.entries()) {
    if (!r.quote_ar || !r.name_ar) { warn(`testimonials row ${i + 2}: skipped (quote_ar and name_ar are required)`); continue; }
    const t = pickFields(r, TABS.testimonials);
    t.photo = r.photo ? await resolveImage(r.photo, `testimonials row ${i + 2}`) : "";
    if (!t.photo) delete t.photo;
    testimonials.push(t);
  }

  const faq = tabs.faq.filter((r) => r.q_ar).map((r) => pickFields(r, TABS.faq));

  return { settings, media, products, projects, testimonials, faq };
}

async function main() {
  if (!fromDir && !sheetId) {
    console.log("sync: SHEET_ID not set — using the committed content/site-data.json");
    return;
  }
  let tabs;
  try {
    tabs = {};
    for (const tab of Object.keys(TABS)) {
      const rows = parseCsv(await readTab(tab));
      checkHeaders(tab, rows);
      tabs[tab] = rowsToObjects(rows);
    }
  } catch (e) {
    console.warn(`sync: could not read the sheet — keeping the committed content. ${e.message}`);
    annotate(`Sheet not read, site built from the saved snapshot. ${e.message}`);
    if (process.env.SYNC_STRICT) process.exit(1);
    return;
  }

  const data = await build(tabs);
  const previous = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : {};
  const out = {
    _source: { ...(previous._source || {}), sheet: fromDir ? `dir:${fromDir}` : sheetId, synced_at: new Date().toISOString() },
    ...data,
  };
  writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");
  if (warnings.length) annotate(`${warnings.length} row(s) skipped or images missing — see the build log.`);
  console.log(
    `sync: ${data.products.length} products, ${data.projects.length} projects, ` +
    `${data.testimonials.length} testimonials, ${data.faq.length} FAQ, ${Object.keys(data.media).length} media slots` +
    (warnings.length ? ` — ${warnings.length} warning(s)` : ""),
  );
}

main().catch((e) => {
  console.error("sync failed:", e.message);
  annotate(`Sync failed, site built from the saved snapshot. ${e.message}`);
  console.error("The committed content/site-data.json was left unchanged.");
  process.exit(process.env.SYNC_STRICT ? 1 : 0);
});
