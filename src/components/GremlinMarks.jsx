import { useEffect, useState, useRef } from 'react';

const BLOBS = [
  { fill: '#ff4f1f', name: 'pink' },
  { fill: '#c8f031', name: 'yellow' },
  { fill: '#2952ff', name: 'cyan' },
];

/* Signature 3 CMY eye-blob marks — pupils track the cursor & blink randomly! */
export function EyeTrio({ size = 28, gap = 4, hop = false, className = '' }) {
  const [blink, setBlink] = useState([false, false, false]);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onMove = (e) => {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const max = 2.6;
      const amt = Math.min(max, dist / 90);
      setOffset({ x: (dx / dist) * amt, y: (dy / dist) * amt });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    const timers = BLOBS.map((_, i) => {
      let t;
      const loop = () => {
        t = setTimeout(() => {
          setBlink((prev) => prev.map((v, idx) => (idx === i ? true : v)));
          setTimeout(() => {
            setBlink((prev) => prev.map((v, idx) => (idx === i ? false : v)));
            loop();
          }, 130);
        }, 2400 + Math.random() * 3400);
      };
      loop();
      return () => clearTimeout(t);
    });
    return () => timers.forEach((fn) => fn());
  }, []);

  return (
    <span
      ref={ref}
      className={`inline-flex items-center select-none ${className}`}
      style={{ gap }}
      aria-hidden="true"
    >
      {BLOBS.map((b, i) => (
        <span
          key={b.name}
          className={hop ? 'k-dot-hop inline-flex' : 'inline-flex'}
          style={hop ? { animationDelay: `${i * 0.22}s` } : undefined}
        >
          <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="19" fill={b.fill} />
            <g className={`mg-eye ${blink[i] ? 'is-blink' : ''}`}>
              <circle cx="14.5" cy="19.5" r="5.6" fill="#f2f1ec" stroke="#0e0e0e" strokeWidth="1.6" />
              <circle cx="25.5" cy="19.5" r="5.6" fill="#f2f1ec" stroke="#0e0e0e" strokeWidth="1.6" />
              <circle cx={14.5 + offset.x} cy={19.5 + offset.y} r="2.7" fill="#0e0e0e" />
              <circle cx={25.5 + offset.x} cy={19.5 + offset.y} r="2.7" fill="#0e0e0e" />
            </g>
          </svg>
        </span>
      ))}
    </span>
  );
}

/* Custom CMY cycling cursor for fine pointers */
export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState('');
  const [colorIdx, setColorIdx] = useState(0);
  const [enabled, setEnabled] = useState(false);
  const target = useRef({ x: -100, y: -100 });
  const current = useRef({ x: -100, y: -100 });
  const colors = ['#ff4f1f', '#c8f031', '#2952ff'];

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setEnabled(true);

    let raf;
    const loop = () => {
      current.current.x += (target.current.x - current.current.x) * 0.22;
      current.current.y += (target.current.y - current.current.y) * 0.22;
      setPos({ x: current.current.x, y: current.current.y });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY };
    };
    const onOver = (e) => {
      const labeled = e.target.closest?.('[data-cur]');
      if (labeled) {
        setLabel(labeled.getAttribute('data-cur') || '');
        setHover(true);
        return;
      }
      const interactive = e.target.closest?.('a, button, input, textarea, select, [role="tab"]');
      if (interactive) {
        setLabel('');
        setHover(true);
        setColorIdx((i) => (i + 1) % colors.length);
      } else {
        setLabel('');
        setHover(false);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`,
        backgroundColor: label ? '#0e0e0e' : hover ? colors[colorIdx] : '#0e0e0e',
        opacity: label ? 1 : hover ? 0.34 : 0.9,
        width: label ? 'auto' : hover ? 54 : 10,
        height: label ? 32 : hover ? 54 : 10,
        padding: label ? '0 14px' : 0,
      }}
      className="fixed top-0 left-0 z-[120] rounded-full pointer-events-none flex items-center justify-center font-mono text-[11px] uppercase tracking-[0.06em] text-paper whitespace-nowrap transition-[width,height,background-color,opacity] duration-200"
    >
      {label}
    </div>
  );
}

/* Preloader / Route transition curtain */
export function RouteCurtain({ routeKey }) {
  return (
    <div
      key={routeKey}
      aria-hidden="true"
      className="pt-curtain fixed inset-0 z-[110] bg-ink flex items-center justify-center pointer-events-none overflow-hidden"
    >
      <span className="mg-cond-62 text-[clamp(4rem,18vw,16rem)] text-paper/[0.12] select-none">
        RASMIQ
      </span>
    </div>
  );
}

export function RasmiqWordmark({ light = false, sizeClass = 'text-[28px]', dotClass = 'w-[6px] h-[6px]', className = '' }) {
  return (
    <span
      className={`inline-flex items-end gap-[3px] select-none leading-none ${className}`}
    >
      <span
        className={`mg-cond-62 ${sizeClass} ${light ? 'text-paper' : 'text-ink'}`}
        style={{ lineHeight: 0.78 }}
      >
        RASMIQ
      </span>
      <span
        className={`inline-block bg-pink shrink-0 ${dotClass}`}
        aria-hidden="true"
      />
    </span>
  );
}

export function CmyDots({ size = 8 }) {
  return (
    <span className="inline-flex items-center gap-1.5" aria-hidden="true">
      <span className="rounded-full bg-pink" style={{ width: size, height: size }} />
      <span className="rounded-full bg-yellow" style={{ width: size, height: size }} />
      <span className="rounded-full bg-cyan" style={{ width: size, height: size }} />
    </span>
  );
}
