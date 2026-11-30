// Per-page SEO content. Title: 50–60 chars, Description: 150–160 chars,
// focus keywords: 2–3, meta keywords: 20–25 (focus keywords included).
// Run `npm run seo:check` after editing to validate.

export const PAGES = {
  home: {
    path: '/',
    name: 'Home',
    h1: 'Waste Management, Paper Shredding & Recycling in Delhi',
    title: 'Waste Care Links | Paper Shredding & Recycling in Delhi',
    description:
      'Waste Care Links offers secure paper shredding, confidential data destruction, recycling and scrap trading for businesses in Gazipur, Delhi. Contact us today.',
    focus: ['paper shredding services in Delhi', 'waste management and recycling', 'scrap trading in Delhi'],
    keywords: [
      'Waste Care Links', 'waste management company in Delhi', 'secure document shredding', 'confidential paper destruction',
      'data destruction services', 'old record shredding', 'data media destruction', 'recycling services in Delhi',
      'paper recycling in Delhi', 'plastic scrap recycling', 'e-waste recycling in Delhi', 'battery recycling services',
      'industrial scrap recycling', 'scrap dealer in Gazipur', 'waste paper buyers in Delhi', 'recyclable scrap buyers',
      'IFC Paper Market Gazipur', 'office paper shredding', 'responsible waste management', 'business waste solutions',
    ],
    type: 'WebPage', priority: '1.0', changefreq: 'weekly',
  },

  about: {
    path: '/about',
    name: 'About Us',
    h1: 'About Waste Care Links',
    title: 'About Waste Care Links | Responsible Waste Management',
    description:
      'Learn about Waste Care Links, a Delhi waste management business focused on secure shredding, recycling and scrap trading with careful, reliable coordination.',
    focus: ['about Waste Care Links', 'waste management company in Delhi'],
    keywords: [
      'Waste Care Links Delhi', 'waste management business', 'shredding and recycling company', 'responsible recycling company',
      'secure shredding company in Delhi', 'scrap trading company in Delhi', 'resource recovery services', 'circular economy waste solutions',
      'eco friendly waste solutions', 'sustainable waste management', 'confidential document handling', 'paper market Gazipur Delhi',
      'recycling partner for businesses', 'trusted scrap partner', 'our approach to waste management', 'waste recycling experts',
      'commercial waste management', 'who we are Waste Care Links', 'reliable coordination services', 'long term business relationships',
    ],
    type: 'AboutPage', priority: '0.8', changefreq: 'monthly',
  },

  services: {
    path: '/services',
    name: 'Our Services',
    h1: 'Shredding, Recycling & Scrap Services',
    title: 'Shredding & Recycling Services in Delhi | Waste Care Links',
    description:
      'Explore paper shredding, confidential destruction, data media disposal, paper, plastic, e-waste and battery recycling and scrap services from Waste Care Links.',
    focus: ['shredding and recycling services', 'recycling services in Delhi', 'data destruction services'],
    keywords: [
      'Waste Care Links services', 'paper shredding services', 'confidential paper destruction', 'old data and record shredding',
      'data and media destruction', 'paper recycling services', 'plastic recycling services', 'e-waste recycling services',
      'battery recycling services', 'industrial scrap recycling', 'all kinds of scrap trading', 'document shredding company in Delhi',
      'waste paper recycling Delhi', 'e-waste collection Delhi', 'bulk paper shredding', 'office records disposal',
      'commercial recycling services', 'waste management services Delhi', 'scrap collection services', 'shredding company in Gazipur',
    ],
    type: 'CollectionPage', priority: '0.9', changefreq: 'monthly',
  },

  'scrap-trading': {
    path: '/scrap-trading',
    name: 'Scrap Trading',
    h1: 'Scrap Trading & Recyclable Material Buying',
    title: 'Scrap Trading in Delhi | Recyclable Scrap Buyers & Sellers',
    description:
      'Enquire with Waste Care Links about buying and trading paper, plastic, metal, electronic, battery and industrial scrap. Share material details for a reply.',
    focus: ['scrap trading in Delhi', 'recyclable scrap buyers', 'scrap dealer in Gazipur'],
    keywords: [
      'scrap buyers in Delhi', 'sell scrap online Delhi', 'paper scrap buyers', 'cardboard scrap buyers',
      'plastic scrap buyers', 'metal scrap buyers in Delhi', 'ferrous and non-ferrous scrap', 'electronic scrap buyers',
      'battery scrap buyers', 'industrial scrap buyers', 'bulk scrap trading', 'scrap collection in Delhi',
      'waste paper rate in Delhi', 'scrap pickup service', 'scrap material enquiry', 'Gazipur scrap market',
      'IFC Paper Market scrap', 'recyclable material trading', 'sell waste paper in bulk', 'commercial scrap dealer',
    ],
    type: 'WebPage', priority: '0.9', changefreq: 'monthly',
  },

  contact: {
    path: '/contact',
    name: 'Contact Us',
    h1: 'Contact Waste Care Links',
    title: 'Contact Waste Care Links | Shredding & Scrap Enquiries',
    description:
      'Contact Waste Care Links at IFC Paper Market, Gazipur, Delhi. Call, email or WhatsApp us for your shredding, recycling and scrap trading requirements today.',
    focus: ['contact Waste Care Links', 'shredding company in Gazipur Delhi'],
    keywords: [
      'Waste Care Links contact number', 'Waste Care Links address', 'Waste Care Links email', 'Waste Care Links WhatsApp',
      'shredding enquiry Delhi', 'scrap trading enquiry', 'recycling enquiry Delhi', 'paper shredding quote',
      'get a shredding quote', 'IFC Paper Market Gazipur', 'Plot 717 IFC Paper Market', 'Gazipur Delhi 110096',
      'waste management contact Delhi', 'shredding services near me', 'scrap dealer near me', 'recycling company near me',
      'call for paper shredding', 'business waste enquiry', 'e-waste pickup enquiry', 'data destruction enquiry',
    ],
    type: 'ContactPage', priority: '0.8', changefreq: 'yearly',
  },

  blog: {
    path: '/blog',
    name: 'Blog',
    h1: 'Waste Management & Recycling Blog',
    title: 'Waste Management & Recycling Blog | Waste Care Links',
    description:
      'Read practical insights on secure paper shredding, data destruction, recycling, scrap trading and responsible waste management from the Waste Care Links team.',
    focus: ['waste management blog', 'recycling tips', 'paper shredding guide'],
    keywords: [
      'Waste Care Links blog', 'recycling articles', 'waste management insights', 'secure shredding guide',
      'data destruction tips', 'confidential document disposal', 'paper recycling benefits', 'plastic recycling guide',
      'e-waste disposal guide', 'battery recycling tips', 'scrap trading guide', 'industrial scrap recovery',
      'circular economy India', 'waste reduction tips', 'office waste management', 'resource recovery news',
      'sustainable business practices', 'recycling in India', 'eco friendly waste disposal', 'records retention and shredding',
    ],
    type: 'CollectionPage', priority: '0.8', changefreq: 'weekly',
  },
};

// ---------- Service detail pages (/services/:slug) ----------
export const SERVICE_PAGES = {
  'paper-shredding': {
    name: 'Paper Shredding Services',
    serviceType: 'Paper shredding',
    title: 'Paper Shredding Services in Delhi | Waste Care Links',
    description:
      'Secure, organised paper shredding for offices, institutions and businesses in Delhi. Share your paper volume and Waste Care Links will plan the service.',
    focus: ['paper shredding services', 'document shredding in Delhi', 'bulk paper shredding'],
    keywords: [
      'office paper shredding', 'paper shredding company in Delhi', 'shredding services Gazipur', 'secure document shredding',
      'bulk document shredding', 'file and record shredding', 'paper waste disposal', 'shredded paper recycling',
      'business paper shredding', 'institutional paper shredding', 'paper records clear out', 'shredding company near me',
      'paper shredding quote', 'confidential paper shredding', 'office clear out shredding', 'shredding and recycling',
      'waste paper shredding', 'paper shredding for businesses', 'old files shredding Delhi', 'Waste Care Links shredding',
    ],
  },
  'confidential-paper-destruction': {
    name: 'Confidential Paper Destruction',
    serviceType: 'Confidential paper destruction',
    title: 'Confidential Paper Destruction in Delhi | Waste Care Links',
    description:
      'Careful destruction support for sensitive paperwork, invoices, HR files and business records in Delhi. Discuss your handling needs with Waste Care Links today.',
    focus: ['confidential paper destruction', 'sensitive document destruction', 'secure paper shredding Delhi'],
    keywords: [
      'confidential document disposal', 'secure document destruction', 'sensitive paperwork disposal', 'business records destruction',
      'invoice and accounts record shredding', 'HR document shredding', 'customer records destruction', 'confidential shredding Delhi',
      'secure shredding for companies', 'document destruction company', 'protect business information', 'records management disposal',
      'periodic records clean up', 'controlled paper waste disposal', 'confidential waste disposal', 'paper destruction service',
      'shredding with recycling', 'secure paper disposal Delhi', 'internal reports shredding', 'Waste Care Links destruction',
    ],
  },
  'old-data-shredding': {
    name: 'Old Data & Record Shredding',
    serviceType: 'Old data and record shredding',
    title: 'Old Data & Record Shredding Services | Waste Care Links',
    description:
      'Clear out archived files, outdated printouts and obsolete records with planned shredding and recycling support from Waste Care Links in Delhi. Enquire today.',
    focus: ['old record shredding', 'archived files shredding', 'old data shredding Delhi'],
    keywords: [
      'old data shredding', 'obsolete records disposal', 'archive clear out Delhi', 'storage room clear out',
      'outdated printouts disposal', 'legacy records shredding', 'records retention review disposal', 'old file disposal service',
      'office archive shredding', 'bulk archive shredding', 'paper archive recycling', 'record room cleaning',
      'old paper records disposal', 'one time shredding service', 'recurring shredding service', 'data bearing materials disposal',
      'shred and recycle old files', 'document archive disposal Delhi', 'paper accumulation clear out', 'Waste Care Links old records',
    ],
  },
  'data-media-destruction': {
    name: 'Data & Media Destruction',
    serviceType: 'Data and media destruction',
    title: 'Data & Media Destruction Services | Waste Care Links',
    description:
      'Enquire about disposal routes for obsolete storage media and electronic records in Delhi. Waste Care Links helps scope the right destruction approach first.',
    focus: ['data destruction services', 'media destruction in Delhi', 'obsolete storage media disposal'],
    keywords: [
      'data media destruction', 'hard drive disposal Delhi', 'storage device destruction', 'electronic records disposal',
      'obsolete IT scrap disposal', 'data bearing media recycling', 'secure media disposal', 'end of life media handling',
      'office IT scrap disposal', 'data security disposal', 'data sanitisation enquiry', 'destruction method confirmation',
      'electronic data devices disposal', 'responsible e-waste channelisation', 'IT asset disposal enquiry', 'data lifecycle disposal',
      'business data destruction', 'media shredding enquiry', 'old storage media recycling', 'Waste Care Links data destruction',
    ],
  },
  'paper-recycling': {
    name: 'Paper Recycling Services',
    serviceType: 'Paper recycling',
    title: 'Paper Recycling Services in Delhi | Waste Care Links',
    description:
      'Collection and recycling coordination for office paper, newspaper, cardboard and mixed paper scrap in Delhi. Tell Waste Care Links your grade and quantity.',
    focus: ['paper recycling in Delhi', 'waste paper recycling', 'cardboard scrap recycling'],
    keywords: [
      'paper recycling services', 'waste paper buyers', 'cardboard recycling Delhi', 'newspaper scrap recycling',
      'office paper recycling', 'mixed paper scrap', 'paper scrap collection', 'bulk paper recycling',
      'paper fibre recovery', 'carton recycling', 'paper waste management', 'recyclable paper grades',
      'commercial paper recycling', 'warehouse paper waste', 'printer paper waste recycling', 'paper scrap trading',
      'paper recycling company', 'Gazipur paper market recycling', 'recurring paper pickup', 'Waste Care Links paper recycling',
    ],
  },
  'plastic-recycling': {
    name: 'Plastic Recycling Services',
    serviceType: 'Plastic recycling',
    title: 'Plastic Recycling Services in Delhi | Waste Care Links',
    description:
      'Responsible recovery and trading of suitable plastic scrap from commercial and industrial sources in Delhi. Share photos and quantity with Waste Care Links.',
    focus: ['plastic recycling in Delhi', 'plastic scrap buyers', 'industrial plastic scrap'],
    keywords: [
      'plastic recycling services', 'plastic scrap recycling', 'plastic waste buyers', 'plastic packaging scrap',
      'rigid plastic scrap', 'plastic offcuts recycling', 'commercial plastic recycling', 'plastic scrap collection',
      'recyclable plastic grades', 'plastic waste management', 'plastic scrap trading', 'bulk plastic scrap',
      'plastic recovery services', 'polymer scrap enquiry', 'plastic segregation guidance', 'factory plastic waste recycling',
      'post use plastic recycling', 'plastic recycling company Delhi', 'sell plastic scrap', 'Waste Care Links plastic recycling',
    ],
  },
  'e-waste-recycling': {
    name: 'E-Waste Recycling Services',
    serviceType: 'E-waste recycling',
    title: 'E-Waste Recycling Services in Delhi | Waste Care Links',
    description:
      'Enquire about responsible collection and recycling of old computers, cables, components and office electronics in Delhi with Waste Care Links. Contact us now.',
    focus: ['e-waste recycling in Delhi', 'electronic waste disposal', 'old computer recycling'],
    keywords: [
      'e-waste recycling services', 'e-waste collection Delhi', 'electronic scrap buyers', 'computer scrap disposal',
      'office electronics recycling', 'cables and components recycling', 'obsolete electronics disposal', 'e-waste channelisation',
      'IT scrap recycling', 'electronic waste management', 'e-waste pickup service', 'old laptop recycling',
      'peripherals recycling', 'bulk e-waste disposal', 'commercial e-waste recycling', 'e-waste company in Delhi',
      'sell e-waste scrap', 'electronic component scrap', 'recycle office computers', 'Waste Care Links e-waste',
    ],
  },
  'battery-recycling': {
    name: 'Battery Recycling Services',
    serviceType: 'Battery recycling',
    title: 'Battery Recycling Services in Delhi | Waste Care Links',
    description:
      'Enquire about collection and recycling routes for used batteries and battery-powered waste in Delhi. Waste Care Links assesses each battery type before pickup.',
    focus: ['battery recycling in Delhi', 'used battery disposal', 'battery scrap buyers'],
    keywords: [
      'battery recycling services', 'used battery collection', 'rechargeable battery recycling', 'battery scrap trading',
      'battery powered equipment scrap', 'old battery disposal', 'battery waste management', 'commercial battery recycling',
      'bulk battery scrap', 'battery scrap collection Delhi', 'battery recycling company', 'industrial battery scrap',
      'dead battery buyers', 'battery disposal enquiry', 'battery recovery services', 'responsible battery disposal',
      'sell used batteries', 'battery type assessment', 'e-waste and battery recycling', 'Waste Care Links battery recycling',
    ],
  },
  'industrial-scrap-recycling': {
    name: 'Industrial Scrap Recycling',
    serviceType: 'Industrial scrap recycling',
    title: 'Industrial Scrap Recycling in Delhi | Waste Care Links',
    description:
      'Scrap recovery and recycling enquiries for factories, warehouses, workshops and commercial sites in Delhi. Contact Waste Care Links with your scrap details.',
    focus: ['industrial scrap recycling', 'factory scrap buyers', 'metal scrap recycling in Delhi'],
    keywords: [
      'industrial scrap buyers', 'factory scrap disposal', 'warehouse scrap recycling', 'workshop scrap collection',
      'ferrous metal scrap', 'non-ferrous metal scrap', 'industrial paper and cardboard scrap', 'industrial plastic scrap',
      'packaging scrap recycling', 'commercial scrap recovery', 'bulk industrial scrap', 'scrap recycling company Delhi',
      'industrial waste recycling', 'scrap pickup for factories', 'industrial e-waste scrap', 'recoverable industrial scrap',
      'manufacturing scrap recycling', 'sell industrial scrap', 'scrap trading Gazipur', 'Waste Care Links industrial scrap',
    ],
  },
  'scrap-trading': {
    name: 'All Kinds of Scrap Trading',
    serviceType: 'Scrap trading',
    title: 'All Kinds of Scrap Trading in Delhi | Waste Care Links',
    description:
      'Buying and trading enquiries for paper, plastic, metal, electronic and other recyclable scrap in Delhi. Send material details to Waste Care Links now.',
    focus: ['scrap trading services', 'scrap buyers in Delhi', 'recyclable scrap trading'],
    keywords: [
      'all kinds of scrap trading', 'scrap trading company', 'scrap dealer Delhi', 'paper scrap trading',
      'plastic scrap trading', 'metal scrap trading', 'electronic scrap trading', 'battery and industrial scrap',
      'buy and sell scrap', 'bulk scrap buyers', 'scrap material trading enquiry', 'recyclable materials buyers',
      'scrap rates enquiry', 'scrap collection and trading', 'commercial scrap buyers', 'scrap recycling and trading',
      'trusted scrap dealer', 'scrap dealer in East Delhi', 'scrap buying service', 'Waste Care Links scrap trading',
    ],
  },
};
