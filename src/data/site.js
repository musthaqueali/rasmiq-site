export const CONTACT = {
  phone: '+91 70123 18459',
  phoneHref: 'tel:+917012318459',
  whatsapp: 'https://wa.me/917012318459',
  email: 'support@rasmiq.com',
  address: 'Vazhakkad, Malappuram, Kerala 673640, India',
  hours: 'Every day, 9:30 am to 6:30 pm',
  linkedin: 'https://www.linkedin.com/company/145645224/',
  instagram: 'https://www.instagram.com/rasmiq_/',
};

export const FOUNDER = { name: 'Musthaque Ali', role: 'Founder and CEO', linkedin: 'https://www.linkedin.com/in/musthaqueali/',
  photo: '/photos/musthaque-ali.webp',
  about: 'Musthaque Ali is the founder and CEO of RASMIQ. The company makes RASMIQ POS, billing software that helps shops handle bills, stock and accounts in one place, and builds websites, online stores, apps and AI automation for clients worldwide. The idea behind RASMIQ is simple: business software should use plain words, so that someone new can start on the first day.' };

export const POS_APP = 'https://pos.rasmiq.com';
export const POS_DOWNLOAD = 'https://pos.rasmiq.com/download';

/* Public key of the Cloudflare Turnstile widget. Set the repository variable
   TURNSTILE_SITE_KEY on GitHub; the form shows the check once it is present. */
export const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || '';

/* Address of the Cloudflare Worker in /worker. Repository variable ENQUIRY_URL.
   Without it the form opens WhatsApp or email on the visitor's device instead. */
export const ENQUIRY_URL = import.meta.env.VITE_ENQUIRY_URL || '';

/* RASMIQ AI. Repository variable ASSISTANT = on, once the Worker has its GEMINI_API_KEY. */
export const ASSISTANT = Boolean(import.meta.env.VITE_ASSISTANT === 'on' && ENQUIRY_URL && TURNSTILE_SITE_KEY);

export const PRODUCTS = [
  { id: 'pos', name: 'POS', place: 'Shop', live: true, line: 'Billing, stock, GST and accounts for retail and wholesale.' },
  { id: 'dine', name: 'Dine', place: 'Restaurant', live: false, line: 'Tables, kitchen tickets and bills for restaurants, cafés and bakeries.' },
  { id: 'stay', name: 'Stay', place: 'Hotel', live: false, line: 'Rooms, housekeeping and guest bills for hotels, lodges and homestays.' },
  { id: 'health', name: 'Health', place: 'Hospital', live: false, line: 'Appointments, wards, lab, pharmacy and invoices for clinics and hospitals.' },
];

export const SERVICES = [
  { id: 'websites', title: 'Company websites', text: 'New corporate sites, and rebuilds of old ones even when the original files are lost.', items: ['Page planning and writing', 'Design for phone and desktop', 'Search setup and redirects', 'Editing access for your team'], work: 'leeblu' },
  { id: 'stores', title: 'Online stores', text: 'Shopify stores with a clean catalogue, Indian payment methods and bills that carry your brand.', items: ['Shopify theme design and build', 'Product photo and catalogue cleanup', 'Razorpay, UPI and card checkout', 'Branded invoices'], work: 'bosecage' },
  { id: 'apps', title: 'Web, mobile and desktop apps', text: 'Apps for your customers or your staff, from first screen design to release.', items: ['Customer ordering and shopping apps', 'Subscription and booking apps', 'Mac and Windows software', 'Connections to the tools you use'], work: 'fitbowl' },
  { id: 'systems', title: 'Internal business systems', text: 'Dashboards that replace the spreadsheet everyone is afraid to edit.', items: ['Credit and collections tracking', 'Stock, purchase and sales records', 'Tally and Zoho connections', 'Printed reports and brochures'], work: 'mt-traders' },
  { id: 'ai', title: 'AI and automation', text: 'The repeated work in your business, set up to run on its own and checked by people.', items: ['Replies to common order messages', 'Payment and renewal reminders', 'Invoices and reports made from live data', 'Product photos and lists sorted in bulk'], work: 'bosecage' },
  { id: 'brand', title: 'Brand and campaign design', text: 'A logo, type and colour system that works on a signboard, an invoice and a phone.', items: ['Logo and identity', 'Lettering in English, Arabic and other scripts', 'Product and campaign photography', 'Packaging and print'], work: 'bosecage' },
  { id: 'care', title: 'Reviews and monthly care', text: 'We check what you already have, fix what is broken and keep it running.', items: ['Website and store review', 'Security and backup checks', 'Search and speed fixes', 'Monthly updates and support'], work: 'leeblu' },
];

export const ROLES = [
  ['Shopify developer', 'Custom sections, speed work, catalogue moves and invoice templates.'],
  ['Brand and visual designer', 'Logos, packaging, campaign layouts and type in more than one script.'],
  ['Automation developer', 'n8n, Make, Shopify Flow and WhatsApp Business connections.'],
];
