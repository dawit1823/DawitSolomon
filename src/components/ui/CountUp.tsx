import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

interface CountUpProps {
  value: string;
}

function formatFrame(template: string, progress: number): string {
  if (progress >= 1) return template;

  if (template === '3+') {
    return `${Math.round(3 * progress)}+`;
  }

  if (template === '2022–2026') {
    const year = Math.round(2022 + 4 * progress);
    return `2022–${year}`;
  }

  if (template === '~2 software · ~5 websites') {
    const sw = Math.round(2 * progress);
    const sites = Math.round(5 * progress);
    return `~${sw} software · ~${sites} websites`;
  }

  if (template === '3.17 / 4.0') {
    const gpa = (3.17 * progress).toFixed(2);
    return `${gpa} / 4.0`;
  }

  return template;
}

export default function CountUp({ value }: CountUpProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();

  const [display, setDisplay] = useState<string>(() =>
    prefersReduced ? value : formatFrame(value, 0)
  );

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    if (!inView) return;

    let frameId = 0;
    const duration = 950;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(formatFrame(value, eased));
      if (t < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [inView, prefersReduced, value]);

  return <span ref={ref}>{display}</span>;
}
