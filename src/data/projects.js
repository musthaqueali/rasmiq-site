export const PROJECTS = [
  {
    slug: 'bosecage',
    title: 'Bosecage',
    subtitle: 'Handcrafted leather footwear — Shopify storefront, live-synced mobile app, BOSS Guide assistant & campaign visuals.',
    sector: 'D2C Footwear & Retail',
    status: 'Live Ecosystem',
    year: '2026',
    url: 'https://www.bosecage.com',
    accent: '#C49A6C',
    accentBg: '#16110D',
    coverImage: '/assets/bosecage-web.png',
    coverFit: 'cover',
    services: ['branding-identity', 'ecommerce-platforms', 'custom-apps', 'ai-automation', 'advertising-communication', 'seo', 'audits-and-care'],
    summary:
      'Engineered an end-to-end D2C ecosystem for Bosecage—spanning a responsive matte & suede Shopify storefront, 9:16 mobile video hero slides, customized invoice templates, organized product CSV catalogs, a live-synced mobile shopping app featuring the BOSS shopping guide, and editorial campaign photography.',
    challenge: {
      customer:
        'Mobile shoppers browsing leather ankle boots needed full-viewport cinematic slides, crisp matte-finish detail, and fast answers on sizing, leather type, and care.',
      business:
        'The team needed clean SKU-organized product imagery, ready-to-import Shopify CSVs, custom-branded invoices, a mobile app synced live with bosecage.com, and a full storefront bug audit.',
    },
    modules: [
      { title: 'Shopify Storefront & Theme', desc: 'Minimal editorial aesthetic with responsive desktop 16:9 and mobile 9:16 video hero slides.' },
      { title: 'Live-Synced Mobile App', desc: 'Play Store & App Store experience mirroring bosecage.com with 5-tab navigation (Home, Shop, Lookbook, Guide, Account).' },
      { title: 'BOSS Shopping Guide', desc: 'Floating shopping assistant guiding buyers across matte, suede, pebbled, and croc-embossed styles.' },
      { title: 'Catalog & Image Ops', desc: 'Classified product photos, single-best-image SKU folders, and bulk import CSV preparation.' },
      { title: 'Custom Invoice Template', desc: 'Branded Shopify invoice layout matching Bosecage typography and tone.' },
      { title: 'QA Audit & Fixes', desc: 'End-to-end audit catching layout inconsistencies, mobile hero cropping, and checkout polish issues.' },
    ],
    gallery: [
      { src: '/assets/bosecage-web.png', caption: '3-slide mobile landing page concept — Matte & Suede, Zero Glare, and Lineup', fit: 'cover' },
      { src: '/assets/bosecage-app.png', caption: 'Mobile shopping app synced live with bosecage.com with the BOSS shopping guide', fit: 'contain' },
      { src: '/assets/bosecage-campaign.jpg', caption: 'Courtyard trio editorial campaign shoot directed for the leather footwear line', fit: 'cover' },
      { src: '/assets/bosecage-studio.jpg', caption: 'Studio white-backdrop product photography for Chelsea ankle boots', fit: 'contain' },
    ],
    palette: ['#16110D', '#6F4E37', '#C49A6C', '#F4F1EA'],
    stack: ['Shopify', 'Liquid', 'Mobile App Sync', 'BOSS Guide Widget', 'CSV Catalog Ops', 'Editorial Photography'],
    highlights: [
      { label: 'Platforms', value: 'Web + App', note: 'Live catalog sync' },
      { label: 'Shopping Guide', value: 'BOSS Guide', note: 'Embedded shopping guide' },
      { label: 'Assets', value: 'Studio + Lookbook', note: 'Desktop 16:9 & Mobile 9:16' },
    ],
  },
  {
    slug: 'fitbowl',
    title: 'FitBowl',
    subtitle: 'Meal-subscription web app with interactive slot scheduling, Razorpay checkout & WhatsApp fallback.',
    sector: 'Food-Tech & Subscriptions',
    status: 'Active Build',
    year: '2026',
    url: 'https://www.instagram.com/fitbowl_____/',
    accent: '#8AB04B',
    accentBg: '#111A0B',
    coverImage: '/assets/fitbowl-pricing.png',
    coverFit: 'cover',
    services: ['branding-identity', 'ecommerce-platforms', 'saas-solutions', 'design-experience', 'ai-automation', 'marketing-automation'],
    summary:
      'Evolved an early prototype (bhakshanam.netlify.app) into a full branded subscription experience for FitBowl—featuring olive-and-cream editorial UI, transparent pricing tiers, a tap-to-schedule weekly slot picker, Razorpay UPI/card checkout, WhatsApp confirmation fallback, admin structure, and studio food photography.',
    challenge: {
      customer:
        'Students and gym-goers needed a frictionless way to order a single bowl, test a 3-day combo, or lock in discounted weekly/monthly morning & evening slots without DMing back and forth.',
      business:
        'The brand needed structured online payments via Razorpay alongside an optional WhatsApp confirmation flow and an admin dashboard setup to manage recurring deliveries and pickups.',
    },
    modules: [
      { title: 'Brand & Visual Refresh', desc: 'Cohesive olive-green, warm cream, and amber palette with serif headings and FitBowl emblem.' },
      { title: 'Transparent Pricing Ladder', desc: 'Clear ₹80 / ₹120 / ₹217 per-slot tiers plus 3-Day Trial Combo (₹1,300), Weekly (-10%), 2-Week (-12%), and Monthly (-15%).' },
      { title: 'Interactive Slot Builder', desc: 'Tap-friendly M–S morning and evening grid with quick presets and optional add-on upsells.' },
      { title: 'Razorpay Checkout Flow', desc: 'UPI (GPay / PhonePe), cards, net banking & wallets with clear non-auto-renew messaging.' },
      { title: 'WhatsApp Confirmation', desc: 'One-tap alternative checkout route for buyers preferring direct WhatsApp confirmation.' },
      { title: 'Studio Food Visuals', desc: 'Editorial overhead product shots for protein bowls, overnight oats, smoothies, chia pudding, and cold coffee.' },
    ],
    gallery: [
      { src: '/assets/fitbowl-pricing.png', caption: 'Transparent subscription pricing section contrasting casual slots, popular bowls, and trial bundles', fit: 'cover' },
      { src: '/assets/fitbowl-checkout.png', caption: 'Live order builder with Razorpay checkout flow and WhatsApp confirmation option', fit: 'cover' },
      { src: '/assets/fitbowl-mobile.png', caption: 'Mobile weekly plan builder with interactive day/slot toggle matrix and add-on upsells', fit: 'contain' },
      { src: '/assets/fitbowl-product.jpg', caption: 'Overhead studio product photography styled to match the FitBowl aesthetic', fit: 'cover' },
    ],
    palette: ['#1D2912', '#4F6332', '#D4A13E', '#F4F1EA'],
    stack: ['React / Netlify', 'Razorpay (UPI / Cards)', 'WhatsApp Fallback', 'Admin Dashboard', 'Subscription UX', 'Food Photography'],
    highlights: [
      { label: 'Plan Durations', value: '4 Tiers', note: 'Trial, Weekly, 2-Wk & Monthly' },
      { label: 'Payment Status', value: 'Demo → Live', note: 'Swap keys for production' },
      { label: 'Ordering Channels', value: 'Web + WhatsApp', note: 'Built for local conversion' },
    ],
  },
  {
    slug: 'leeblu',
    title: 'Leeblu International',
    subtitle: 'Corporate website renovation for a global gypsum & sisal fiber exporter—rebuilt without source HTML.',
    sector: 'Global Trade & Manufacturing',
    status: 'Redesign & QA',
    year: '2026',
    url: 'https://leeblu.in',
    accent: '#4E9AD4',
    accentBg: '#0B1622',
    coverImage: '/assets/leeblu-hero.png',
    coverFit: 'cover',
    services: ['branding-identity', 'website-cms', 'seo', 'audits-and-care'],
    summary:
      'Renovated the live corporate website for Leeblu International & Trading Pvt Ltd without access to the original HTML source—integrating the HD brand logo, keeping all content across 12 product lines, adding a glassmorphism global-scale panel, and completing full cross-device QA.',
    challenge: {
      customer:
        'International B2B buyers needed immediate clarity on export capacity, clean dropdown access to 12 gypsum and sisal fiber product lines, and instant quote requests.',
      business:
        'The existing website had no editable source HTML, felt dated relative to 13+ active markets, and needed an executive redesign without losing existing copy or structure.',
    },
    modules: [
      { title: 'Source-Free Rebuild', desc: 'Extracted and restructured every live section into a clean, maintainable modern interface.' },
      { title: 'HD Logo Integration', desc: 'Balanced crisp vector-quality branding inside an elevated navigation bar.' },
      { title: 'Global Proof Panel', desc: 'Highlights 13+ Markets, 15,000 t monthly gypsum capacity, 2,000+ t sisal export, and 300+ workforce.' },
      { title: 'Product Line Navigation', desc: 'Structured dropdown organizing all 12 product lines alongside Gallery, Careers, and Request Quote CTA.' },
      { title: 'HQ & Contact Bar', desc: 'Prominent Kerala headquarters address, phone number, and social channel strip above the fold.' },
      { title: 'End-to-End QA Pass', desc: 'Verified spacing, contrast, mobile responsiveness, and interactive states.' },
    ],
    gallery: [
      { src: '/assets/leeblu-hero.png', caption: 'Redesigned Leeblu International & Trading hero featuring HD logo, sisal imagery, and global scale metrics', fit: 'cover' },
    ],
    palette: ['#0B1622', '#2B5B84', '#4E9AD4', '#FFFFFF'],
    stack: ['HTML / CSS / JS', 'Information Architecture', 'HD Logo System', 'Responsive QA'],
    highlights: [
      { label: 'Global Markets', value: '13+', note: 'Middle East, Asia & Africa' },
      { label: 'Product Lines', value: '12 Lines', note: 'Organized dropdown UX' },
      { label: 'Constraint', value: 'No Source HTML', note: 'Rebuilt from live site' },
    ],
  },
  {
    slug: 'mt-traders',
    title: 'MT Traders – Collections',
    subtitle: 'Custom B2B credit-collection dashboard & bilingual A4 brochure PDF pipeline for a Malabar Cements dealer.',
    sector: 'B2B Distribution & ERP Ops',
    status: 'Internal Tool',
    year: '2026',
    url: null,
    accent: '#D9A760',
    accentBg: '#16130E',
    coverImage: '/assets/showcase-01-erp-mt-traders.png',
    coverFit: 'cover',
    coverType: 'image',
    services: ['erp-services', 'enterprise-management', 'ai-automation', 'business-strategy'],
    summary:
      'Built a purpose-designed collections web dashboard for MT Traders (authorised dealer of Malabar Cements) to track local credit accounts and close monthly dues on time—paired with an automated HTML-to-A4-PDF bilingual (Malayalam & English) brochure renderer.',
    challenge: {
      customer:
        'Dealer staff needed immediate visibility on overdue local credit accounts before month-end closing without digging through scattered paper receipts and chats.',
      business:
        'Closing the distributor account with Malabar Cements each month depended on disciplined, predictable collections—moving from manual tracking to one structured web dashboard.',
    },
    modules: [
      { title: 'Credit Ledger Dashboard', desc: 'Centralized view of local credit clients, outstanding balances, and monthly closing targets.' },
      { title: 'Month-End Cutoff Workflow', desc: 'Structured status tracking designed to clear pending dues before supplier account cutoffs.' },
      { title: 'Bilingual Brochure Pipeline', desc: 'Automated HTML + CSS → A4 PDF generator (`brochure.html` + Swift renderer) supporting Malayalam & English cleanly.' },
      { title: 'Print-Exact Styling', desc: 'Configured exact A4 margins, typography, and print color rules ready for instant PDF sharing.' },
    ],
    gallery: [
      { src: '/assets/showcase-01-erp-mt-traders.png', caption: 'MT Traders Collections ERP dashboard UI & automated bilingual A4 brochure pipeline (illustrative data)', fit: 'cover' },
    ],
    palette: ['#16130E', '#3D3122', '#D9A760', '#F4F1EA'],
    stack: ['Web Dashboard', 'PostgreSQL', 'HTML-to-PDF Pipeline', 'Swift Renderer', 'Bilingual ML / EN'],
    highlights: [
      { label: 'Domain', value: 'B2B Credit ERP', note: 'Authorised cement dealer' },
      { label: 'PDF Engine', value: 'Automated', note: 'HTML → A4 print brochure' },
      { label: 'Database', value: 'PostgreSQL', note: 'Structured credit records' },
    ],
  },
  {
    slug: 'mj-player',
    title: 'MJ Player / NoirPlay',
    subtitle: 'Cinema-grade cross-platform video player engineered as both a web PWA and native macOS .app bundle.',
    sector: 'Software Product Design',
    status: 'Software Product',
    year: '2026',
    url: null,
    accent: '#E2AC4C',
    accentBg: '#121317',
    coverImage: '/assets/showcase-04-mj-player.png',
    coverFit: 'cover',
    services: ['custom-apps', 'branding-identity', 'design-experience'],
    summary:
      'Designed and built a distraction-free, power-user cinema video player across web (NoirPlay / MJ Player PWA) and native macOS (.app bundle)—combining local format playback and YouTube URL streaming with a 10-band equalizer, 300% audio boost, dual subtitles, A–B looping, ambilight glow, and a bespoke dark-glass icon.',
    challenge: {
      customer:
        'Viewers tired of clunky desktop players wanted every pro feature—dual subtitles, EQ, URL playback, skip-intro, and contact sheets—inside one minimal, keyboard-first interface.',
      business:
        'Deliver both an installable zero-setup web PWA and a compiled native macOS application sharing a unified visual identity and responsive controls.',
    },
    modules: [
      { title: 'Dual Web + macOS Build', desc: 'Packaged as both a progressive web app and a compiled native `MJ Player.app` bundle.' },
      { title: 'Universal Playback', desc: 'Drag-and-drop MP4, MOV, WebM, MKV*, folder playlists, SRT/VTT/ASS subtitles, and YouTube URLs.' },
      { title: 'Audio & Visual Engine', desc: '10-band equalizer, 300% volume boost, SVG sharpness filter, warmth tint, and ambilight canvas glow.' },
      { title: 'Power-User Controls', desc: 'Dual stacked subtitles, A–B loops, skip-intro button, up-next countdown, and 4×4 contact sheets.' },
      { title: 'Custom App Icon', desc: 'Sleek dark-glass squircle icon with subtle gold play mark and curved progress arc.' },
    ],
    gallery: [
      { src: '/assets/showcase-04-mj-player.png', caption: 'MJ Player / NoirPlay cross-platform interface with custom app icon, 10-band EQ & dual subtitles', fit: 'cover' },
      { src: '/assets/mj-player-icon.png', caption: 'Custom MJ Player macOS app icon with dark-glass finish and warm gold play indicator', fit: 'contain' },
    ],
    palette: ['#121317', '#23262E', '#E2AC4C', '#FFFFFF'],
    stack: ['Swift / macOS App', 'HTML / CSS / JS', 'Web Audio EQ', 'PWA & Service Worker', 'Canvas Ambilight'],
    highlights: [
      { label: 'Targets', value: 'Web + macOS', note: 'PWA & native .app bundle' },
      { label: 'Audio', value: '10-Band EQ', note: 'With 300% volume boost' },
      { label: 'Input', value: 'Local + URL', note: 'Folders, subs & YouTube' },
    ],
  },
];

export const getProjectBySlug = (slug) => PROJECTS.find((p) => p.slug === slug);
export const getProjectsByService = (serviceSlug) =>
  PROJECTS.filter((p) => p.services.includes(serviceSlug));
