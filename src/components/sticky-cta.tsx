"use client";

import { useEffect, useState } from "react";
import { CTA_LABEL } from "@/lib/content";
import { ArrowRight } from "./icons";
import { useBooking } from "./booking";

/**
 * Thumb-reach CTA for phones. Shows only while neither the hero form nor the
 * closing CTA is on screen, so there is never more than one orange button in view.
 */
export function StickyCta() {
  const { open, isOpen } = useBooking();
  const [covered, setCovered] = useState(true);

  useEffect(() => {
    const targets = document.querySelectorAll("[data-cta-anchor]");
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setCovered(visible.size > 0);
    });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const shown = !covered && !isOpen;

  return (
    <div
      inert={!shown}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/90 px-4 pt-3 shadow-[0_-12px_30px_-18px_rgb(11_16_32/0.35)] pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 lg:hidden ${
        shown ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <button type="button" onClick={() => open("sticky_bar")} className="btn-cta w-full">
        {CTA_LABEL}
        <ArrowRight />
      </button>
    </div>
  );
}
