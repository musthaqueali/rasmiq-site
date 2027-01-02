import { AI_EXAMPLES } from './ai.js';
import { GUIDES } from './guides.js';
import { PROJECTS } from './projects.js';

/* Title and description for every page. Also read by scripts/pages.mjs at build time. */
export const ROUTES = {
  '/': ['RASMIQ | Business software, websites and AI', 'RASMIQ is a software company working worldwide. We make RASMIQ POS billing software and build websites, Shopify stores, apps and AI.'],
  '/pos': ['Billing software for shops with GST and stock | RASMIQ POS', 'Billing software for retail and wholesale shops. Works offline, on computer and phone. From ₹7,999 a year, with a 14-day free trial.'],
  '/pos/guide': ['How to use RASMIQ POS, on computer and phone | RASMIQ', 'A simple guide to every feature of RASMIQ POS with pictures: billing, products, stock, GST, reports, Ask AI, settings and the phone version.'],
  '/dine': ['Restaurant billing and kitchen software | RASMIQ Dine', 'Coming soon: tables, kitchen tickets, recipes and bills for restaurants, cafés, bakeries and cloud kitchens.'],
  '/stay': ['Hotel and homestay management software | RASMIQ Stay', 'Coming soon: room calendar, check-in, housekeeping and guest billing for hotels, lodges and homestays.'],
  '/health': ['Clinic and hospital management software | RASMIQ Health', 'Coming soon: patients, appointments, wards, lab, pharmacy and invoices for clinics and hospitals.'],
  '/works': ['Website, Shopify and software projects | RASMIQ', 'Case studies from RASMIQ: a footwear store, a healthy-meal kitchen, a fibre exporter, a cement dealer and a video player.'],
  '/services': ['Website, Shopify and app development | RASMIQ', 'Company websites, Shopify stores, apps, internal systems, AI automation, brand design and monthly care from RASMIQ, for clients worldwide.'],
  '/about': ['About RASMIQ, a software company working worldwide', 'RASMIQ makes business software and delivers digital projects for clients worldwide.'],
  '/contact': ['Contact RASMIQ', 'Call or WhatsApp +91 70123 18459, or write to support@rasmiq.com. We reply within 24 hours.'],
  '/ai': ['AI for shops, restaurants, hotels and online stores | RASMIQ', 'Eight worked examples of AI in daily business: reorder lists, prep plans, guest messages, appointments, Shopify routines, carts, returns and listings.'],
  ...Object.fromEntries(AI_EXAMPLES.map((e) => [`/ai/${e.slug}`, [`${e.title} | RASMIQ`, e.short]])),
  ...Object.fromEntries(GUIDES.map((g) => [g.path, g.meta])),
  ...Object.fromEntries(PROJECTS.map((p) => [`/projects/${p.slug}`, [`${p.title} | RASMIQ work`, p.short]])),
};
