/* Tells Bing and the other IndexNow search engines which pages to read again after a deploy.
   The key file in /public only proves that we own the site. It is meant to be public. */
import { readdir, readFile } from 'node:fs/promises';

const key = (await readdir('public')).find((f) => /^[0-9a-f]{32}\.txt$/.test(f)).slice(0, 32);
const urlList = [...(await readFile('sitemap.xml', 'utf8')).matchAll(/<loc>([^<]+)/g)].map((m) => m[1]);
const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'rasmiq.com', key, keyLocation: `https://rasmiq.com/${key}.txt`, urlList }),
});
console.log(`IndexNow: ${r.status} for ${urlList.length} pages`);
