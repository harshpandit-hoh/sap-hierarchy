"use client";

import { useEffect, useRef, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register once on the client.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface UseGsapEntranceOptions {
  /** Stagger between child elements in seconds. */
  stagger?: number;
  /** Duration of each element's animation in seconds. */
  duration?: number;
  /** Y offset to animate from (px). */
  y?: number;
  /** Delay before the timeline starts (s). */
  delay?: number;
  /** Trigger scroll-based reveal instead of on-mount. */
  scroll?: boolean;
  /** CSS selector for the children to stagger. */
  childSelector?: string;
  /** Ease curve — defaults to a premium "power3.out". */
  ease?: string;
}

/**
 * GSAP entrance animation hook.
 *
 * Attach the returned ref to a container. On mount (or on scroll-into-view
 * if `scroll` is true), the container's children matching `childSelector`
 * fade and rise into place with a staggered timeline.
 *
 * Falls back gracefully when `prefers-reduced-motion` is set — elements
 * are shown immediately with no motion.
 */
export function useGsapEntrance<T extends HTMLElement = HTMLDivElement>(
  options: UseGsapEntranceOptions = {}
): RefObject<T | null> {
  const {
    stagger = 0.08,
    duration = 0.7,
    y = 24,
    delay = 0,
    scroll = false,
    childSelector = "[data-gsap-item]",
    ease = "power3.out",
  } = options;

  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const targets = childSelector
      ? el.querySelectorAll(childSelector)
      : [el];

    if (targets.length === 0) return;

    if (prefersReduced) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }

    // Set initial state
    gsap.set(targets, { opacity: 0, y });

    const ctx = gsap.context(() => {
      const tween = gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        delay,
        ease,
        scrollTrigger: scroll
          ? {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            }
          : undefined,
      });
      return tween;
    }, el);

    return () => ctx.revert();
  }, [stagger, duration, y, delay, scroll, childSelector, ease]);

  return ref;
}

/**
 * GSAP-powered count-up animation for KPI numbers.
 * Animates from 0 (or a previous value) to `to` over `duration` seconds.
 * Returns a ref to attach to the element and a function to trigger updates.
 */
export function useGsapCountUp(
  to: number,
  options: { duration?: number; format?: (n: number) => string } = {}
) {
  const { duration = 1.6, format } = options;
  const ref = useRef<HTMLSpanElement>(null);
  const objRef = useRef({ val: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      el.textContent = format ? format(to) : String(to);
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(objRef.current, {
        val: to,
        duration,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = format
            ? format(objRef.current.val)
            : String(Math.round(objRef.current.val));
        },
      });
    }, el);

    return () => ctx.revert();
  }, [to, duration, format]);

  return ref;
}
