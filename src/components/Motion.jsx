import { useRef } from 'react';
import { motion, useScroll, useSpring, useMotionValue } from 'framer-motion';

export const EASE = [0.22, 1, 0.36, 1];

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 32, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-pink z-[95] pointer-events-none"
    />
  );
}

export function FadeUp({ children, delay = 0, className = '', distance = 20 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function MagneticButton({ children, className = '', strength = 0.2 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 280, damping: 20 });
  const sy = useSpring(y, { stiffness: 280, damping: 20 });

  const onMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* Geometric square-maze R mark (inspired by user's Palqar logo font reference) */
export function RasmiqGlyph({ size = 28, color = '#0B0F17', dotColor = '#0B0F17' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" className="shrink-0">
      {/* Outer architectural square-cut R frame with centered inner square dot */}
      <path
        d="M6 6H54V38H34.5L56 58H42L21.5 38H16V58H6V6ZM16 16V28H44V16H16Z"
        fill={color}
      />
      <rect x="26.5" y="19" width="7" height="6" fill={dotColor} />
      {/* Subtle geometric split notch on top stem matching angular stencil vibe */}
      <rect x="16" y="45" width="3" height="13" fill={color} opacity="0" />
    </svg>
  );
}

export function LogoMark({ light = false, showMotto = false, size = 'sm' }) {
  const color = light ? '#FFFFFF' : '#0B0F17';
  const dot = '#22B0E6';

  if (size === 'hero') {
    return (
      <div className="inline-flex items-center gap-5 sm:gap-7 select-none">
        <RasmiqGlyph size={112} color={color} dotColor={color} />
        <div className="text-left leading-none">
          <div
            className="font-bold tracking-[-0.02em] text-[clamp(3rem,8vw,5.6rem)] leading-[0.9]"
            style={{ fontFamily: 'var(--font-logo)', color }}
          >
            Rasmiq
          </div>
          <div
            className="font-normal tracking-[0.06em] text-[clamp(1rem,2vw,1.55rem)] mt-1.5"
            style={{ fontFamily: 'var(--font-logo)', color: light ? '#CBD5E1' : '#334155' }}
          >
            shaping what scales
          </div>
        </div>
      </div>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <RasmiqGlyph size={28} color={color} dotColor={dot} />
      <span className="leading-none text-left">
        <span
          className="block font-bold tracking-[0.01em] text-[20px]"
          style={{ fontFamily: 'var(--font-logo)', color }}
        >
          Rasmiq<span style={{ color: dot }}>.</span>
        </span>
        {showMotto && (
          <span
            className="block text-[9.5px] tracking-[0.08em] mt-0.5"
            style={{ fontFamily: 'var(--font-logo)', color: light ? '#CBD5E1' : '#64748B' }}
          >
            shaping what scales
          </span>
        )}
      </span>
    </span>
  );
}
