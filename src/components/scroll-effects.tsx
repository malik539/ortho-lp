"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    /** Set once scroll effects are running; the inline head script checks it. */
    __fx?: boolean;
  }
}

/** Counts an element's number up (or down from `data-count-from`) to the value in its text. */
function countUp(element: HTMLElement) {
  const text = element.textContent ?? "";
  const match = text.match(/^(\D*?)(\d+(?:\.\d+)?)([\s\S]*)$/);
  if (!match) return;

  const [, prefix, digits, suffix] = match;
  const target = Number(digits);
  const decimals = (digits.split(".")[1] ?? "").length;
  const from = Number(element.dataset.countFrom ?? 0);
  const duration = 1300;
  const start = performance.now();

  const frame = (now: number) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = `${prefix}${(from + (target - from) * eased).toFixed(decimals)}${suffix}`;
    if (progress < 1) requestAnimationFrame(frame);
    else element.textContent = text;
  };
  requestAnimationFrame(frame);
}

/**
 * Page-wide motion, driven from one place so sections stay plain markup:
 *  - `[data-reveal]` elements ease in the first time they scroll into view
 *  - `[data-count]` numbers count up when revealed
 *  - `[data-header]` gets `data-scrolled` once the page leaves the top
 *  - inertia scrolling (Lenis) on devices with a mouse or trackpad
 */
export function ScrollEffects() {
  useEffect(() => {
    window.__fx = true;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Also reveal anything already scrolled past (e.g. after a mid-page reload).
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
          const element = entry.target as HTMLElement;
          element.classList.add("is-in");
          revealer.unobserve(element);
          if (!reduceMotion && entry.isIntersecting) {
            const counters = element.matches("[data-count]")
              ? [element]
              : Array.from(element.querySelectorAll<HTMLElement>("[data-count]"));
            counters.forEach(countUp);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((element) => revealer.observe(element));

    const header = document.querySelector("[data-header]");
    const onScroll = () => header?.toggleAttribute("data-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Touch devices keep native scrolling: it is already smooth, and overriding it costs taps.
    let destroyLenis: (() => void) | undefined;
    let cancelled = false;
    if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      import("lenis").then(({ default: Lenis }) => {
        if (cancelled) return;
        const lenis = new Lenis({ autoRaf: true, anchors: true, allowNestedScroll: true, lerp: 0.11 });
        destroyLenis = () => lenis.destroy();
      });
    }

    return () => {
      cancelled = true;
      revealer.disconnect();
      window.removeEventListener("scroll", onScroll);
      destroyLenis?.();
    };
  }, []);

  return null;
}

/** A number that counts up on reveal; screen readers get the final value only. */
export function Count({ value, from }: { value: string; from?: number }) {
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden data-count data-count-from={from}>
        {value}
      </span>
    </>
  );
}
