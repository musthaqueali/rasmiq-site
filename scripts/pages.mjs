/* Writes a real HTML file for every page, so links open with status 200 and
   show their own title and description in search results and shared links. */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { ROUTES } from '../src/data/routes.js';

const site = 'https://rasmiq.com';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const base = await readFile('dist/index.html', 'utf8');

for (const [path, [title, text]] of Object.entries(ROUTES)) {
  const html = base
    .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + esc(text))
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + esc(title))
    .replace(/(<meta property="og:description" content=")[^"]*/, (_, a) => a + esc(text))
    .replace(/(<link rel="canonical" href=")[^"]*/, (_, a) => a + site + path);
  const file = path === '/' ? 'dist/index.html' : `dist${path}.html`;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}
await writeFile('dist/404.html', base);
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(ROUTES).map((p) => `<url><loc>${site}${p}</loc></url>`).join('\n')}\n</urlset>\n`,
);
console.log(`pages: ${Object.keys(ROUTES).length}`);
