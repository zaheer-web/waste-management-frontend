// Vite plugin: static SEO for every page.
//  • injects SEO tags into index.html (dev + build)
//  • after build: writes dist/<route>.html for every page with its OWN title / description /
//    keywords / canonical / Open Graph / Twitter / JSON-LD  (so WhatsApp, Facebook, X, LinkedIn,
//    Google, Bing and every other bot that does NOT run JavaScript can read them)
//  • writes dist/sitemap.xml, dist/robots.txt, dist/site.webmanifest, dist/browserconfig.xml
//  • blog articles are included when the API (VITE_API_URL) is reachable at build time
import fs from 'node:fs';
import path from 'node:path';
import { loadEnv } from 'vite';
import {
  SITE, absUrl, buildSeo, headTags, tagsToHtml, fallbackBodyHtml, listIndexablePages,
  buildSitemap, buildRobots, buildManifest, buildBrowserconfig, blogSeoInput,
} from './src/config/seo.js';

const START = '<!--seo:start-->';
const END = '<!--seo:end-->';
const BSTART = '<!--seo-body:start-->';
const BEND = '<!--seo-body:end-->';

const headBlock = (seo) => `${START}\n    ${tagsToHtml(headTags(seo))}\n    ${END}`;
const bodyBlock = (seo) => `${BSTART}${fallbackBodyHtml(seo)}${BEND}`;

function applySeo(html, seo) {
  return html
    .replace(new RegExp(`${START}[\\s\\S]*?${END}`), () => headBlock(seo))
    .replace(new RegExp(`${BSTART}[\\s\\S]*?${BEND}`), () => bodyBlock(seo));
}

async function fetchBlogs(apiUrl) {
  if (!apiUrl || /localhost|127\.0\.0\.1/.test(apiUrl)) return [];
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    const res = await fetch(`${apiUrl.replace(/\/$/, '')}/blogs?limit=200`, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    return Array.isArray(json.data) ? json.data : [];
  } catch (e) {
    console.warn(`[seo] Blog API not reachable at build time (${e.message}). Blog posts skipped in sitemap/static HTML.`);
    return [];
  }
}

const imageUrlFor = (value, apiUrl) => {
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  const origin = String(apiUrl || '').replace(/\/$/, '').replace(/\/api$/, '');
  return origin ? `${origin}/${value.replace(/^\//, '')}` : '';
};

export default function seoPlugin() {
  let config;
  let env = {};
  return {
    name: 'waste-care-links-seo',

    configResolved(c) {
      config = c;
      env = loadEnv(c.mode, c.root, '');
    },

    transformIndexHtml(html) {
      const home = buildSeo({ page: 'home' });
      if (html.includes(START)) return applySeo(html, home);
      return html.replace('<!--seo-head-->', headBlock(home)).replace('<!--seo-body-->', bodyBlock(home));
    },

    async closeBundle() {
      if (config.command !== 'build' || config.build.ssr) return;
      const outDir = path.resolve(config.root, config.build.outDir);
      const indexPath = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;
      const template = fs.readFileSync(indexPath, 'utf8');
      const write = (rel, content) => {
        const file = path.join(outDir, rel);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, content);
      };

      // 1) static pages
      let count = 0;
      for (const page of listIndexablePages()) {
        if (page.path === '/') continue;
        write(`${page.path.replace(/^\//, '')}.html`, applySeo(template, buildSeo({ page: page.key })));
        count++;
      }

      // 2) blog articles (optional, needs reachable API)
      const apiUrl = env.VITE_API_URL || '';
      const posts = await fetchBlogs(apiUrl);
      const extraUrls = [];
      for (const post of posts) {
        if (!post.slug) continue;
        const cover = imageUrlFor(post.coverImage, apiUrl);
        const input = blogSeoInput(post, { cover, slug: post.slug });
        const seo = buildSeo(input);
        write(`blog/${post.slug}.html`, applySeo(template, seo));
        if (!seo.robots.startsWith('noindex')) {
          extraUrls.push({ loc: absUrl(`/blog/${post.slug}`), lastmod: post.updatedAt || post.publishedAt || post.createdAt, title: seo.title, image: cover || undefined });
        }
        count++;
      }

      // 3) sitemap, robots, manifest, browserconfig
      write('sitemap.xml', buildSitemap({ extraUrls }));
      write('robots.txt', buildRobots());
      write('site.webmanifest', JSON.stringify(buildManifest(), null, 2) + '\n');
      write('browserconfig.xml', buildBrowserconfig());

      // 4) home page (index.html) already carries the home SEO via transformIndexHtml
      console.log(`\n[seo] ${count} static pages + sitemap.xml + robots.txt written for ${SITE.url}`);
    },
  };
}
