# SEO setup — Waste Care Links

## 1. Domain (sirf ek jagah)
`src/config/site.js` → `SITE_URL`. Canonical, og:url, sitemap, robots, JSON-LD sab yahin se bante hain.
Domain badalne ke baad: `npm run seo:generate` (public/ files refresh) — build me bhi ye automatically hota hai.

## 2. Page ka SEO data
`src/config/seoPages.js` — har page ka title (50–60), description (150–160), focus keywords (2–3), meta keywords (20–25).
Edit karne ke baad `npm run seo:check` chalao (validate karta hai).

## 3. Build ke baad kya banta hai
`npm run build` → `dist/` me har page ki apni static HTML (`about.html`, `services/paper-shredding.html` ...),
`sitemap.xml`, `robots.txt`, `site.webmanifest`, `browserconfig.xml`.
Blog articles tab include hote hain jab build ke time `VITE_API_URL` backend reachable ho.

## 4. Files
- `public/`: favicon.ico, favicon.svg, favicon-*.png, icon-*.png, icon-maskable-*.png, apple-touch-icon*.png,
  mstile-150x150.png, og-image.jpg (1200x630), og-image.png, logo.png, site.webmanifest, browserconfig.xml, robots.txt, sitemap.xml
- `src/config/{site,seoPages,seo}.js`, `src/components/SEO.jsx`, `vite-seo-plugin.js`, `scripts/`
