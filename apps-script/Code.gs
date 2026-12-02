/**
 * High-End Furniture — lead intake (Google Apps Script web app).
 *
 * Receives the website's forms (home mini form + quote form), then:
 *   1. appends a row to a PRIVATE "leads" spreadsheet (not the public content sheet),
 *   2. saves any uploaded photos into a PRIVATE Drive folder (one sub-folder per request),
 *   3. emails a notification to NOTIFY_EMAIL.
 *
 * Setup (once) — see apps-script/README.md:
 *   - paste this file into a new Apps Script project,
 *   - set NOTIFY_EMAIL below,
 *   - run setup() once and approve the permissions,
 *   - Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone,
 *   - put the /exec URL in the content sheet's settings tab (form_endpoint).
 */

const NOTIFY_EMAIL = ""; // ← the inbox that should receive new requests, e.g. "sales@example.com"
const LEADS_SHEET_NAME = "High-End Furniture — Leads";
const UPLOADS_FOLDER_NAME = "High-End Furniture — Lead photos";
const MAX_FILES = 6;
const MAX_FILE_BYTES = 4 * 1024 * 1024; // per photo, after the browser has compressed it
const RATE_LIMIT = 5; // requests per phone number…
const RATE_WINDOW_SECONDS = 10 * 60; // …per 10 minutes

const HEADERS = [
  "Received at", "Form", "Language", "Name", "Mobile", "Governorate", "Email",
  "Client type", "Needs", "Details", "Photos", "Page",
];

/** Run once from the editor: creates the private sheet + folder and remembers their ids. */
function setup() {
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty("LEADS_SHEET_ID")) {
    const ss = SpreadsheetApp.create(LEADS_SHEET_NAME);
    const sh = ss.getSheets()[0];
    sh.setName("Leads");
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    props.setProperty("LEADS_SHEET_ID", ss.getId());
  }
  if (!props.getProperty("UPLOADS_FOLDER_ID")) {
    props.setProperty("UPLOADS_FOLDER_ID", DriveApp.createFolder(UPLOADS_FOLDER_NAME).getId());
  }
  // Touch MailApp so the email permission is requested during setup, not on the first lead.
  MailApp.getRemainingDailyQuota();
  Logger.log("Leads sheet: https://docs.google.com/spreadsheets/d/" + props.getProperty("LEADS_SHEET_ID"));
  Logger.log("Photos folder: https://drive.google.com/drive/folders/" + props.getProperty("UPLOADS_FOLDER_ID"));
}

function doPost(e) {
  try {
    const lead = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    // Honeypot: bots fill the hidden "website" field. Pretend success, store nothing.
    if (lead.website) return json_({ ok: true });

    const name = clean_(lead.name, 120);
    const phone = String(lead.phone || "").trim().slice(0, 30); // stored as text below ("'" prefix)
    const governorate = clean_(lead.governorate, 60);
    const digits = phone.replace(/\D/g, "");
    if (!name || digits.length < 10 || digits.length > 15 || !governorate) {
      return json_({ ok: false, error: "invalid" });
    }

    // Simple per-phone rate limit.
    const cache = CacheService.getScriptCache();
    const key = "rl_" + digits;
    const count = Number(cache.get(key) || 0);
    if (count >= RATE_LIMIT) return json_({ ok: false, error: "rate_limited" });
    cache.put(key, String(count + 1), RATE_WINDOW_SECONDS);

    const props = PropertiesService.getScriptProperties();
    const sheetId = props.getProperty("LEADS_SHEET_ID");
    const folderId = props.getProperty("UPLOADS_FOLDER_ID");
    if (!sheetId || !folderId) throw new Error("Run setup() first.");

    const receivedAt = new Date();
    const photosUrl = savePhotos_(lead.files, folderId, receivedAt, name);

    const row = [
      receivedAt,
      lead.form === "quote" ? "Quote form" : "Home form",
      lead.locale === "en" ? "EN" : "AR",
      name,
      "'" + phone, // keep the leading 0
      governorate,
      clean_(lead.email, 120),
      clean_(lead.who, 80),
      Array.isArray(lead.needs) ? lead.needs.map((n) => clean_(n, 60)).join("، ") : "",
      clean_(lead.notes, 3000),
      photosUrl,
      clean_(lead.page, 200),
    ];

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      SpreadsheetApp.openById(sheetId).getSheets()[0].appendRow(row);
    } finally {
      lock.releaseLock();
    }

    notify_(row, sheetId);
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: "server" });
  }
}

/** Lets you open the /exec URL in a browser to check the deployment is live. */
function doGet() {
  return json_({ ok: true, service: "high-end-furniture-leads" });
}

function savePhotos_(files, folderId, when, name) {
  if (!Array.isArray(files) || !files.length) return "";
  const parent = DriveApp.getFolderById(folderId);
  const stamp = Utilities.formatDate(when, "Africa/Cairo", "yyyy-MM-dd HH:mm");
  const folder = parent.createFolder(stamp + " — " + name);
  files.slice(0, MAX_FILES).forEach((f, i) => {
    if (!f || typeof f.data !== "string") return;
    const bytes = Utilities.base64Decode(f.data);
    if (bytes.length > MAX_FILE_BYTES) return;
    const type = /^image\/(jpeg|png|webp)$/.test(f.type) ? f.type : "image/jpeg";
    const fileName = clean_(f.name, 80) || "photo-" + (i + 1) + ".jpg";
    folder.createFile(Utilities.newBlob(bytes, type, fileName));
  });
  return folder.getUrl();
}

function notify_(row, sheetId) {
  if (!NOTIFY_EMAIL) return;
  const labels = HEADERS;
  const lines = labels
    .map((label, i) => {
      const v = i === 0 ? Utilities.formatDate(row[0], "Africa/Cairo", "yyyy-MM-dd HH:mm") : String(row[i]).replace(/^'/, "");
      return v ? "<tr><td style='padding:4px 12px 4px 0;color:#5B5750'>" + label + "</td><td style='padding:4px 0'><b>" + escape_(v) + "</b></td></tr>" : "";
    })
    .join("");
  const sheetUrl = "https://docs.google.com/spreadsheets/d/" + sheetId;
  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: "طلب جديد من الموقع — " + row[3] + " (" + String(row[4]).replace(/^'/, "") + ")",
    htmlBody:
      "<div style='font-family:Arial,sans-serif;font-size:14px'>" +
      "<h2 style='color:#16203A'>طلب جديد من موقع High-End Furniture</h2>" +
      "<table>" + lines + "</table>" +
      "<p><a href='" + sheetUrl + "'>افتح شيت الطلبات</a></p></div>",
  });
}

function clean_(v, max) {
  if (v === undefined || v === null) return "";
  let s = String(v).trim().slice(0, max);
  // Stop spreadsheet formula injection (=, +, -, @ at the start of a cell).
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function escape_(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
