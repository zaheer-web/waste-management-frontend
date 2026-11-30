// ============================================================
//  SEO engine — pure JS (no React / no browser APIs) so the same
//  code runs in the browser (SEO.jsx) and in Node (vite build plugin
//  that writes static HTML, sitemap.xml and robots.txt).
// ============================================================
import { SITE } from './site.js';
import { PAGES, SERVICE_PAGES } from './seoPages.js';

export { SITE, PAGES, SERVICE_PAGES };

export const MIN_KEYWORDS = 20;
export const MAX_KEYWORDS = 25;

export const ROBOTS_INDEX = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
export const ROBOTS_NOINDEX = 'noindex, nofollow, noarchive';

const GENERIC_KEYWORDS = [
  'Waste Care Links', 'waste management in Delhi', 'paper shredding services', 'confidential paper destruction',
  'data destruction services', 'recycling services in Delhi', 'scrap trading in Delhi', 'paper recycling',
  'plastic recycling', 'e-waste recycling', 'battery recycling', 'industrial scrap recycling',
  'secure document shredding', 'scrap dealer in Gazipur', 'IFC Paper Market Gazipur', 'responsible waste management',
  'resource recovery', 'recyclable scrap buyers', 'office paper shredding', 'business waste solutions',
];

// ---------------- helpers ----------------
export const absUrl = (p = '/') => {
  if (/^https?:\/\//i.test(p)) return p;
  return SITE.url + (p.startsWith('/') ? p : `/${p}`);
};

export const normalizePath = (p = '/') => {
  const clean = String(p).split(/[?#]/)[0].replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
};

export function uniqueKeywords(list = [], { pad = true } = {}) {
  const seen = new Set();
  const out = [];
  const push = (k) => {
    const v = String(k || '').trim();
    const key = v.toLowerCase();
    if (v && !seen.has(key)) { seen.add(key); out.push(v); }
  };
  list.forEach(push);
  if (pad && out.length < MIN_KEYWORDS) GENERIC_KEYWORDS.forEach((k) => out.length < MIN_KEYWORDS && push(k));
  return out.slice(0, MAX_KEYWORDS);
}

// ---------------- page registry ----------------
export function getPage(key) {
  if (PAGES[key]) return { key, ...PAGES[key] };
  if (key && key.startsWith('service:')) {
    const slug = key.slice(8);
    const s = SERVICE_PAGES[slug];
    if (s) {
      return {
        key, slug, ...s,
        path: `/services/${slug}`,
        h1: s.name,
        type: 'WebPage',
        priority: '0.8',
        changefreq: 'monthly',
        isService: true,
        crumbs: [{ name: 'Services', path: '/services' }],
      };
    }
  }
  return null;
}

export function listIndexablePages() {
  const pages = Object.keys(PAGES).map(getPage);
  Object.keys(SERVICE_PAGES).forEach((slug) => pages.push(getPage(`service:${slug}`)));
  return pages;
}

// pathname -> page key (used by <RouteSEO/>)
export function resolvePageKey(pathname) {
  const p = normalizePath(pathname);
  for (const [key, page] of Object.entries(PAGES)) if (page.path === p) return key;
  const m = p.match(/^\/services\/([^/]+)$/);
  if (m && SERVICE_PAGES[m[1]]) return `service:${m[1]}`;
  if (p === '/admin' || p.startsWith('/admin/')) return 'admin';
  return 'notfound';
}

// ---------------- JSON-LD ----------------
function organizationNode() {
  const a = SITE.address;
  const node = {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    legalName: SITE.legalName,
    alternateName: `${SITE.name} – ${SITE.tagline}`,
    url: `${SITE.url}/`,
    logo: { '@type': 'ImageObject', url: absUrl(SITE.logo.path), width: SITE.logo.width, height: SITE.logo.height },
    image: absUrl(SITE.ogImage.path),
    description:
      'Waste Care Links provides secure paper shredding, confidential paper destruction, recycling and scrap trading services for businesses in Delhi.',
    email: SITE.contact.email,
    telephone: SITE.contact.phone,
    address: { '@type': 'PostalAddress', ...a },
    areaServed: { '@type': 'City', name: 'Delhi' },
    contactPoint: [{
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: SITE.contact.phone,
      email: SITE.contact.email,
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    }],
  };
  if (SITE.social?.length) node.sameAs = SITE.social;
  return node;
}

function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: `${SITE.url}/`,
    name: SITE.name,
    description: 'Paper shredding, data destruction, recycling and scrap trading services in Delhi.',
    inLanguage: SITE.language,
    publisher: { '@id': `${SITE.url}/#organization` },
  };
}

function breadcrumbNode(canonical, crumbs) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonical}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absUrl(c.path),
    })),
  };
}

function buildSchema(seo) {
  const { canonical, title, description, image, pageType = 'WebPage', crumbs = [], extra = [] } = seo;
  const graph = [organizationNode(), websiteNode()];
  const page = {
    '@type': pageType,
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: title,
    description,
    inLanguage: SITE.language,
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': `${SITE.url}/#organization` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: image.url,
      ...(image.width ? { width: image.width, height: image.height } : {}),
    },
  };
  if (crumbs.length > 1) page.breadcrumb = { '@id': `${canonical}#breadcrumb` };
  graph.push(page);
  if (crumbs.length > 1) graph.push(breadcrumbNode(canonical, crumbs));
  extra.forEach((n) => graph.push(n));
  return { '@context': 'https://schema.org', '@graph': graph };
}

// ---------------- main builder ----------------
// input: { page: 'home' | 'service:slug' | 'admin' | 'notfound' }  OR  custom fields
export function buildSeo(input = {}) {
  let base = {};
  if (input.page) {
    if (input.page === 'admin') {
      base = { title: 'Admin Panel | Waste Care Links', description: 'Private admin area of Waste Care Links.', robots: ROBOTS_NOINDEX, noSchema: true, path: '/admin' };
    } else if (input.page === 'notfound') {
      base = { title: 'Page Not Found | Waste Care Links', description: 'The page you are looking for could not be found. Explore Waste Care Links services or contact our team.', robots: 'noindex, follow', noSchema: true, path: '/' };
    } else {
      const pg = getPage(input.page);
      if (!pg) return buildSeo({ page: 'notfound' });
      base = pg;
    }
  }
  const s = { ...base, ...Object.fromEntries(Object.entries(input).filter(([k, v]) => k !== 'page' && v !== undefined && v !== null && v !== '')) };

  const path = s.path || '/';
  const canonical = s.canonical ? absUrl(s.canonical) : absUrl(path === '/' ? '/' : normalizePath(path));
  const title = s.title;
  const description = s.description;
  const robots = s.robots || ROBOTS_INDEX;

  const defaultImg = {
    url: absUrl(SITE.ogImage.path),
    width: SITE.ogImage.width,
    height: SITE.ogImage.height,
    type: SITE.ogImage.type,
    alt: SITE.ogImage.alt,
  };
  let image = defaultImg;
  if (s.image) {
    const isDefault = absUrl(s.image) === defaultImg.url;
    image = isDefault ? defaultImg : { url: absUrl(s.image), width: s.imageWidth, height: s.imageHeight, type: s.imageType, alt: s.imageAlt || title };
  }

  const keywords = uniqueKeywords([...(s.focus || []), ...(s.keywords || [])]);

  const crumbs = s.crumbs
    ? [{ name: 'Home', path: '/' }, ...s.crumbs, { name: s.name || title, path: canonical }]
    : s.path && s.path !== '/' && s.name
    ? [{ name: 'Home', path: '/' }, { name: s.name, path: s.path }]
    : [];

  const extra = [...(s.schemaExtra || [])];
  if (s.isService) {
    extra.push({
      '@type': 'Service',
      '@id': `${canonical}#service`,
      name: s.name,
      serviceType: s.serviceType,
      description,
      url: canonical,
      image: image.url,
      provider: { '@id': `${SITE.url}/#organization` },
      areaServed: { '@type': 'City', name: 'Delhi' },
    });
  }
  if (s.key === 'services') {
    const slugs = Object.keys(SERVICE_PAGES);
    extra.push({
      '@type': 'ItemList',
      '@id': `${canonical}#services`,
      name: 'Waste Care Links services',
      itemListElement: slugs.map((slug, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: SERVICE_PAGES[slug].name,
        url: absUrl(`/services/${slug}`),
      })),
    });
  }
  if (s.key === 'blog') {
    extra.push({ '@type': 'Blog', '@id': `${canonical}#blog`, name: 'Waste Care Links Blog', url: canonical, publisher: { '@id': `${SITE.url}/#organization` } });
  }

  const seo = {
    key: s.key,
    path,
    canonical,
    title,
    description,
    keywords,
    focus: s.focus || [],
    robots,
    image,
    ogType: s.ogType || 'website',
    ogTitle: s.ogTitle || title,
    ogDescription: s.ogDescription || description,
    article: s.article || null,
    pageType: s.type || 'WebPage',
    crumbs,
    h1: s.h1 || s.name || title,
    noSchema: !!s.noSchema,
    extra,
  };
  seo.schema = seo.noSchema || robots.startsWith('noindex') ? null : buildSchema(seo);
  return seo;
}

// ---------------- Blog helper (shared by BlogDetail.jsx & build plugin) ----------------
export function blogSeoInput(post, { cover = '', slug } = {}) {
  const title = post.seo?.metaTitle || post.title;
  const description = post.seo?.metaDescription || post.excerpt || '';
  const canonicalPath = post.seo?.canonicalUrl || `/blog/${slug || post.slug}`;
  const published = post.publishedAt || post.createdAt;
  const modified = post.updatedAt || post.createdAt || published;
  const kw = Array.isArray(post.seo?.keywords)
    ? post.seo.keywords
    : String(post.seo?.keywords || '').split(',');
  const canonical = absUrl(canonicalPath);
  const imageUrl = cover || absUrl(SITE.ogImage.path);

  return {
    title,
    description,
    canonical,
    path: `/blog/${slug || post.slug}`,
    name: post.title,
    crumbs: [{ name: 'Blog', path: '/blog' }],
    keywords: kw.map((k) => k.trim()).filter(Boolean).concat(post.category ? [post.category] : []),
    focus: [],
    robots: post.seo?.robots && /noindex/i.test(post.seo.robots) ? ROBOTS_NOINDEX : undefined,
    image: cover || undefined,
    imageAlt: post.coverImageAlt || post.title,
    ogType: 'article',
    ogTitle: post.seo?.ogTitle || undefined,
    ogDescription: post.seo?.ogDescription || undefined,
    article: { published, modified, author: post.author || SITE.name, section: post.category || '' },
    schemaExtra: [{
      '@type': 'BlogPosting',
      '@id': `${canonical}#article`,
      headline: String(post.title || title).slice(0, 110),
      description,
      image: imageUrl,
      datePublished: published,
      dateModified: modified,
      author: { '@type': 'Organization', name: post.author || SITE.name },
      publisher: { '@id': `${SITE.url}/#organization` },
      mainEntityOfPage: { '@id': `${canonical}#webpage` },
      inLanguage: SITE.language,
    }],
    type: 'WebPage',
  };
}

// ---------------- tag list (renderer-agnostic) ----------------
export function headTags(seo) {
  const t = [];
  const meta = (name, content) => content !== undefined && content !== '' && t.push({ tag: 'meta', attrs: { name, content: String(content) } });
  const prop = (property, content) => content !== undefined && content !== '' && t.push({ tag: 'meta', attrs: { property, content: String(content) } });

  t.push({ tag: 'title', text: seo.title });
  meta('description', seo.description);
  meta('keywords', seo.keywords.join(', '));
  meta('author', SITE.name);
  meta('publisher', SITE.name);
  meta('robots', seo.robots);
  meta('googlebot', seo.robots);
  meta('bingbot', seo.robots);
  meta('language', 'English');
  meta('geo.region', 'IN-DL');
  meta('geo.placename', 'Gazipur, Delhi');
  meta('rating', 'general');
  t.push({ tag: 'link', attrs: { rel: 'canonical', href: seo.canonical } });
  if (!seo.robots.startsWith('noindex')) {
    t.push({ tag: 'link', attrs: { rel: 'alternate', hrefLang: 'en-IN', href: seo.canonical } });
    t.push({ tag: 'link', attrs: { rel: 'alternate', hrefLang: 'x-default', href: seo.canonical } });
  }

  // Open Graph
  prop('og:type', seo.ogType);
  prop('og:site_name', SITE.name);
  prop('og:locale', SITE.locale);
  prop('og:url', seo.canonical);
  prop('og:title', seo.ogTitle);
  prop('og:description', seo.ogDescription);
  prop('og:image', seo.image.url);
  if (seo.image.url.startsWith('https://')) prop('og:image:secure_url', seo.image.url);
  prop('og:image:type', seo.image.type);
  prop('og:image:width', seo.image.width);
  prop('og:image:height', seo.image.height);
  prop('og:image:alt', seo.image.alt);
  if (seo.article) {
    prop('article:published_time', seo.article.published);
    prop('article:modified_time', seo.article.modified);
    prop('article:author', seo.article.author);
    prop('article:section', seo.article.section);
  }

  // Twitter
  meta('twitter:card', 'summary_large_image');
  if (SITE.twitterHandle) { meta('twitter:site', SITE.twitterHandle); meta('twitter:creator', SITE.twitterHandle); }
  meta('twitter:url', seo.canonical);
  meta('twitter:title', seo.ogTitle);
  meta('twitter:description', seo.ogDescription);
  meta('twitter:image', seo.image.url);
  meta('twitter:image:alt', seo.image.alt);

  if (seo.schema) t.push({ tag: 'script', attrs: { type: 'application/ld+json' }, text: JSON.stringify(seo.schema) });
  return t;
}

// ---------------- HTML string renderer (Node / prerender) ----------------
const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escText = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function tagsToHtml(tags, { marker = true } = {}) {
  const m = marker ? ' data-seo-static' : '';
  return tags
    .map(({ tag, attrs = {}, text }) => {
      const a = Object.entries(attrs).map(([k, v]) => ` ${k === 'hrefLang' ? 'hreflang' : k}="${esc(v)}"`).join('');
      if (tag === 'title') return `<title${m}>${escText(text)}</title>`;
      if (tag === 'script') return `<script${a}${m}>${String(text).replace(/</g, '\\u003c')}</script>`;
      return `<${tag}${a}${m}>`;
    })
    .join('\n    ');
}

// Crawler-friendly fallback content placed inside #root (React replaces it on load).
export function fallbackBodyHtml(seo) {
  const links = [
    ['/', 'Home'], ['/about', 'About Us'], ['/services', 'Our Services'], ['/scrap-trading', 'Scrap Trading'], ['/blog', 'Blog'], ['/contact', 'Contact'],
  ];
  const svc = Object.keys(SERVICE_PAGES).map((slug) => [`/services/${slug}`, SERVICE_PAGES[slug].name]);
  const li = (arr) => arr.map(([p, n]) => `<li><a href="${esc(p)}">${escText(n)}</a></li>`).join('');
  return `<div data-seo-static style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">
      <h1>${escText(seo.h1)}</h1>
      <p>${escText(seo.description)}</p>
      <nav aria-label="Main"><ul>${li(links)}</ul></nav>
      <nav aria-label="Services"><ul>${li(svc)}</ul></nav>
      <address>${escText(SITE.name)}, ${escText(SITE.address.streetAddress)}, ${escText(SITE.address.addressLocality)} ${escText(SITE.address.postalCode)}. Phone: ${escText(SITE.contact.phoneDisplay)}. Email: ${escText(SITE.contact.email)}</address>
    </div>`;
}

// ---------------- sitemap / robots / manifest generators ----------------
export function buildSitemap({ extraUrls = [], date = new Date().toISOString().slice(0, 10) } = {}) {
  const img = absUrl(SITE.ogImage.path);
  const entries = listIndexablePages().map((p) => ({
    loc: absUrl(p.path === '/' ? '/' : p.path),
    lastmod: date,
    changefreq: p.changefreq,
    priority: p.priority,
    title: p.title,
    image: img,
  }));
  extraUrls.forEach((u) => entries.push({ loc: u.loc, lastmod: (u.lastmod || date).slice(0, 10), changefreq: 'monthly', priority: '0.7', title: u.title, image: u.image || img }));
  const body = entries
    .map((e) => `  <url>
    <loc>${escText(e.loc)}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
    <image:image>
      <image:loc>${escText(e.image)}</image:loc>
      <image:title>${escText(e.title || SITE.name)}</image:title>
    </image:image>
  </url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${body}
</urlset>
`;
}

export function buildRobots() {
  const bots = [
    'Googlebot', 'Googlebot-Image', 'Bingbot', 'DuckDuckBot', 'Slurp', 'Baiduspider', 'YandexBot', 'Applebot',
    'facebookexternalhit', 'Facebot', 'Twitterbot', 'LinkedInBot', 'WhatsApp', 'TelegramBot', 'Slackbot', 'Pinterestbot', 'Discordbot',
  ];
  const rules = ['Allow: /', 'Disallow: /admin', 'Disallow: /admin/'].join('\n');
  return `# robots.txt — ${SITE.url}
# All search engines and social-preview bots may crawl the public site.

User-agent: *
${rules}

${bots.map((b) => `User-agent: ${b}\n${rules}`).join('\n\n')}

Sitemap: ${SITE.url}/sitemap.xml
`;
}

export function buildManifest() {
  const icon = (size, purpose = 'any') => ({
    src: purpose === 'maskable' ? `/icon-maskable-${size}.png` : `/icon-${size}.png`,
    sizes: `${size}x${size}`,
    type: 'image/png',
    purpose,
  });
  return {
    name: `${SITE.name} – ${SITE.tagline}`,
    short_name: SITE.name,
    description: 'Secure paper shredding, data destruction, recycling and scrap trading services in Delhi.',
    id: '/',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait-primary',
    lang: SITE.language,
    dir: 'ltr',
    background_color: SITE.backgroundColor,
    theme_color: SITE.themeColor,
    categories: ['business', 'environment'],
    icons: [
      icon(48), icon(72), icon(96), icon(128), icon(144), icon(152), icon(192), icon(256), icon(384), icon(512),
      icon(192, 'maskable'), icon(512, 'maskable'),
      { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
    ],
    shortcuts: [
      { name: 'Our Services', short_name: 'Services', url: '/services', icons: [{ src: '/icon-96.png', sizes: '96x96' }] },
      { name: 'Contact Us', short_name: 'Contact', url: '/contact', icons: [{ src: '/icon-96.png', sizes: '96x96' }] },
    ],
  };
}

export function buildBrowserconfig() {
  return `<?xml version="1.0" encoding="utf-8"?>
<browserconfig>
  <msapplication>
    <tile>
      <square150x150logo src="/mstile-150x150.png"/>
      <TileColor>${SITE.themeColor}</TileColor>
    </tile>
  </msapplication>
</browserconfig>
`;
}
