import { useEffect, useRef } from 'react';

/**
 * Subtle cursor-revealed dot-grid spotlight + fading trail (inspired by slsh.studio).
 * - Fixed pointer-events:none overlay; zero layout/color/copy changes.
 * - Desktop fine-pointer only; disabled under prefers-reduced-motion: reduce.
 * - Stops requestAnimationFrame automatically once trails fade out (0% idle CPU).
 */
export default function HoverDotGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const SPACING = 22;     // grid spacing matching slsh.studio (22-24 px)
    const RADIUS = 135;     // radial spotlight radius (~270 px diameter)
    const DOT_R = 1.25;     // crisp ~2.5 px diameter circle
    const TRAIL_MS = 750;   // trail fade-out duration (~600-800 ms)

    let W = 0;
    let H = 0;
    let dpr = 1;
    let raf = 0;
    let mx = -9999;
    let my = -9999;
    let active = false;
    let hoverStrength = 0;
    let lastMove = 0;
    const trail = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = (now) => {
      ctx.clearRect(0, 0, W, H);

      // Smooth fade-in while pointer is active inside window
      const target = active ? 1 : 0;
      hoverStrength += (target - hoverStrength) * 0.14;

      // Prune expired trail points
      while (trail.length && now - trail[0].t > TRAIL_MS) {
        trail.shift();
      }

      // Build list of active spotlight stamps (current pointer + fading trail)
      const stamps = [];
      if (hoverStrength > 0.01 && mx > -RADIUS && my > -RADIUS) {
        stamps.push({ x: mx, y: my, a: hoverStrength });
      }
      for (let i = 0; i < trail.length; i++) {
        const pt = trail[i];
        const age = (now - pt.t) / TRAIL_MS;
        const a = Math.pow(1 - age, 1.6) * 0.72;
        if (a > 0.02) stamps.push({ x: pt.x, y: pt.y, a });
      }

      if (stamps.length === 0) {
        raf = 0;
        return;
      }

      // Compute tight bounding box across all active stamps so we only draw nearby dots
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const s of stamps) {
        if (s.x - RADIUS < minX) minX = s.x - RADIUS;
        if (s.y - RADIUS < minY) minY = s.y - RADIUS;
        if (s.x + RADIUS > maxX) maxX = s.x + RADIUS;
        if (s.y + RADIUS > maxY) maxY = s.y + RADIUS;
      }

      const startX = Math.max(0, Math.floor(minX / SPACING) * SPACING);
      const endX = Math.min(W, Math.ceil(maxX / SPACING) * SPACING);
      const startY = Math.max(0, Math.floor(minY / SPACING) * SPACING);
      const endY = Math.min(H, Math.ceil(maxY / SPACING) * SPACING);

      // Draw crisp muted grey dots with smooth radial falloff
      for (let y = startY; y <= endY; y += SPACING) {
        for (let x = startX; x <= endX; x += SPACING) {
          let intensity = 0;
          for (let i = 0; i < stamps.length; i++) {
            const s = stamps[i];
            const dx = x - s.x;
            const dy = y - s.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < RADIUS * RADIUS) {
              const dist = Math.sqrt(distSq);
              const falloff = Math.pow(1 - dist / RADIUS, 1.55);
              const val = falloff * s.a;
              if (val > intensity) intensity = val;
            }
          }
          if (intensity > 0.025) {
            ctx.fillStyle = `rgba(116, 114, 108, ${(intensity * 0.62).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, DOT_R, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Keep running only while active or trail is fading
      if (active && now - lastMove < 2000) {
        raf = requestAnimationFrame(draw);
      } else if (trail.length > 0 || (hoverStrength > 0.01 && hoverStrength < 0.99)) {
        raf = requestAnimationFrame(draw);
      } else {
        raf = 0;
      }
    };

    const ensureLoop = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const now = performance.now();
      mx = e.clientX;
      my = e.clientY;
      active = true;
      lastMove = now;
      const prev = trail[trail.length - 1];
      if (!prev || Math.hypot(mx - prev.x, my - prev.y) > 10) {
        trail.push({ x: mx, y: my, t: now });
        if (trail.length > 24) trail.shift();
      }
      ensureLoop();
    };

    const onLeave = () => {
      active = false;
      ensureLoop();
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[15]"
    />
  );
}
