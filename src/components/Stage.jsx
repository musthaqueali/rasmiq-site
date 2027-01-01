import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PHOTOS } from '../data/photos';
import { PRODUCTS } from '../data/site';
import DotPicture from './DotPicture';

const SCENES = { pos: ['shop', 'Shops'], dine: ['kitchen', 'Restaurants'], stay: ['hotel', 'Hotels'], health: ['hospital', 'Hospitals'] };
const PICS = PRODUCTS.map((p) => PHOTOS[SCENES[p.id][0]]);
const HOLD = 7000;

export default function Stage() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    if (!playing) return undefined;
    const id = setTimeout(() => setI((n) => (n + 1) % PRODUCTS.length), HOLD);
    return () => clearTimeout(id);
  }, [i, playing]);

  return (
    <section className="stage" style={{ '--hold': `${HOLD}ms` }}>
      <DotPicture photos={PICS} index={i} />
      <div className="wrap stage-in">
        <h1>We transform everyday businesses with AI.</h1>
        <div className="stage-side">
          <p>RASMIQ builds the software behind the counter, the kitchen, the front desk and the ward, and puts AI to work where it saves your team time.</p>
          <p className="acts"><a className="btn btn-main" href="#products">See our products</a><Link className="btn btn-line" to="/contact">Talk to us</Link></p>
        </div>
      </div>
      <div className="wrap scenes">
        {PRODUCTS.map((p, n) => (
          <button
            key={p.id}
            type="button"
            className={`t-${p.id} ${playing ? 'play' : ''}`}
            aria-pressed={n === i}
            onClick={() => { setPlaying(false); setI(n); }}
          >
            <b>{SCENES[p.id][1]}</b><span>RASMIQ {p.name}</span>
          </button>
        ))}
        <button type="button" className="scene-play" onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button>
      </div>
    </section>
  );
}
