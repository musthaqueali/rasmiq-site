import { useEffect, useRef } from 'react';
import { TURNSTILE_SITE_KEY } from '../data/site';

const SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let loading;
const load = () =>
  (loading ??= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = SRC;
    s.async = true;
    s.onload = () => resolve(window.turnstile);
    s.onerror = () => {
      loading = undefined;
      s.remove();
      reject(new Error('Cloudflare check did not load'));
    };
    document.head.append(s);
  }));

/* Cloudflare Turnstile. onToken gets a token on success, '' when it expires or fails. */
export default function Turnstile({ onToken, onError, theme = 'dark', round = 0, appearance = 'always' }) {
  const box = useRef(null);
  useEffect(() => {
    let id;
    let gone = false;
    load()
      .then((ts) => {
        if (gone) return;
        id = ts.render(box.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme,
          appearance,
          callback: onToken,
          'expired-callback': () => onToken(''),
          'error-callback': () => {
            onToken('');
            onError();
          },
        });
      })
      .catch(() => !gone && onError());
    return () => {
      gone = true;
      if (id !== undefined) window.turnstile?.remove(id);
    };
  }, [onToken, onError, theme, round, appearance]); // a new round gives a fresh check, because each pass works once
  return <div className="turnstile" ref={box} />;
}
