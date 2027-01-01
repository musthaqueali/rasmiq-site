/* RASMIQ AI: node --test worker/   The website, Google and Cloudflare replies are stand-ins. */
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import worker from './index.js';
import { newSession, readSession } from './ask.js';

const ok = { limit: async () => ({ success: true }) };
const env = { TURNSTILE_SECRET_KEY: 'secret', GEMINI_API_KEY: 'google-key', ASK_MODEL: 'm', SITE_ORIGIN: 'https://rasmiq.com', POS_ORIGIN: 'https://pos.rasmiq.com', SITE_HOST: 'rasmiq.com', ASK_VISITOR: ok, ASK_ALL: ok };
let sent;
let human;
let google;
beforeEach(() => {
  sent = [];
  human = { success: true, hostname: 'rasmiq.com' };
  google = () => Response.json({ status: 'completed', steps: [{ type: 'thought', summary: [] }, { type: 'model_output', content: [{ type: 'text', text: 'POS starts at ₹7,999 a year.' }] }] });
  globalThis.fetch = async (url, init) => {
    const u = String(url);
    if (u.includes('siteverify')) return Response.json(human);
    if (u.endsWith('/knowledge.txt')) return new Response('===== PAGE /pos\nStarter ₹7,999');
    if (u.startsWith('https://pos.rasmiq.com')) return new Response('<style>x{}</style><p>Download&nbsp;for Mac</p>');
    sent.push({ url: u, headers: init.headers, body: JSON.parse(init.body) });
    return google();
  };
});
const send = async (body, e = {}, origin = 'https://rasmiq.com') => {
  const r = await worker.fetch(new Request('https://w.test/ask', { method: 'POST', headers: { Origin: origin }, body: JSON.stringify(body) }), { ...env, ...e });
  const text = await r.text();
  assert.ok(!text.includes('google-key'), 'the key must never be in a reply');
  return { status: r.status, ...JSON.parse(text) };
};

test('first question: check, answer and session', async () => {
  const r = await send({ question: 'Price?', token: 't', page: '/pos' });
  assert.equal(r.status, 200);
  assert.match(r.answer, /7,999/);
  assert.ok(await readSession(r.session, 'secret'));
  assert.match(sent[0].body.system_instruction, /Starter ₹7,999[\s\S]*Download for Mac/);
  assert.equal(sent[0].body.store, false);
  assert.ok(!sent[0].url.includes('google-key'));
});
test('next question: session is enough, history goes along', async () => {
  human = { success: false };
  const session = await newSession('secret');
  const r = await send({ question: 'And Pro?', session, history: [{ q: 'Price?', a: '₹7,999' }, null, { q: 5 }] });
  assert.equal(r.status, 200);
  assert.match(sent[0].body.input, /Visitor: Price\?[\s\S]*And Pro\?/);
});
for (const [name, body, e, status, error] of [
  ['no check', { question: 'x' }, {}, 403, 'check'],
  ['made-up session', { question: 'x', session: '9999999999999.a.b' }, {}, 403, 'check'],
  ['empty question', { question: ' ', token: 't' }, {}, 400, 'question'],
  ['very long question', { question: 'x'.repeat(601), token: 't' }, {}, 400, 'question'],
  ['no data', null, {}, 400, 'question'],
  ['key not saved yet', { question: 'x', token: 't' }, { GEMINI_API_KEY: undefined }, 503, 'off'],
  ['one visitor too fast', { question: 'x', token: 't' }, { ASK_VISITOR: { limit: async () => ({ success: false }) } }, 429, 'busy'],
  ['too many visitors', { question: 'x', token: 't' }, { ASK_ALL: { limit: async () => ({ success: false }) } }, 429, 'busy'],
]) {
  test(`${name}: refused, Google not called`, async () => {
    if (!body?.token) human = { success: false };
    const r = await send(body, e);
    assert.equal(r.status, status);
    assert.equal(r.error, error);
    assert.equal(sent.length, 0);
  });
}
test('another website: refused', async () => assert.equal((await send({ question: 'x', token: 't' }, {}, 'https://evil.example')).status, 403));
test('pass from another website: refused', async () => {
  human = { success: true, hostname: 'evil.example' };
  assert.equal((await send({ question: 'x', token: 't' })).status, 403);
});
test('old or changed sessions do not count', async () => {
  const s = await newSession('secret', Date.now() - 31 * 60 * 1000);
  assert.equal(await readSession(s, 'secret'), null);
  const [, id, sig] = (await newSession('secret')).split('.');
  assert.equal(await readSession(`9999999999999.${id}.${sig}`, 'secret'), null);
  assert.equal(await readSession(await newSession('other'), 'secret'), null);
});
test('Google is down, full or silent: reported, session kept', async () => {
  for (const [reply, status] of [[() => new Response('no', { status: 500 }), 502], [() => new Response('no', { status: 429 }), 429], [() => Response.json({ steps: [] }), 502], [() => { throw new Error('offline'); }, 502]]) {
    google = reply;
    const r = await send({ question: 'x', token: 't' });
    assert.equal(r.status, status);
    assert.ok(r.session);
  }
});
