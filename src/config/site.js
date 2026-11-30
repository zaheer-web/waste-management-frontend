// ============================================================
//  SINGLE SOURCE OF TRUTH FOR SEO  (site.js)
//  Domain sirf yahin se liya jata hai: canonical, og:url, sitemap,
//  robots.txt, JSON-LD sab isi URL se bante hain.
//  ⚠️  Apna real domain neeche SITE_URL me daalo (sirf yahi ek jagah badalna hai).
// ============================================================

export const SITE_URL = 'https://waste-management-frontend-m9we.vercel.app'.replace(/\/+$/, '');

export const SITE = {
  url: SITE_URL,
  name: 'Waste Care Links',
  legalName: 'Waste Care Links',
  tagline: 'Recycler & Shredder',
  locale: 'en_IN',
  language: 'en-IN',
  themeColor: '#123d2b',
  backgroundColor: '#ffffff',

  // default share image (1200x630) — all pages
  ogImage: {
    path: '/og-image.jpg',
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt: 'Waste Care Links – Recycler & Shredder logo',
  },
  logo: { path: '/logo.png', width: 1000, height: 666 },

  contact: {
    phone: '+919891087070',
    phoneDisplay: '+91 9891087070',
    email: 'wastecarelinks@gmail.com',
    whatsapp: 'https://wa.me/919891087070',
  },
  address: {
    streetAddress: 'Plot No. 717, IFC Paper Market, Gazipur',
    addressLocality: 'Delhi',
    addressRegion: 'Delhi',
    postalCode: '110096',
    addressCountry: 'IN',
  },

  // Social profile links (sameAs) — jab ho tab yahan add karo, e.g. facebook/instagram/linkedin
  social: [],
  twitterHandle: '', // e.g. '@wastecarelinks' (optional)
};
