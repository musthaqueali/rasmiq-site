import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CONTACT, ENQUIRY_URL } from '../data/site';
import Turnstile from './Turnstile';

/* An R in dots, the way the rest of the site draws with dots. */
const R = ['11110', '10001', '10001', '11110', '10100', '10010', '10001'];
export function AskIcon({ busy = false }) {
  return (
    <svg className={`ask-icon ${busy ? 'busy' : ''}`} viewBox="0 0 15 15" aria-hidden="true">
      {R.flatMap((row, y) => [...row].map((on, x) => on === '1' && <circle key={`${x}${y}`} cx={1.2 + x * 2.05} cy={1.35 + y * 2.05} r=".86" style={{ animationDelay: `${(x + y) * 90}ms` }} />))}
      <rect x="11.9" y="11.9" width="2.6" height="2.6" />
    </svg>
  );
}

const STARTERS = {
  pos: ['What does POS cost?', 'Does it work without internet?', 'Can it print GST bills?'],
  dine: ['What will Dine do?', 'Is Dine ready to use?', 'Can guests order by QR code?'],
  stay: ['What will Stay do?', 'Is Stay ready to use?', 'Can AI answer my guests?'],
  health: ['What will Health do?', 'Is Health ready to use?', 'Can AI reduce missed appointments?'],
  home: ['Which product suits my shop?', 'What does RASMIQ POS cost?', 'How can AI help my online store?'],
};

/* Answers may link only to our own pages and contact addresses. Anything else stays plain text. */
const LINK = /\[([^\]\n]{1,80})\]\((\/[a-z0-9/#-]*|https:\/\/pos\.rasmiq\.com[a-z0-9/-]*|https:\/\/wa\.me\/917012318459|https:\/\/www\.(?:linkedin|instagram)\.com\/[\w/-]+|tel:\+917012318459|mailto:support@rasmiq\.com)\)/g;
function Line({ text, onGo }) {
  const bold = (t, k) => t.split(/\*\*(.+?)\*\*/g).map((x, i) => (i % 2 ? <strong key={`${k}-${i}`}>{x}</strong> : x.replace(/\*\*/g, '')));
  const out = [];
  let at = 0;
  for (const m of text.matchAll(LINK)) {
    out.push(bold(text.slice(at, m.index), m.index));
    const label = m[1].replace(/\*\*/g, '');
    out.push(m[2].startsWith('/')
      ? <Link key={m.index} to={m[2]} onClick={onGo}>{label}</Link>
      : <a key={m.index} href={m[2]}>{label}</a>);
    at = m.index + m[0].length;
  }
  return <>{out}{bold(text.slice(at), 'end')}</>;
}
/* Paragraphs, "- " lists and bold words. */
function Answer({ text, onGo }) {
  const blocks = [];
  for (const line of text.split('\n').map((l) => l.trim()).filter(Boolean)) {
    const item = line.match(/^[-*•]\s+(.*)/);
    const prev = blocks[blocks.length - 1];
    if (!item) blocks.push(line);
    else if (Array.isArray(prev)) prev.push(item[1]);
    else blocks.push([item[1]]);
  }
  return blocks.map((b, i) => (Array.isArray(b)
    ? <ul key={i}>{b.map((l, n) => <li key={n}><Line text={l} onGo={onGo} /></li>)}</ul>
    : <p key={i}><Line text={b} onGo={onGo} /></p>));
}

const ERRORS = {
  check: 'The security check was not accepted. Please send your question again.',
  busy: 'Many questions are coming in right now. Please try again in a minute.',
};

export default function Ask() {
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false); // the check loads the first time the window opens
  const [talk, setTalk] = useState([]); // { q, a?, error? }
  const [text, setText] = useState('');
  const [token, setToken] = useState('');
  const [round, setRound] = useState(0);
  const [blocked, setBlocked] = useState(false);
  const session = useRef('');
  const log = useRef(null);
  const input = useRef(null);
  const launcher = useRef(null);
  const { pathname } = useLocation();
  const last = talk[talk.length - 1];
  const waiting = Boolean(last && !last.a && !last.error);

  const onToken = useCallback((t) => {
    setToken(t);
    if (t) setBlocked(false);
  }, []);
  const onError = useCallback(() => setBlocked(true), []);
  const finish = useCallback((more) => setTalk((all) => all.map((x, i) => (i === all.length - 1 ? { ...x, ...more } : x))), []);

  const show = () => {
    setOpen(true);
    setUsed(true);
  };
  const hide = useCallback(() => {
    setOpen(false);
    launcher.current?.focus();
  }, []);
  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [talk, open]);

  const ask = (q) => {
    const question = q.trim();
    if (!question || waiting) return;
    setText('');
    setTalk((all) => [...all, { q: question }]);
  };

  /* Sends the waiting question as soon as there is a session or a fresh check. */
  const sending = useRef(false);
  useEffect(() => {
    if (!waiting || sending.current) return;
    if (!session.current && !token) {
      if (blocked) finish({ error: `The security check could not load. Please write to ${CONTACT.email}.` });
      return;
    }
    sending.current = true;
    const spent = !session.current;
    (async () => {
      let data = {};
      try {
        const r = await fetch(`${ENQUIRY_URL}/ask`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            question: last.q,
            history: talk.filter((x) => x.a).slice(-6).map(({ q, a }) => ({ q, a })),
            page: pathname,
            ...(session.current ? { session: session.current } : { token }),
          }),
        });
        data = await r.json();
      } catch { /* reported below */ }
      sending.current = false;
      if (data.session) session.current = data.session;
      if (data.error === 'check') session.current = '';
      if (spent || data.error === 'check') {
        setToken('');
        setRound((n) => n + 1);
      }
      if (data.error === 'check' && !spent) return; // the session ran out: a new check sends the same question again
      finish(data.ok ? { a: data.answer } : { error: ERRORS[data.error] || 'I could not get an answer just now. Please try again, or ask a person:' });
    })();
  }, [waiting, token, blocked, last, talk, pathname, finish]);

  const starters = STARTERS[pathname.split('/')[1]] || STARTERS.home;
  return (
    <div className="ask">
      <button ref={launcher} className="ask-open" onClick={open ? hide : show} aria-expanded={open} aria-controls="ask-panel" aria-label={open ? 'Close RASMIQ AI' : 'Ask RASMIQ AI'} title="RASMIQ AI">
        <AskIcon />
      </button>
      <section id="ask-panel" className="ask-panel" role="dialog" aria-label="RASMIQ AI" hidden={!open} onKeyDown={(e) => e.key === 'Escape' && hide()}>
        <header><AskIcon busy={waiting} /><h2>RASMIQ AI</h2><button onClick={hide} aria-label="Close chat"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 4 12 12M16 4 4 16" /></svg></button></header>
        <div className="ask-log" ref={log} role="log" aria-live="polite" tabIndex="0" aria-label="Conversation">
          <div className="ask-a"><p className="ask-hello">What would you like to know?</p><p>Ask about products, prices or how AI can help your business. Any language is fine.</p></div>
          {!talk.length && <div className="ask-starters">{starters.map((s) => <button key={s} onClick={() => ask(s)}>{s}</button>)}</div>}
          {talk.map((x, i) => (
            <div key={i}>
              <p className="ask-q">{x.q}</p>
              {x.a && <div className="ask-a"><Answer text={x.a} onGo={() => window.innerWidth < 800 && setOpen(false)} /></div>}
              {x.error && <p className="ask-a ask-error">{x.error} <a href={CONTACT.whatsapp}>WhatsApp</a></p>}
              {!x.a && !x.error && <p className="ask-a ask-wait">{session.current || token || sending.current ? 'Looking through our website…' : 'One moment. If a “Verify you are human” box shows below, please tick it.'}</p>}
            </div>
          ))}
        </div>
        {used && <Turnstile onToken={onToken} onError={onError} theme="light" round={round} appearance="interaction-only" />}
        <form onSubmit={(e) => { e.preventDefault(); ask(text); }}>
          <label className="skip" htmlFor="ask-text">Your question</label>
          <input id="ask-text" ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength="600" placeholder="Type your question" autoComplete="off" enterKeyHint="send" />
          <button aria-label="Send question" disabled={waiting || !text.trim()}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 16V4M4.5 9.5 10 4l5.5 5.5" /></svg></button>
        </form>
        <p className="ask-note">AI answers (Google Gemini) can be wrong. Please don’t share personal, medical or payment details.</p>
      </section>
    </div>
  );
}
