import { useCallback, useState } from 'react';
import { CONTACT, ENQUIRY_URL, PRODUCTS, SERVICES, TURNSTILE_SITE_KEY } from '../data/site';
import Turnstile from './Turnstile';

export default function ContactForm({ subject = '', theme = 'dark' }) {
  const [token, setToken] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [round, setRound] = useState(0);
  const direct = Boolean(ENQUIRY_URL && TURNSTILE_SITE_KEY);
  const onToken = useCallback((t) => {
    setToken(t);
    if (t) setMsg('');
  }, []);
  const onError = useCallback(
    () => setMsg(`The security check could not load. Refresh the page, or write to ${CONTACT.email}.`),
    [],
  );

  const submit = async (e) => {
    e.preventDefault();
    const el = e.currentTarget;
    const how = e.nativeEvent.submitter?.value || (direct ? 'send' : 'whatsapp');
    if (TURNSTILE_SITE_KEY && !token) {
      setMsg('Please complete the “Verify you are human” check above, then send again.');
      return;
    }
    const f = Object.fromEntries(new FormData(el));
    if (how === 'send') {
      setBusy(true);
      setMsg('Sending…');
      let error = 'network';
      try {
        const r = await fetch(ENQUIRY_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: f.name, company: f.company, contact: f.contact, about: f.about, message: f.message, token }),
        });
        error = r.ok ? '' : (await r.json()).error;
      } catch { /* reported below */ }
      setBusy(false);
      setToken('');
      setRound((n) => n + 1);
      if (!error) el.reset();
      setMsg(!error
        ? 'Sent. Thank you, we reply within 24 hours.'
        : error === 'check'
          ? 'The security check was not accepted. Please complete it again and resend.'
          : `We could not send your message. Please use WhatsApp, or write to ${CONTACT.email}.`);
      return;
    }
    const text = [`Name: ${f.name}`, f.company && `Business: ${f.company}`, f.contact && `Reply to: ${f.contact}`, `About: ${f.about}`, '', f.message].filter((x) => x !== undefined && x !== false && x !== null).join('\n');
    if (how === 'email') {
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Enquiry: ${f.about}`)}&body=${encodeURIComponent(text)}`;
      setMsg('Your email app should now be open with the message ready. Press send there.');
    } else {
      window.open(`${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      setMsg('WhatsApp should now be open with the message ready. Press send there.');
    }
  };

  return (
    <form className={`form form-${theme}`} onSubmit={submit}>
      <div className="form-two">
        <label>Your name<input name="name" maxLength="100" autoComplete="name" required /></label>
        <label>Business name<input name="company" maxLength="150" autoComplete="organization" /></label>
      </div>
      {direct && <label>Phone or email<input name="contact" maxLength="150" placeholder="So we can reply" required /></label>}
      <label>
        What is this about?
        <select name="about" defaultValue={subject} required>
          <option value="" disabled>Choose one</option>
          <optgroup label="Products">{PRODUCTS.map((p) => <option key={p.id}>RASMIQ {p.name}</option>)}</optgroup>
          <optgroup label="Services">{SERVICES.map((s) => <option key={s.id}>{s.title}</option>)}</optgroup>
          <option>Something else</option>
        </select>
      </label>
      <label>Message<textarea name="message" rows="4" maxLength="5000" required /></label>
      {TURNSTILE_SITE_KEY && <Turnstile onToken={onToken} onError={onError} theme={theme} round={round} />}
      <div className="form-send">
        {direct && <button className="btn btn-main" value="send" disabled={busy}>{busy ? 'Sending…' : 'Send enquiry'}</button>}
        <button className={`btn ${direct ? 'btn-line' : 'btn-main'}`} value="whatsapp" disabled={busy}>Send on WhatsApp</button>
        {!direct && <button className="btn btn-line" value="email">Send by email</button>}
      </div>
      <p className="form-note" role="status">{msg || (direct ? 'Your enquiry is emailed to our team. This website does not store it.' : 'Your message opens in WhatsApp or your email app. This website does not store it.')}</p>
    </form>
  );
}
