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
