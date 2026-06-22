"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  /** Final target value. */
  to: number;
  /** Optional starting value, defaults to 0. */
  from?: number;
  /** Duration in ms. */
  duration?: number;
  /** Decimal places to render. */
  decimals?: number;
  /** Format the displayed value (e.g. currency). */
  format?: (n: number) => string;
  className?: string;
  /** Reset the animation when `to` changes (default true). */
  animateOnChange?: boolean;
}

/**
 * Smoothly tweens a number from `from` to `to` using an easeOutCubic curve.
 * Used for KPI cards so values feel "alive" on load and refresh.
 */
export function CountUp({
  to,
  from = 0,
  duration = 900,
  decimals = 0,
  format,
  className,
  animateOnChange = true,
}: CountUpProps) {
  const [display, setDisplay] = useState(from);
  const fromRef = useRef(from);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    if (!animateOnChange && fromRef.current !== from) {
      // skip animation, just snap
    }
    fromRef.current = from;
    startRef.current = null;
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    const tick = (ts: number) => {
      if (startRef.current === null) startRef.current = ts;
      const elapsed = ts - startRef.current;
      const t = Math.min(1, elapsed / duration);
      const eased = easeOutCubic(t);
      const value = fromRef.current + (to - fromRef.current) * eased;
      setDisplay(value);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(to);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [to, from, duration, animateOnChange]);

  const text = format
    ? format(display)
    : display.toLocaleString("en-IN", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });

  return <span className={className}>{text}</span>;
}
