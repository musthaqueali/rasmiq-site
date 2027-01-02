/* Runs after the Vite build and writes, from the same pages visitors see:
   - a complete HTML file for every address, text included, so search engines and AI tools
     that do not run JavaScript can read it
   - sitemap.xml, llms.txt and short redirect pages for addresses of the previous website
   - knowledge.txt, the text RASMIQ AI answers from */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { parse } from 'node-html-parser';
import { createServer } from 'vite';
import { ROUTES } from '../src/data/routes.js';
import { GUIDES } from '../src/data/guides.js';
import { schema, SITE } from './schema.mjs';

const MOVED = { '/work': '/works', '/industries': '/works', '/blog': '/works', '/career': '/about',
  '/pos/billing-software-kerala': '/pos',
  '/pos/malayalam': '/pos',
  '/malappuram': '/about',
  '/website-design-kerala': '/website-design',
  '/shopify-development-kerala': '/shopify-development',
  '/ai-automation-kerala': '/ai-automation',
};
const NOT_TEXT = 'footer, form, .head, .phead, .switch, .till, .floor, .cal, .visit, .scenes, .day-top, .day-grid, .day-hours, .day-now, .skip, output, .ai-total, .ai-inputs';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const put = async (path, text) => {
  const file = `dist${path}`;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, text);
};
const swap = (html, find, value) => {
  if (!find.test(html)) throw new Error(`index.html has no ${find}`);
  return html.replace(find, (_, a) => a + value);
};
globalThis.window = { matchMedia: () => ({ matches: true }), innerWidth: 1200 };

const base = await readFile('dist/index.html', 'utf8');
const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
try {
  const { renderPage, CONTACT, FOUNDER, SERVICES } = await vite.ssrLoadModule('/scripts/render.jsx');
  const known = [`${FOUNDER.role} of RASMIQ: ${FOUNDER.name}, LinkedIn ${FOUNDER.linkedin}`, `Contact: phone and WhatsApp ${CONTACT.phone}, email ${CONTACT.email}, address ${CONTACT.address}, open ${CONTACT.hours}, LinkedIn ${CONTACT.linkedin}, Instagram ${CONTACT.instagram}`];
  for (const [path, [title, text]] of Object.entries(ROUTES)) {
    const dom = parse(renderPage(path).replace(/></g, '> <').replace(/<small/g, ' <small'));
    dom.querySelectorAll('.ask').forEach((n) => n.remove());
    if (dom.querySelectorAll('h1').length !== 1) throw new Error(`${path} needs exactly one h1`);

    let html = swap(base, /(<title>)[^<]*/, esc(title));
    html = swap(html, /(<meta name="description" content=")[^"]*/, esc(text));
    html = swap(html, /(<meta property="og:title" content=")[^"]*/, esc(title));
    html = swap(html, /(<meta property="og:description" content=")[^"]*/, esc(text));
    html = swap(html, /(<meta property="og:url" content=")[^"]*/, SITE + path);
    // Links to the POS pages show the POS poster when shared on WhatsApp.
    if (/^\/pos(\/|$)/.test(path)) html = swap(html, /(<meta property="og:image" content=")[^"]*/, `${SITE}/share-pos.jpg`);
    html = swap(html, /(<link rel="canonical" href=")[^"]*/, SITE + path);
    html = swap(html, /(<html lang=")[^"]*/, GUIDES.find((g) => g.path === path)?.lang || 'en');
    html = html.replace('</head>', () => `<script type="application/ld+json">${schema(path, [title, text], { CONTACT, FOUNDER, SERVICES })}</script>\n  </head>`);
    html = html.replace('<div id="root"></div>', () => `<div id="root">${dom.toString()}</div>`);
    if (!html.includes('<h1')) throw new Error(`${path} was written without its text`);
    await put(path === '/' ? '/index.html' : `${path}.html`, html);
    // The same page for /pos/ as for /pos, which GitHub Pages would otherwise answer with 404.
    if (path !== '/') await put(`${path}/index.html`, html);

    dom.querySelectorAll(NOT_TEXT).forEach((n) => n.remove());
    dom.querySelectorAll('a').forEach((a) => {
      const to = a.getAttribute('href') || '';
      if (/^\/[a-z]/.test(to)) a.insertAdjacentHTML('beforeend', ` (${to})`);
    });
    const words = dom.structuredText.replace(/\n\s*\n+/g, '\n').trim();
    if (words.length < 100) throw new Error(`${path} gave almost no text`);
    known.push(`===== PAGE ${path}\n${title}. ${text}\n${words}`);
  }
  await put('/knowledge.txt', known.join('\n\n'));

  const line = (p) => `- [${ROUTES[p][0].split(' | ')[0]}](${SITE}${p}): ${ROUTES[p][1]}`;
  const all = Object.keys(ROUTES);
  await put('/llms.txt', `# RASMIQ

> Software company working with clients worldwide. Makes RASMIQ POS, billing software for shops, and builds websites, Shopify stores, apps, internal systems and AI automation.

- ${FOUNDER.role}: ${FOUNDER.name} (${FOUNDER.linkedin})
- Phone and WhatsApp: ${CONTACT.phone}
- Email: ${CONTACT.email}
- Address: ${CONTACT.address}
- Hours: ${CONTACT.hours}
- RASMIQ POS is available now, from ₹7,999 a year before GST, with a 14-day free trial at https://pos.rasmiq.com
- RASMIQ Dine (restaurants), Stay (hotels) and Health (clinics) are in development and not yet on sale

## Products
${['/pos', '/pos/guide', ...GUIDES.filter((g) => !g.company).map((g) => g.path), '/dine', '/stay', '/health'].map(line).join('\n')}

## Company
${['/services', ...GUIDES.filter((g) => g.company).map((g) => g.path), '/works', '/about', '/contact'].map(line).join('\n')}

## AI examples (what can be built, not client results)
${all.filter((p) => p.startsWith('/ai')).map(line).join('\n')}

## Client work
${all.filter((p) => p.startsWith('/projects/')).map(line).join('\n')}

## Full text
- [Text of every page](${SITE}/knowledge.txt)
`);
  await put('/404.html', base.replace('</head>', '<meta name="robots" content="noindex" />\n  </head>').replace(/\s*<link rel="canonical"[^>]*>/, ''));
  for (const [from, to] of Object.entries(MOVED)) {
    const moved = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved | RASMIQ</title><link rel="canonical" href="${SITE}${to}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><a href="${to}">This page has moved</a></body></html>\n`;
    await put(`${from}.html`, moved);
    await put(`${from}/index.html`, moved);
  }
  await put('/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.map((p) => `<url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
  console.log(`pages: ${all.length}, knowledge: ${known.join('\n\n').length} characters`);
} finally {
  await vite.close();
}
