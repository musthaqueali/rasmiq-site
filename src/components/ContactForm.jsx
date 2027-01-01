import { useCallback, useState } from 'react';
import { CONTACT, PRODUCTS, SERVICES, TURNSTILE_SITE_KEY } from '../data/site';
import Turnstile from './Turnstile';

export default function ContactForm({ subject = '', theme = 'dark' }) {
  const [token, setToken] = useState('');
  const [msg, setMsg] = useState('');
  const onToken = useCallback((t) => {
    setToken(t);
    if (t) setMsg('');
  }, []);
  const onError = useCallback(
    () => setMsg(`The security check could not load. Refresh the page, or write to ${CONTACT.email}.`),
    [],
  );

  const submit = (e) => {
    e.preventDefault();
    if (TURNSTILE_SITE_KEY && !token) {
      setMsg('Please wait for the security check to finish, then send again.');
      return;
    }
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const text = [`Name: ${f.name}`, f.company && `Business: ${f.company}`, `About: ${f.about}`, '', f.message].filter((x) => x !== undefined && x !== false && x !== null).join('\n');
    if (e.nativeEvent.submitter?.value === 'email') {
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
        <label>Your name<input name="name" autoComplete="name" required /></label>
        <label>Business name<input name="company" autoComplete="organization" /></label>
      </div>
      <label>
        What is this about?
        <select name="about" defaultValue={subject} required>
          <option value="" disabled>Choose one</option>
          <optgroup label="Products">{PRODUCTS.map((p) => <option key={p.id}>RASMIQ {p.name}</option>)}</optgroup>
          <optgroup label="Services">{SERVICES.map((s) => <option key={s.id}>{s.title}</option>)}</optgroup>
          <option>Something else</option>
        </select>
      </label>
      <label>Message<textarea name="message" rows="4" required /></label>
      {TURNSTILE_SITE_KEY && <Turnstile onToken={onToken} onError={onError} theme={theme} />}
      <div className="form-send">
        <button className="btn btn-main" value="whatsapp">Send on WhatsApp</button>
        <button className="btn btn-line" value="email">Send by email</button>
      </div>
      <p className="form-note" role="status">{msg || 'Your message opens in WhatsApp or your email app. This website does not store it.'}</p>
    </form>
  );
}
