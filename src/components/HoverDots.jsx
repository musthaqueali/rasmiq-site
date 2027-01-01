import { useEffect, useRef } from 'react';

const STEP = 22;
const REACH = 135;
const TRAIL = 750;

/* Dots that light up around the cursor and fade behind it, on every page.
   Mouse only. Nothing runs while the cursor is still. */
export default function HoverDots() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let raf = 0;
    let trail = [];

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = (now) => {
      ctx.clearRect(0, 0, w, h);
      trail = trail.filter((p) => now - p.t < TRAIL);
      raf = trail.length ? requestAnimationFrame(draw) : 0;
      if (!raf) return;
      const xs = trail.map((p) => p.x);
      const ys = trail.map((p) => p.y);
      const x1 = Math.min(w, Math.max(...xs) + REACH);
      const y1 = Math.min(h, Math.max(...ys) + REACH);
      for (let y = Math.max(0, Math.floor((Math.min(...ys) - REACH) / STEP) * STEP); y <= y1; y += STEP) {
        for (let x = Math.max(0, Math.floor((Math.min(...xs) - REACH) / STEP) * STEP); x <= x1; x += STEP) {
          let v = 0;
          for (const p of trail) {
            const d = Math.hypot(x - p.x, y - p.y);
            if (d < REACH) v = Math.max(v, (1 - d / REACH) ** 1.5 * (1 - (now - p.t) / TRAIL) ** 1.4);
          }
          if (v > 0.03) {
            ctx.fillStyle = `rgba(190,190,190,${v.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, 1 + v * 1.1, 0, 7);
            ctx.fill();
          }
        }
      }
    };
    const move = (e) => {
      if (e.target.closest?.('.stage, .phero')) return; // these pictures have their own dots
      const last = trail[trail.length - 1];
      if (last && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 10) return;
      trail.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      if (trail.length > 24) trail.shift();
      raf ||= requestAnimationFrame(draw);
    };
    size();
    window.addEventListener('resize', size);
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      window.removeEventListener('pointermove', move);
    };
  }, []);
  return <canvas ref={ref} className="hover-dots" aria-hidden="true" />;
}
