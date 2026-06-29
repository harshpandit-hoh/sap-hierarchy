"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

/**
 * Lenis smooth scroll provider.
 *
 * Wraps the app in a single Lenis instance that intercepts wheel / touch
 * / keyboard scroll events and applies momentum-based smoothing. The
 * effect is subtle but immediately reads as "premium" — the page glides
 * instead of jumping.
 *
 * Honors `prefers-reduced-motion`: if the user has reduced motion enabled
 * at the OS level, Lenis is not initialized and native scroll is used.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 2.5,
      touchMultiplier: 1.5,
      lerp: 0.08,
      // Automatically allow native scroll inside nested scrollable containers
      // (drawers, modals, dropdowns) so Lenis doesn't lock them. Also respects
      // data-lenis-prevent on individual elements.
      allowNestedScroll: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
