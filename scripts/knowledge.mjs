/* Writes dist/knowledge.txt: the words of every page, as a visitor reads them.
   RASMIQ AI answers from this file, and every deploy writes it again. */
import { writeFile } from 'node:fs/promises';
import { parse } from 'node-html-parser';
import { createServer } from 'vite';
import { ROUTES } from '../src/data/routes.js';

const NOT_TEXT = 'footer, form, .head, .phead, .switch, .till, .floor, .cal, .visit, .scenes, .day-top, .day-grid, .day-hours, .day-now, .ask, .skip, output, .ai-total, .ai-inputs';
globalThis.window = { matchMedia: () => ({ matches: true }), innerWidth: 1200 };

const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
try {
  const { renderPage, CONTACT } = await vite.ssrLoadModule('/scripts/render.jsx');
  const parts = [`Contact: phone and WhatsApp ${CONTACT.phone}, email ${CONTACT.email}, LinkedIn ${CONTACT.linkedin}, Instagram ${CONTACT.instagram}`];
  for (const [path, [title, text]] of Object.entries(ROUTES)) {
    const dom = parse(renderPage(path).replace(/></g, '> <').replace(/<small/g, ' <small'));
    dom.querySelectorAll(NOT_TEXT).forEach((n) => n.remove());
    dom.querySelectorAll('a').forEach((a) => {
      const to = a.getAttribute('href') || '';
      if (/^\/[a-z]/.test(to)) a.insertAdjacentHTML('beforeend', ` (${to})`);
    });
    const words = dom.structuredText.replace(/\n\s*\n+/g, '\n').trim();
    if (words.length < 100) throw new Error(`${path} gave almost no text`);
    parts.push(`===== PAGE ${path}\n${title}. ${text}\n${words}`);
  }
  const out = parts.join('\n\n');
  await writeFile('dist/knowledge.txt', out);
  console.log(`knowledge: ${Object.keys(ROUTES).length} pages, ${out.length} characters`);
} finally {
  await vite.close();
}
