import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface AnimatedNumberProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  delayMs?: number;
  replayOnReenter?: boolean;
}

export function AnimatedNumber({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  durationMs = 1100,
  delayMs = 0,
  replayOnReenter = true
}: AnimatedNumberProps) {
  const prefersReduced = useReducedMotion();
  const elementRef = useRef<HTMLSpanElement | null>(null);
  const activeRunRef = useRef(false);
  const completedRef = useRef(false);

  const startVal = decimals > 0 ? Math.min(0.1, value) : value >= 1 ? 1 : 0;
  const [display, setDisplay] = useState<number>(() => (prefersReduced ? value : startVal));

  useEffect(() => {
    if (prefersReduced) {
      completedRef.current = true;
      activeRunRef.current = false;
      setDisplay(value);
      return;
    }

    const node = elementRef.current;
    if (!node) return;

    let rafId = 0;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const cancelTimers = () => {
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
        timeoutId = undefined;
      }
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const startCount = () => {
      if (activeRunRef.current || completedRef.current) return;
      activeRunRef.current = true;
      setDisplay(startVal);

      const beginFrameLoop = () => {
        const startTime = performance.now();

        const tick = (now: number) => {
          const t = Math.min(1, (now - startTime) / durationMs);
          const eased = 1 - Math.pow(1 - t, 4);
          setDisplay(startVal + (value - startVal) * eased);

          if (t < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            activeRunRef.current = false;
            completedRef.current = true;
            setDisplay(value);
          }
        };

        rafId = requestAnimationFrame(tick);
      };

      if (delayMs > 0) {
        timeoutId = setTimeout(beginFrameLoop, delayMs);
      } else {
        beginFrameLoop();
      }
    };

    const resetForReplay = () => {
      if (!replayOnReenter) return;
      cancelTimers();
      activeRunRef.current = false;
      completedRef.current = false;
      setDisplay(startVal);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            resetForReplay();
          } else if (entry.intersectionRatio >= 0.2) {
            startCount();
          }
        }
      },
      { threshold: [0, 0.2] }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelTimers();
    };
  }, [prefersReduced, value, durationMs, delayMs, replayOnReenter]);

  return (
    <span ref={elementRef} className="tabular-nums">
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}
