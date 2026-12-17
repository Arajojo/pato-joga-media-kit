import { motion, useInView, animate } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { FormatIcon } from '../data';

const ease = [0.22, 1, 0.36, 1] as const;

/** Aparece subindo quando entra na tela. */
export function Reveal({ children, delay = 0, className, y = 28 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <Reveal className="section-title">
      <span className="kicker">{kicker}</span>
      <h2 className="outlined">{title}</h2>
      {children && <p className="section-sub">{children}</p>}
    </Reveal>
  );
}

const fmt = (n: number, decimals: number) =>
  n.toLocaleString('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** Número que conta de 0 até o valor quando aparece na tela. */
export function CountUp({ value, decimals = 0, prefix = '', suffix = '' }: { value: number; decimals?: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setShown(value); return; }
    const controls = animate(0, value, { duration: 1.8, ease, onUpdate: setShown });
    return () => controls.stop();
  }, [inView, value]);
  return (
    <span ref={ref} aria-label={`${prefix}${fmt(value, decimals)}${suffix}`}>
      <span aria-hidden="true">{prefix}{fmt(shown, decimals)}{suffix}</span>
    </span>
  );
}

/** Barra que cresce quando aparece na tela. */
export function GrowBar({ value, tone = 'blue', delay = 0 }: { value: number; tone?: 'blue' | 'yellow'; delay?: number }) {
  return (
    <div className={`bar bar--${tone}`}>
      <motion.div
        className="bar__fill"
        initial={{ width: 0 }}
        whileInView={{ width: `${Math.max(value, 1.5)}%` }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 1.2, delay, ease }}
      />
    </div>
  );
}

export function Cloud({ className, width = 220 }: { className?: string; width?: number }) {
  return (
    <svg className={`cloud ${className ?? ''}`} width={width} height={width / 2} viewBox="0 0 220 110" aria-hidden="true">
      <path d="M40 92 a28 28 0 0 1 8 -56 a40 40 0 0 1 74 -12 a34 34 0 0 1 58 24 a26 26 0 0 1 2 44 z" fill="#fff" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

export function Sparkle({ className, size = 40 }: { className?: string; size?: number }) {
  return (
    <svg className={`sparkle ${className ?? ''}`} width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 3 L24 16 L37 20 L24 24 L20 37 L16 24 L3 20 L16 16 Z" fill="#FFC400" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

export function RiotLogo({ size = 26, ring = 2 }: { size?: number; ring?: number }) {
  return (
    <span className="riot-logo" style={{ width: size, height: size, borderWidth: ring }}>
      <img src="/img/riot-logo.png" alt="Riot Games" />
    </span>
  );
}

const paths: Record<FormatIcon | 'mail' | 'copy' | 'check' | 'arrow' | 'menu' | 'close', ReactNode> = {
  video: <><rect x="3" y="5" width="14" height="14" rx="3" /><path d="M17 10l4-2.5v9L17 14" /></>,
  reels: <><rect x="3" y="3" width="18" height="18" rx="5" /><path d="M3 8h18M8 3l3 5M14 3l3 5" /><path d="M10 12v5l4-2.5z" /></>,
  stories: <><circle cx="12" cy="12" r="9" strokeDasharray="4 3" /><circle cx="12" cy="12" r="4" /></>,
  live: <><circle cx="12" cy="12" r="2.5" /><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14" /></>,
  event: <><path d="M4 8a2 2 0 0 0 0 4v5h16v-5a2 2 0 0 1 0-4V5H4z" /><path d="M14 5v12" strokeDasharray="2 2" /></>,
  youtube: <><rect x="2.5" y="5" width="19" height="14" rx="4" /><path d="M10 9v6l5-3z" /></>,
  pack: <><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M4 7.5l8 4.5 8-4.5M12 12v9" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M3 7l9 6 9-6" /></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2.5" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
};

export function Icon({ name, size = 24 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
