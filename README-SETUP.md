# NeatDriveLab — Launch & Setup Guide (Tanglish)

Idhu **100% static, zero-build** website (`HTML + CSS + JS`) — GitHub + Cloudflare Workers Static Assets-la **₹0 free hosting** ready!

## Step 1: Cloudflare Workers Static Assets Free Hosting Connect Pannunga (3 mins)
1. Cloudflare dashboard open pannunga → **Workers & Pages → Create → Import a repository**.
2. GitHub repo `ibrahimchisty/neatdrivelab` select pannunga.
3. Build command: **empty** (static site, no build needed).
4. `wrangler.jsonc` already ready (`"html_handling": "auto-trailing-slash"`, extensionless clean URLs HTTP 200!).
5. Deploy mudinjadhum kidaikkura live URL-ai (e.g. `https://neatdrivelab.<account>.workers.dev`) note pannikonga.

## Step 2: Placeholder Details Update Pannunga (1 min)
Orey file: **`data/config.js`**
- `amazonTag`: Replace `"YOUR-NEW-TAG-20"` with your real Amazon.com US tracking ID (e.g. `"neatdrivelab-20"`).
  *(Note: `YOUR-` prefix irukkura varai, `app.js` fake tag append pannaadhu!)*
- `contactEmail`: Replace `"hello@neatdrivelab.com"` with your real email.
- `siteUrl`: Update with your exact Cloudflare `*.workers.dev` URL (or future custom `.com` domain), then sync `canonical` / `sitemap.xml` / `robots.txt` / `pinterest-feed.xml` / `pinterest-bulk-upload.csv`.

## Step 3: Real `link.amazon` Product Articles Add Pannunga
- Ungalukku Amazon.com US SiteStripe-la irundhu oru `link.amazon` URL kidaichadhum, indha chat-la send pannunga!
- Workflow automatically:
  1. Exact URL resolve panni tracking tag verify pannum
  2. Verified specs/dimensions mattum extract pannum (zero fake ratings or prices!)
  3. 4:3 editorial product photo + 1000×1500 vertical Pinterest pin generate pannum
  4. 1,500–1,900 word guide + TOC + comparison table + Pros/Cons + checklist + 5 FAQs + JSON-LD add pannum
  5. `pinterest-feed.xml` (exact byte length!), `pinterest-bulk-upload.csv`, `sitemap.xml` update pannum
  6. Validate panni `main`-la push pannum!

## Step 4: Pinterest Claim & Auto-Publish
1. Pinterest Business profile DP: `assets/neatdrivelab-pinterest-dp.png` (800×800 circle-safe PNG).
2. RSS Auto-Publish feed URL: `https://<your-live-domain>/pinterest-feed.xml`
3. Manual bulk CSV upload file: `pinterest-bulk-upload.csv` (exact 8 official Pinterest headers).

## Step 5: Mandatory Per-Article SEO Checklist (Every New Guide: 90–100/100)
Every future NeatDriveLab article (product guide OR pure informational/comparison guide) MUST pass all of these before pushing to `main`:
- **Word count:** `1,500–1,900` prose words (excluding nav/header/figure/footer).
- **`<title>` tag:** `35–65` characters, ending `| NeatDriveLab` (zero SERP truncation).
- **`meta description`:** `125–160` characters, clear benefit + fitment/scope.
- **Internal links (in body, excluding nav/footer):** `4+` outgoing `/guides/...` links **and** cross-link back from `2–3` related existing guides so every guide keeps `3+` incoming links (zero orphan pages).
- **External authority links:** `2–3` live HTTP-200 non-competing sources (`rel="noopener"`), e.g., AAA, EPA Safer Choice, manufacturer/safety guides.
- **Structure:** Single `<h1>`, `5+` `<h2>` sections, numbered clickable TOC, comparison table, Pros & Cons, interactive `data-checklist`, `5` FAQ accordions.
- **Schemas & Meta:** Extensionless canonical, OG + Twitter Card tags, valid `Article` + `BreadcrumbList` + `FAQPage` JSON-LD (FAQ text matching HTML).
- **Policy & Hygiene:** Zero `$`, zero stray `*`, zero hardcoded dollar prices, zero fake ratings/test claims; preserve `link.amazon`/`amzn.to` verbatim (`rel="nofollow sponsored noopener" target="_blank"`, NEVER append `?tag=`).
- **Media & Automation:** Warm editorial 4:3 image (`1152×864`) + visually inspected `1000×1500` JPEG pin; sync `data/products.js`, `index.html` counts, `sitemap.xml`, `pinterest-feed.xml` (exact disk byte length!), and `pinterest-bulk-upload.csv`.
- **Verification:** `node --check`, JSON-LD/XML/CSV validation, push to `main`, and verify live HTTP `200` for normal + `Pinterestbot/1.0` UA.

