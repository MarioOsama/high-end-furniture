# High-End Furniture — website

Static bilingual site (Arabic RTL at `/`, English LTR at `/en/`) built with Next.js 16 + TypeScript,
exported as plain HTML (`output: "export"`). Design source of truth and all product decisions:
[DECISIONS.md](DECISIONS.md).

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static site in out/
```

Node 20.9+ is required.

## Where things live

| Path | What |
|---|---|
| `src/app/(ar)/…`, `src/app/(en)/en/…` | Routes (thin wrappers) for each language |
| `src/views/` | One component per page, shared by both languages |
| `src/components/` | Header, footer, forms, gallery, lightbox, … |
| `src/lib/i18n.ts` | Every fixed UI string, Arabic + English |
| `src/lib/content.ts` | The only module that reads content (swap it for the future dashboard API) |
| `src/app/globals.css` | The design's CSS, ported as-is, plus a small "site additions" block at the end |
| `content/site-data.json` | Content snapshot (generated from the Google Sheet — don't hand-edit once the sheet is live) |
| `public/media/` | Optimised images; `public/media/drive/` is filled by the sync from Drive links |
| `scripts/` | Sheet sync + CSV export |
| `apps-script/` | Google Apps Script that receives the forms ([setup guide](apps-script/README.md)) |

## Content: Google Sheet → site

Products, projects, testimonials, FAQ, page photos and settings (phones, address, hours, form endpoint, …)
come from one Google Sheet with the tabs `settings`, `media`, `products`, `projects`, `testimonials`, `faq`.

- `npm run sync` (also runs automatically before every `npm run build`) reads the sheet when `SHEET_ID`
  is set, downloads Drive images, resizes them, and rewrites `content/site-data.json`.
- The sheet and the Drive images must be shared as **"Anyone with the link — Viewer"**.
- Image cells take a Drive link (`https://drive.google.com/file/d/…`) or a file name already in `public/media/`.
  Several images: one per line.
- Bad rows (unknown category, no image, duplicate slug…) are skipped with a warning; if the sheet can't be read
  at all, the committed snapshot is used, so a sheet problem never takes the site down.
- `npm run export-csv` writes the current snapshot as one CSV per tab (handy to rebuild the sheet).

```bash
SHEET_ID=<the id from the sheet URL> npm run sync
```

Any text still shown in [brackets] on the site is a placeholder for missing business information; it disappears
as soon as the matching cell is filled in the sheet.

## Forms

Both forms POST to a Google Apps Script web app (`settings → form_endpoint` in the sheet). It saves the request to a
private leads sheet, stores uploaded photos in a private Drive folder and emails a notification.
Setup: [apps-script/README.md](apps-script/README.md). If no endpoint is set, the forms fall back to opening WhatsApp
with the request pre-filled.

## Deploy

### GitHub Pages (testing)

`.github/workflows/deploy.yml` builds and publishes on every push to `main`, from **Actions → Run workflow**,
and daily at 03:00 Cairo time (so sheet edits go live on their own).

To publish sheet edits right away, use **Actions → Deploy to GitHub Pages → Run workflow**. Don't use "Re-run" on an
older run: it would rebuild that run's older code. The workflow now refuses to deploy anything but the latest commit on `main`.

One-time settings in the GitHub repo:
- **Settings → Pages → Source: GitHub Actions**
- **Settings → Secrets and variables → Actions → Variables → `SHEET_ID`** = the content sheet id

### Vercel (production)

Import the repo in Vercel (framework: Next.js) and add the environment variables:

| Variable | Value |
|---|---|
| `SHEET_ID` | content sheet id |
| `NEXT_PUBLIC_SITE_URL` | the final domain, e.g. `https://example.com` (used for canonical / hreflang links) |

Leave `NEXT_PUBLIC_BASE_PATH` unset on Vercel. To refresh content on a schedule there, create a Deploy Hook in
Vercel and call it from a cron (or keep using the "Run workflow" button on GitHub Pages for previews).
