import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring
} from 'framer-motion';
import type { ReactNode, MouseEvent as ReactMouseEvent } from 'react';
import { useRef } from 'react';
import { EDITORIAL_EASE, VIEWPORT_ONCE } from '../utils/motion';

interface KineticTextProps {
  text: string;
  className?: string;
  delay?: number;
}

/**
 * Kinetic word/letter reveal with masked overflow for editorial headlines.
 */
export function KineticText({ text, className = '', delay = 0 }: KineticTextProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.62,
              delay: delay + idx * 0.055,
              ease: EDITORIAL_EASE
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

interface LetterPortalProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Letter portal / text masking reveal for About & editorial statements.
 */
export function LetterPortal({ children, className = '', delay = 0 }: LetterPortalProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.72, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Magnetic CTA wrapper using spring physics; disabled when reduced motion is preferred.
 */
export function MagneticButton({
  children,
  className = '',
  strength = 0.22
}: MagneticButtonProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface JellyCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Clean card wrapper (skew removed to preserve crisp typography and grid alignment).
 */
export function JellyCard({ children, className = '' }: JellyCardProps) {
  return <div className={className}>{children}</div>;
}

const PARTICLES = [
  { cx: 8, cy: 14, r: 2.5, color: '#d9a477', delay: 0 },
  { cx: 22, cy: 8, r: 1.8, color: '#d9a477', delay: 0.4 },
  { cx: 38, cy: 19, r: 2.2, color: '#b85c38', delay: 0.8 },
  { cx: 54, cy: 10, r: 3, color: '#d9a477', delay: 1.1 },
  { cx: 72, cy: 22, r: 2, color: '#252321', delay: 0.2 },
  { cx: 88, cy: 12, r: 2.6, color: '#b85c38', delay: 0.7 },
  { cx: 14, cy: 48, r: 2.2, color: '#d9a477', delay: 1.3 },
  { cx: 31, cy: 62, r: 1.8, color: '#d9a477', delay: 0.5 },
  { cx: 47, cy: 42, r: 2.4, color: '#252321', delay: 0.9 },
  { cx: 64, cy: 58, r: 2.8, color: '#b85c38', delay: 0.3 },
  { cx: 81, cy: 46, r: 2, color: '#d9a477', delay: 1.0 },
  { cx: 93, cy: 66, r: 2.5, color: '#d9a477', delay: 0.6 },
  { cx: 12, cy: 82, r: 2.4, color: '#b85c38', delay: 0.2 },
  { cx: 44, cy: 86, r: 2.1, color: '#252321', delay: 0.8 },
  { cx: 76, cy: 84, r: 2.6, color: '#d9a477', delay: 1.2 }
];

/**
 * GPU-friendly SVG particle scatter around Hero typography.
 */
export function ParticleScatter() {
  const prefersReduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
    >
      {PARTICLES.map((p, idx) =>
        prefersReduced ? (
          <circle key={idx} cx={p.cx} cy={p.cy} r={p.r * 0.32} fill={p.color} opacity={0.35} />
        ) : (
          <motion.circle
            key={idx}
            cx={p.cx}
            cy={p.cy}
            r={p.r * 0.32}
            fill={p.color}
            initial={{ opacity: 0.15, scale: 0.8 }}
            animate={{
              opacity: [0.2, 0.55, 0.2],
              y: [0, -1.8, 0],
              x: [0, idx % 2 === 0 ? 1.2 : -1.2, 0]
            }}
            transition={{
              duration: 5 + (idx % 4),
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut'
            }}
          />
        )
      )}
    </svg>
  );
}
