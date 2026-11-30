// Writes public/sitemap.xml, robots.txt, site.webmanifest, browserconfig.xml from src/config/site.js
// Usage: npm run seo:generate
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSitemap, buildRobots, buildManifest, buildBrowserconfig, SITE, buildSeo, headTags, tagsToHtml, fallbackBodyHtml } from '../src/config/seo.js';

const pub = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public');
fs.writeFileSync(path.join(pub, 'sitemap.xml'), buildSitemap());
fs.writeFileSync(path.join(pub, 'robots.txt'), buildRobots());
fs.writeFileSync(path.join(pub, 'site.webmanifest'), JSON.stringify(buildManifest(), null, 2) + '\n');
fs.writeFileSync(path.join(pub, 'browserconfig.xml'), buildBrowserconfig());
console.log('SEO files written to public/ for', SITE.url);

// bake home-page SEO into index.html (between markers) so even a plain static deploy has og/twitter/title tags
const idx = path.resolve(pub, '../index.html');
let html = fs.readFileSync(idx, 'utf8');
const home = buildSeo({ page: 'home' });
const head = `<!--seo:start-->\n    ${tagsToHtml(headTags(home))}\n    <!--seo:end-->`;
const body = `<!--seo-body:start-->${fallbackBodyHtml(home)}<!--seo-body:end-->`;
html = html.includes('<!--seo:start-->')
  ? html.replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, () => head).replace(/<!--seo-body:start-->[\s\S]*?<!--seo-body:end-->/, () => body)
  : html.replace('<!--seo-head-->', head).replace('<!--seo-body-->', body);
fs.writeFileSync(idx, html);
console.log('Home SEO baked into index.html');
