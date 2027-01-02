/* map: which kinds of work each project covered, in the order of MAP_COLUMNS */
export const MAP_COLUMNS = ['Brand', 'Website', 'Online store', 'App', 'Internal system'];

export const PROJECTS = [
  {
    slug: 'bosecage', title: 'Bosecage', sector: 'Footwear retail', year: '2026', status: 'Live', url: 'https://www.bosecage.com', product: 'pos',
    map: [1, 1, 1, 1, 0], cover: '/assets/bosecage-campaign.webp',
    short: 'A leather footwear brand, from catalogue and campaign to online store and shopping app.',
    need: 'Bosecage sells handmade leather boots. Buyers were mostly on phones, product photos were not organised by SKU, and the store needed branded invoices and an app that always matched the website.',
    did: [
      ['Online store', 'A Shopify store with separate opening videos for phone and desktop, so the product is never cropped.'],
      ['Shopping app', 'A mobile app that stays in step with bosecage.com: same products, same prices, same stock.'],
      ['Catalogue', 'Every photo sorted by SKU, the best one chosen for each, and the full product list prepared for import.'],
      ['Campaign', 'Studio product shots and an outdoor campaign shoot for the boot line.'],
      ['Invoices', 'A Shopify invoice in the brand’s own type and layout.'],
    ],
    facts: [['Channels', 'Website and app'], ['Catalogue', 'One list, organised by SKU'], ['Built with', 'Shopify, Liquid']],
    gallery: [['/assets/bosecage-web.webp', 'Three opening screens for phones'], ['/assets/bosecage-app.webp', 'The shopping app home screen'], ['/assets/bosecage-studio.webp', 'Studio photo, Chelsea boot']],
  },
  {
    slug: 'fitbowl', title: 'FitBowl', sector: 'Meal subscriptions', year: '2026', status: 'In build', url: 'https://www.instagram.com/fitbowl_____/', product: 'dine',
    map: [1, 1, 0, 1, 0], cover: '/assets/fitbowl-product.webp',
    short: 'A healthy-meal kitchen moving from Instagram messages to planned, paid online orders.',
    need: 'Every order came through direct messages. Customers asked the same price questions, and the kitchen had no simple way to see who wanted which meal on which day.',
    did: [
      ['Meal planner', 'Customers tap the mornings and evenings they want across the week. Ready-made patterns cover the common choices.'],
      ['Clear prices', 'Three meal prices and four plan lengths on one page, with the saving for each.'],
      ['Checkout', 'Razorpay for UPI, cards and net banking. WhatsApp confirmation stays open for people who prefer it.'],
      ['Brand', 'An olive and cream identity with food photography to match.'],
    ],
    facts: [['Plans', 'Trial, weekly, two-week, monthly'], ['Payments', 'Razorpay, in test mode'], ['Ordering', 'Website and WhatsApp']],
    gallery: [['/assets/fitbowl-pricing.webp', 'Meal prices'], ['/assets/fitbowl-checkout.webp', 'Order builder'], ['/assets/fitbowl-mobile.webp', 'Weekly planner on a phone']],
  },
  {
    slug: 'leeblu', title: 'Leeblu International', sector: 'Export and manufacturing', year: '2026', status: 'Redesign', url: 'https://leeblu.in', product: null,
    map: [1, 1, 0, 0, 0], cover: '/assets/leeblu-hero.webp',
    short: 'A gypsum and sisal fibre exporter’s website, rebuilt without the original files.',
    need: 'Leeblu’s website no longer matched the size of the business, and nobody had its source files. Overseas buyers needed to find the right product line and ask for a quote quickly.',
    did: [
      ['Full rebuild', 'Every live page was recovered and rebuilt, with no content lost.'],
      ['Product menu', 'All twelve product lines in one menu that buyers can scan.'],
      ['Company facts', 'Markets, monthly capacity and workforce shown on the first screen.'],
      ['Testing', 'Checked on phone, tablet and desktop before handover.'],
    ],
    facts: [['Product lines', '12'], ['Starting point', 'No source files'], ['Built with', 'HTML, CSS, JavaScript']],
    gallery: [],
  },
  {
    slug: 'mt-traders', title: 'MT Traders', sector: 'Cement distribution', year: '2026', status: 'Internal tool', url: null, product: 'pos',
    map: [0, 0, 0, 0, 1], cover: '/assets/mt-traders.webp',
    short: 'A credit and collections dashboard for an authorised Malabar Cements dealer.',
    need: 'The dealer sells on credit and settles with the supplier each month. Dues were tracked across paper and chats, so month-end depended on someone’s memory.',
    did: [
      ['Credit ledger', 'Every local credit customer, what they owe and when it is due, on one screen.'],
      ['Month-end view', 'Accounts that must be cleared before the supplier’s cutoff are listed first.'],
      ['Brochure printing', 'English and Malayalam A4 brochures generated from one source, ready to print or share.'],
    ],
    facts: [['Users', 'Dealer’s own staff'], ['Languages', 'English and Malayalam'], ['Built with', 'PostgreSQL, Swift']],
    gallery: [],
    note: 'The screen shown uses sample data.',
  },
  {
    slug: 'mj-player', title: 'MJ Player', sector: 'Software product', year: '2026', status: 'Own product', url: null, product: null,
    map: [1, 0, 0, 1, 0], cover: '/assets/mj-player.webp',
    short: 'A video player for Mac and the browser with two subtitle tracks at once.',
    need: 'Most desktop players hide useful controls in menus. This one had to put subtitles, sound and looping a key press away, and work both as a Mac app and in a browser.',
    did: [
      ['Two versions', 'A native Mac app and an installable web app with the same design.'],
      ['Sound', 'A ten-band equaliser and volume boost up to 300%.'],
      ['Subtitles', 'Two subtitle tracks at once, useful for language learners.'],
      ['Icon and identity', 'A custom app icon and dark interface.'],
    ],
    facts: [['Platforms', 'Mac and web'], ['Equaliser', '10 bands'], ['Built with', 'Swift, Web Audio']],
    gallery: [['/assets/mj-player-icon.webp', 'App icon']],
  },
];

export const getProject = (slug) => PROJECTS.find((p) => p.slug === slug);
