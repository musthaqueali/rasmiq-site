import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { DAY } from '../data/day';
import { PRODUCTS } from '../data/site';

/* The visitor's own time. Late at night, when most places are shut, show lunch instead. */
const nowMinutes = () => {
  const d = new Date();
  const m = d.getHours() * 60 + d.getMinutes();
  return m >= 9 * 60 && m < 22 * 60 ? m : 13 * 60 + 10;
};
const clock = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const at = (rows, m) => rows.find(([a, b]) => m >= a * 60 && m < b * 60) || rows[rows.length - 1];

export default function DayBoard() {
  const [t, setT] = useState(nowMinutes);
  const raf = useRef(0);

  /* On arrival the line travels once from midnight to the visitor's own time. */
  useEffect(() => {
    if (document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const end = nowMinutes();
    let start;
    const tick = (ts) => {
      start ??= ts;
      const p = Math.min((ts - start) / 1800, 1);
      setT(Math.round(end * (1 - (1 - p) ** 4)));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const move = (m) => {
    cancelAnimationFrame(raf.current);
    setT(m);
  };

  return (
    <div className="day" style={{ '--t': t / 1440 }}>
      <div className="day-top">
        <output className="day-clock" htmlFor="day-range">{clock(t)}</output>
        <p>One ordinary day in four businesses. Drag the line to any hour.</p>
      </div>

      <div className="day-grid">
        <div className="day-lanes" aria-hidden="true">
          {PRODUCTS.map((p) => (
            <div className={`lane t-${p.id}`} key={p.id}>
              {DAY[p.id].map((s) => (
                <span
                  key={s[0]}
                  className={`${at(DAY[p.id], t) === s ? 'on' : ''} ${s[2] === 'Closed' ? 'shut' : ''}`}
                  style={{ width: `${((s[1] - s[0]) / 24) * 100}%` }}
                >
                  {s[1] - s[0] > 1 && <em>{s[2]}</em>}
                </span>
              ))}
            </div>
          ))}
          <div className="day-line" />
        </div>
        <input
          id="day-range"
          className="day-range"
          type="range"
          min="0"
          max="1439"
          step="5"
          value={t}
          onChange={(e) => move(Number(e.target.value))}
          aria-label="Time of day"
          aria-valuetext={clock(t)}
        />
        <div className="day-hours" aria-hidden="true">
          {[0, 3, 6, 9, 12, 15, 18, 21].map((h) => <span key={h}>{clock(h * 60)}</span>)}
        </div>
      </div>

      <div className="day-now">
        {PRODUCTS.map((p) => {
          const s = at(DAY[p.id], t);
          return (
            <Link to={`/${p.id}`} className={`t-${p.id}`} key={p.id}>
              <strong>{p.place}<small>RASMIQ {p.name}</small></strong>
              <p>{s[3]}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
