export const INDUSTRIES = [
  {
    num: '01',
    name: 'D2C Retail & Fashion',
    summary: 'Editorial Shopify storefronts, mobile video hero slides, catalog CSV cleanup, custom invoices, synced shopping apps, and Smart shopping guides.',
    deliverables: ['Shopify Themes', 'Studio + Lookbook Visuals', 'Mobile App Sync', 'BOSS-style Shopping Guide'],
    projectSlug: 'bosecage',
    projectTitle: 'Bosecage',
  },
  {
    num: '02',
    name: 'Food-Tech & Subscriptions',
    summary: 'From DM-only ordering or rough prototypes to branded subscription web apps with weekly slot grids, Razorpay UPI checkout, and WhatsApp confirmations.',
    deliverables: ['Pricing Ladders', 'Slot Picker UX', 'Razorpay + WhatsApp', 'Admin Dashboards'],
    projectSlug: 'fitbowl',
    projectTitle: 'FitBowl',
  },
  {
    num: '03',
    name: 'Export & Manufacturing',
    summary: 'Modernized corporate websites rebuilt cleanly from live pages, highlighting global scale metrics, multi-line product navigation, and direct B2B quote capture.',
    deliverables: ['Source-Free Rebuilds', 'HD Logo Upgrades', 'Product Line Nav', 'Responsive QA'],
    projectSlug: 'leeblu',
    projectTitle: 'Leeblu International',
  },
  {
    num: '04',
    name: 'B2B Dealers & Distribution',
    summary: 'Practical ERP and collections dashboards replacing manual credit spreadsheets alongside automated print-ready bilingual PDF brochure pipelines.',
    deliverables: ['Credit Ledgers', 'Month-End Tracking', 'HTML → PDF Brochures', 'Tally / Zoho Bridges'],
    projectSlug: 'mt-traders',
    projectTitle: 'MT Traders',
  },
  {
    num: '05',
    name: 'Software & Media Products',
    summary: 'Custom progressive web apps, native macOS application bundles, bespoke app icons, and keyboard-first media or operational tools.',
    deliverables: ['PWA & macOS Builds', 'Power-User UI', 'Custom App Icons', 'Audio/Video Engines'],
    projectSlug: 'mj-player',
    projectTitle: 'MJ Player',
  },
];

export const INSIGHTS = [
  {
    slug: 'mobile-video-heroes',
    date: 'Dec 2026',
    readTime: '4 min read',
    category: 'Storefronts',
    title: 'Why desktop hero videos quietly break your Shopify mobile sales',
    excerpt:
      'Most stores upload one wide 16:9 clip and wonder why phones crop out the product. Here is how dedicated 9:16 mobile framing keeps buyers scrolling into checkout.',
    body: [
      'When we audited Bosecage’s mobile landing experience, the core issue was immediate: a cinematic 16:9 video looked crisp on laptops, yet left awkward empty margins or clipped silhouettes on phones.',
      'Shipping dedicated 9:16 vertical hero slides with concise minimal headlines transformed the first two seconds on mobile. Buyers immediately saw the matte leather texture, understood the product lineup, and tapped straight into the collection.',
      'Takeaway: always art-direct desktop and mobile hero assets separately—and test them on a real 390px viewport before spending on ads.',
    ],
  },
  {
    slug: 'dm-orders-to-razorpay',
    date: 'Dec 2026',
    readTime: '5 min read',
    category: 'Automation',
    title: 'Moving from Instagram DM orders to Razorpay + WhatsApp fallback',
    excerpt:
      'Forcing every buyer into DMs kills conversion, yet removing WhatsApp scares off local customers. Pairing instant UPI checkout with a one-tap WhatsApp option wins both.',
    body: [
      'Early food-tech and D2C brands often lose hours replying with the same pricing tables and UPI QR codes inside Instagram DMs.',
      'In our FitBowl build, we structured transparent per-slot pricing (₹80 / ₹120 / ₹217), a 3-day trial bundle, and a tap-to-toggle weekly grid leading straight into Razorpay checkout—while keeping a subtle “Prefer to confirm on WhatsApp?” escape hatch.',
      'Result: confident buyers pay immediately in 20 seconds, and hesitant first-timers still convert over chat instead of bouncing.',
    ],
  },
  {
    slug: 'credit-dashboards-over-excel',
    date: 'Dec 2026',
    readTime: '4 min read',
    category: 'Systems',
    title: 'Replacing credit spreadsheets before month-end closing turns chaotic',
    excerpt:
      'Authorised dealers rarely need bloated enterprise ERP suites on day one. One focused collections dashboard solves 80% of month-end stress.',
    body: [
      'When dealers track client credit across notebooks, WhatsApp messages, and separate Excel sheets, month-end supplier reconciliation becomes a sprint of guesswork.',
      'Building a lean, single-purpose collections dashboard (like MT Traders) focuses strictly on what staff check daily: who owes what, when the cutoff hits, and clean bilingual printouts ready to share.',
      'Start with the sharpest operational leak first. Once the team trusts that tool, expand module by module.',
    ],
  },
  {
    slug: 'remote-studio-14-day-sprint',
    date: 'Dec 2026',
    readTime: '3 min read',
    category: 'Advisory',
    title: 'How a remote-first studio ships in 14 days without agency bloat',
    excerpt:
      'No glass offices, no three-layer account managers—just 48-hour live preview URLs, Loom teardowns, and direct collaboration with the builder.',
    body: [
      'Traditional agencies spend weeks scheduling kickoff meetings, writing discovery decks nobody reads, and routing simple button edits through three Slack channels.',
      'Operating 100% remotely lets us stay fast and honest: send your link, receive a focused teardown inside 24 hours, approve a fixed sprint, and click through real live preview URLs every 48 hours.',
      'Less overhead means sharper pricing and higher-craft execution.',
    ],
  },
];

export const ROLES = [
  {
    title: 'Shopify & Liquid Developer',
    type: 'Remote · Contract / Project',
    focus: 'Custom sections, mobile hero framing, speed tuning, CSV migrations & invoice templates.',
  },
  {
    title: 'Brand & Visual Designer',
    type: 'Remote · Contract / Project',
    focus: 'Vector logo engineering, bilingual (EN / AR / ML) typography, packaging & campaign visuals.',
  },
  {
    title: 'Automation Builder',
    type: 'Remote · Contract / Project',
    focus: 'n8n, Make, Shopify Flow, WhatsApp Business flows, and grounded helpful shopping guides.',
  },
];
