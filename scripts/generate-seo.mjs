// Writes public/sitemap.xml, robots.txt, site.webmanifest, browserconfig.xml from src/config/site.js
// Usage: npm run seo:generate
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSitemap, buildRobots, buildManifest, buildBrowserconfig, SITE } from '../src/config/seo.js';

const pub = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public');
fs.writeFileSync(path.join(pub, 'sitemap.xml'), buildSitemap());
fs.writeFileSync(path.join(pub, 'robots.txt'), buildRobots());
fs.writeFileSync(path.join(pub, 'site.webmanifest'), JSON.stringify(buildManifest(), null, 2) + '\n');
fs.writeFileSync(path.join(pub, 'browserconfig.xml'), buildBrowserconfig());
console.log('SEO files written to public/ for', SITE.url);
