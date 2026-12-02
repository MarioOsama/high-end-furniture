# High-End Furniture website: discovery decisions (2026-12-02)

Design source of truth: https://claude.ai/code/artifact/7a275590-83d2-4df6-a640-09953955611c
(12 artboards: Main, Products, Product, Projects, About, Warranty, Contact, Home-EN, Header, Footer, Mobile-Home, Mobile-Product + shared CSS asset 485d6ad3…)

| Topic | Decision |
|---|---|
| Stack | Next.js + TypeScript, built from scratch in `web-site/` (static export) |
| Hosting | GitHub Pages for testing, then Vercel for production |
| Repo | Create `high-end-furniture` (public) with `gh` and push |
| Forms (3) | Google Apps Script: write each request to a Google Sheet, save uploaded images to Drive, send an email with the details. Must work on both GH Pages and Vercel |
| Phones | Both numbers work for WhatsApp and calls. Main WhatsApp (buttons, float, "order like this") = 01105301582; call = 01105301542; footer shows both |
| Languages | Full site in Arabic (RTL, `/`) and English (LTR, `/en/...`). Claude translates, user reviews; all strings in one file |
| English home | Exact mirror of the Arabic home (incl. testimonials), not the separate Home-EN artboard |
| Products | One page per model (`/products/[slug]`) |
| Content source | One Google Sheet with tabs (products, projects, testimonials, settings), read at build time; rebuild via GitHub Action (manual + scheduled) |
| Images | Drive links in the sheet; downloaded and optimized at build time |
| Sheet + Drive setup | Claude creates them in the user's Drive via the connector (confirm before changing sharing to "anyone with link") |
| Missing content | Keep the bracketed placeholders visible; replaced automatically once filled in the sheet |
| Facebook | https://www.facebook.com/hieghtend/ (confirmed correct) |
| Logo | Use the design's SVG sofa mark (also favicon) |
| Analytics | None for now |
| Visual QA | Open the design in the user's Chrome and compare screenshots (desktop + mobile) |
| Future | A dashboard to manage site content will be built later: keep the data layer swappable |

## Implementation notes: small, deliberate differences from the design file

| Where | What the design file does | What the site does, and why |
|---|---|---|
| Buttons that are links (`a.btn-navy`, `a.btn-wa`) | `.he a{color:inherit}` outranks the button colour, so the label is dark on navy/green (for example "اطلب عرض سعر" on the product page is barely visible) | Labels are white, as the button styles intend (`.he :where(a)`) |
| Mobile, RTL | Scroll-reveal animations push elements off the edge, so the page can scroll sideways by ~40px | `html{overflow-x:clip}`: no sideways scrolling |
| Trust strip, 640–899px | 4 items in a 3-column grid leave one empty cell | 2 × 2 at those widths |
| Mobile artboards | Shown as static boards in the design tool | The site follows the design CSS's own breakpoints |
| Home hero | Single static photo (terracotta living corner) with a navy gradient | Same (the earlier 4-photo carousel was removed on 2026-12-02 at the user's request). The photo is the design's own asset, not a factory photo; swap it via the `hero` slot in the sheet's media tab |

## Content sheet

- Sheet: "High-End Furniture — محتوى الموقع" (id `1qt4JrEKWfWwLBY4ehsH-bD8Txegt9jY4H8Tvn3PuV5Y`), tabs settings / media / products / projects / testimonials / faq; all cells formatted as plain text.
- Images folder: "High-End Furniture — صور الموقع" (id `1n41ZfvBO4XOKU4awUr9waCEfRHfJh16L`).
- Sharing "Anyone with the link — Viewer" approved by the user on 2026-12-02; the Drive connector can't set it, so the user sets it in Drive.
- Leads (customer data) go to a separate private sheet created by `apps-script/Code.gs` → `setup()`.

## Lead intake (Apps Script)

- Project "High-End Furniture Leads" in the owner's Google account, deployed 2026-12-02 as a Web app (Execute as: Me, Who has access: Anyone), deployment "Website lead intake v1".
- Its `/exec` URL is in the content sheet → settings → `form_endpoint`, so both languages post to it.
- `NOTIFY_EMAIL` is set only in the deployed copy; the repo copy keeps it empty on purpose (public repo).
- After editing the script: Deploy → Manage deployments → Edit → Version: New version (keeps the same URL).
