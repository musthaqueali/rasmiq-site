import { ask } from './ask.js';

/* Receives an enquiry from rasmiq.com, asks Cloudflare whether the visitor's check
   is genuine, and only then emails it. Questions to RASMIQ AI arrive at /ask and go to ask.js.
   Runs as a Cloudflare Worker.
   Secrets (set in Cloudflare, never in this repository): TURNSTILE_SECRET_KEY, RESEND_API_KEY, MAIL_TO.
   MAIL_TO must be the address of the Resend account until rasmiq.com is verified there. */
const VERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const LIMITS = { name: 100, company: 150, contact: 150, about: 80, message: 5000 };
const REQUIRED = ['name', 'contact', 'about', 'message'];

/* True when Cloudflare confirms this pass came from a visitor on our own site. */
async function verify(token, request, env) {
  if (typeof token !== 'string' || !token || token.length > 2048) return false;
  const checked = await fetch(VERIFY, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip: request.headers.get('CF-Connecting-IP') || undefined }),
  }).then((r) => r.json());
  if (checked.success && checked.hostname === env.SITE_HOST) return true;
  console.log('check refused', checked['error-codes'], checked.hostname);
  return false;
}

const line = (s) => s.replace(/[\r\n\t]+/g, ' ').trim();

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const allowed = origin === env.SITE_ORIGIN;
    const headers = {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': env.SITE_ORIGIN,
      Vary: 'Origin',
    };
    const reply = (status, error, more) => new Response(JSON.stringify({ ...(error ? { ok: false, error } : { ok: true }), ...more }), { status, headers });

    if (!allowed) return reply(403, 'origin');
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: { ...headers, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' } });
    }
    if (request.method !== 'POST') return reply(405, 'method');

    const raw = await request.text();
    if (raw.length > 20000) return reply(413, 'size');
    let body;
    try {
      body = JSON.parse(raw);
    } catch {
      return reply(400, 'format');
    }
    if (new URL(request.url).pathname === '/ask') {
      try {
        return await ask(body || {}, request, env, reply, (token) => verify(token, request, env));
      } catch (e) {
        console.log('ask failed', e.message);
        return reply(502, 'model');
      }
    }

    const form = {};
    for (const [key, max] of Object.entries(LIMITS)) {
      const value = typeof body?.[key] === 'string' ? body[key].trim() : '';
      if (value.length > max || (!value && REQUIRED.includes(key))) return reply(400, key);
      form[key] = key === 'message' ? value : line(value);
    }
    try {
      if (!(await verify(body.token, request, env))) return reply(403, 'check');

      const isEmail = /^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(form.contact);
      const sent = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: env.MAIL_FROM,
          to: [env.MAIL_TO],
          ...(isEmail && { reply_to: form.contact }),
          subject: `Website enquiry: ${form.about} (${form.name})`,
          text: `Name: ${form.name}\nBusiness: ${form.company || 'Not given'}\nReply to: ${form.contact}\nAbout: ${form.about}\n\n${form.message}\n`,
        }),
      });
      if (!sent.ok) {
        console.log('email refused', sent.status, (await sent.text()).slice(0, 300));
        return reply(502, 'email');
      }
      return reply(200);
    } catch (e) {
      console.log('failed', e.message);
      return reply(502, 'email');
    }
  },
};
