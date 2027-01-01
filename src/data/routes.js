import { AI_EXAMPLES } from './ai.js';
import { PROJECTS } from './projects.js';

/* Title and description for every page. Also read by scripts/pages.mjs at build time. */
export const ROUTES = {
  '/': ['RASMIQ | AI and software for shops, restaurants, hotels and hospitals', 'RASMIQ transforms everyday businesses with AI and software: products for shops, restaurants, hotels and hospitals, and designs websites, online stores, apps and internal systems.'],
  '/pos': ['RASMIQ POS | Billing, stock, GST and accounts for shops', 'Shop billing software for Indian retail and wholesale. Works offline, in English and Malayalam. 14-day free trial.'],
  '/dine': ['RASMIQ Dine | Restaurant tables, kitchen and billing', 'Coming soon: tables, kitchen tickets, recipes and bills for restaurants, cafés, bakeries and cloud kitchens.'],
  '/stay': ['RASMIQ Stay | Rooms, housekeeping and guest bills', 'Coming soon: room calendar, check-in, housekeeping and guest billing for hotels, lodges and homestays.'],
  '/health': ['RASMIQ Health | Clinic and hospital management', 'Coming soon: patients, appointments, wards, lab, pharmacy and invoices for clinics and hospitals.'],
  '/works': ['Work | RASMIQ', 'Case studies from RASMIQ in retail, food, export, distribution and software.'],
  '/services': ['Services | RASMIQ', 'AI and automation, company websites, online stores, apps, internal systems, brand design and monthly care.'],
  '/about': ['About | RASMIQ', 'RASMIQ makes business software and delivers digital projects for clients in India and abroad.'],
  '/contact': ['Contact | RASMIQ', 'Call, WhatsApp or email RASMIQ. We reply within 24 hours.'],
  '/ai': ['AI for shops, restaurants, hotels, clinics and online stores | RASMIQ', 'Eight worked examples of AI in daily business: reorder lists, prep plans, guest messages, appointments, Shopify routines, carts, returns and listings.'],
  ...Object.fromEntries(AI_EXAMPLES.map((e) => [`/ai/${e.slug}`, [`${e.title} | RASMIQ`, e.short]])),
  ...Object.fromEntries(PROJECTS.map((p) => [`/projects/${p.slug}`, [`${p.title} | RASMIQ work`, p.short]])),
};
