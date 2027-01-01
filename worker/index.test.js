/* node --test worker/   Uses Cloudflare's real verify service with its published test keys.
   That key accepts any pass code, so a made-up one can only be tried against the live Worker.
   Only the email service is replaced, so nothing is sent. */
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import worker from './index.js';

const PASS = '1x0000000000000000000000000000000AA';
const FAIL = '2x0000000000000000000000000000000AA';
const SPENT = '3x0000000000000000000000000000000AA';
const good = { name: 'Asha', company: 'City Style', contact: 'asha@example.com', about: 'RASMIQ POS', message: 'Two counters.', token: 'XXXX.DUMMY.TOKEN.XXXX' };
const env = { TURNSTILE_SECRET_KEY: PASS, RESEND_API_KEY: 'test', SITE_ORIGIN: 'https://rasmiq.com', SITE_HOST: 'example.com', MAIL_FROM: 'a@b.c', MAIL_TO: 'support@rasmiq.com' };
const real = globalThis.fetch;
let mails;
let mailStatus;
beforeEach(() => {
  mails = [];
  mailStatus = 200;
  globalThis.fetch = (url, init) => {
    if (!String(url).startsWith('https://api.resend.com')) return real(url, init);
    mails.push(JSON.parse(init.body));
    return Promise.resolve(new Response('{}', { status: mailStatus }));
  };
});
const send = (body, e = {}, { method = 'POST', origin = 'https://rasmiq.com' } = {}) =>
  worker.fetch(new Request('https://w.test', { method, headers: origin ? { Origin: origin } : {}, body: method === 'POST' ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined }), { ...env, ...e });

test('genuine check: one email, reply goes to the visitor', async () => {
  const r = await send(good);
  assert.equal(r.status, 200);
  assert.equal(mails.length, 1);
  assert.equal(mails[0].reply_to, 'asha@example.com');
  assert.match(mails[0].text, /Two counters/);
});
for (const [name, body, e, opt, status] of [
  ['failed check', good, { TURNSTILE_SECRET_KEY: FAIL }, {}, 403],
  ['reused check', good, { TURNSTILE_SECRET_KEY: SPENT }, {}, 403],
  ['no pass code', { ...good, token: undefined }, {}, {}, 403],
  ['check from another website', good, { SITE_HOST: 'rasmiq.com' }, {}, 403],
  ['another website calling', good, {}, { origin: 'https://evil.example' }, 403],
  ['direct call without a site', good, {}, { origin: null }, 403],
  ['empty message', { ...good, message: ' ' }, {}, {}, 400],
  ['very long name', { ...good, name: 'x'.repeat(101) }, {}, {}, 400],
  ['broken data', '{', {}, {}, 400],
  ['JSON null', 'null', {}, {}, 400],
  ['GET', null, {}, { method: 'GET' }, 405],
]) {
  test(`${name}: refused, no email`, async () => {
    const r = await send(body, e, opt);
    assert.equal(r.status, status);
    assert.equal(mails.length, 0);
  });
}
test('phone number as contact: no reply address', async () => {
  await send({ ...good, contact: '+91 70000 00000' });
  assert.equal(mails[0].reply_to, undefined);
});
test('line breaks cannot reach the subject', async () => {
  await send({ ...good, name: 'A\r\nBcc: x@y.z' });
  assert.ok(!/[\r\n]/.test(mails[0].subject));
});
test('email service down: reported as not sent', async () => {
  mailStatus = 500;
  assert.equal((await send(good)).status, 502);
});
