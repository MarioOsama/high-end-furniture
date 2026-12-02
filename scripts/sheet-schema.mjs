/*
 * The Google Sheet layout, shared by sync-content.mjs (sheet → JSON) and
 * export-csv.mjs (JSON → CSV, used to seed the sheet). One tab per key.
 * List cells (images) take one entry per line, or entries separated by commas.
 */

export const TABS = {
  settings: ["key", "value_ar", "value_en", "note"],
  media: ["slot", "image", "alt_ar", "alt_en", "caption_ar", "caption_en", "note"],
  products: [
    "slug", "category", "name_ar", "name_en", "type_ar", "type_en", "images", "code",
    "description_ar", "description_en", "frame_ar", "frame_en",
  ],
  projects: ["title_ar", "title_en", "tag", "location_ar", "location_en", "images"],
  testimonials: ["quote_ar", "quote_en", "name_ar", "name_en", "detail_ar", "detail_en", "photo"],
  faq: ["q_ar", "a_ar", "q_en", "a_en"],
};

/** Tab ids (gid) in the content sheet. Override with SHEET_GIDS="settings=0,media=123,…" if the sheet is rebuilt. */
export const TAB_GIDS = { settings: 0, media: 1, products: 2, projects: 3, testimonials: 4, faq: 5 };

export const CATEGORIES =["bed", "living", "dining"];
export const PROJECT_TAGS = ["living", "bed", "dining", "wardrobe"];

/** Short help shown in the sheet's "note" column for each setting. */
export const SETTING_NOTES = {
  whatsapp: "رقم الواتساب بالصيغة الدولية بدون + (مثال 2011…)",
  whatsapp_display: "الرقم زي ما يظهر في الموقع",
  phone: "رقم الاتصال بالصيغة الدولية بدون +",
  phone_display: "الرقم زي ما يظهر في الموقع",
  address: "العنوان",
  hours: "مواعيد العمل (فاضي = يظهر [مواعيد العمل])",
  map_url: "لينك جوجل ماب للمكان بالظبط",
  facebook: "لينك صفحة فيسبوك",
  form_endpoint: "لينك Apps Script (/exec) لاستقبال الطلبات",
  story: "قصة المصنع (صفحة من نحن)",
  timeline_1_year: "سنة البداية",
  timeline_1_text: "وصف البداية",
  timeline_2_year: "سنة محطة مهمة",
  timeline_2_text: "وصف المحطة",
  warranty_coverage: "الضمان بيغطي إيه بالظبط",
};

/** RFC 4180 CSV parser (quotes, escaped quotes, newlines inside cells). */
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') {
        if (text[i + 1] === '"') { cell += '"'; i++; } else q = false;
      } else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

export function toCsv(rows) {
  return rows
    .map((r) => r.map((v) => {
      const s = v == null ? "" : String(v);
      return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(","))
    .join("\r\n") + "\r\n";
}

/** Turn CSV rows (first row = headers) into objects keyed by header. Blank rows are dropped. */
export function rowsToObjects(rows) {
  if (!rows.length) return [];
  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1)
    .filter((r) => r.some((v) => v.trim() !== ""))
    .map((r) => Object.fromEntries(headers.map((h, i) => [h, (r[i] ?? "").trim()])));
}

export function splitList(v) {
  return String(v || "").split(/[\n,]+/).map((s) => s.trim()).filter(Boolean);
}
