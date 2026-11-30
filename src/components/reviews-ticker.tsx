"use client";

import { Pause, Play, Star } from "lucide-react";
import { useState } from "react";
import { googleReviews } from "@/lib/content";
import { site } from "@/lib/site";

const avatarTones = [
  "bg-brand text-white",
  "bg-ink text-white",
  "bg-win text-white",
  "bg-cta text-cta-ink",
];

function Stars() {
  return (
    <span role="img" aria-label="Rated 5 out of 5 stars" className="flex gap-0.5 text-[#f5a524]">
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} aria-hidden className="size-4 fill-current" strokeWidth={0} />
      ))}
    </span>
  );
}

/**
 * Real Google reviews in a continuously moving strip. It pauses on hover,
 * on keyboard focus, and with the button (moving content needs a way to stop it).
 * With reduced motion it becomes a plain swipeable row.
 */
export function ReviewsTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <div data-reveal className="mt-10 lg:mt-14">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="flex items-center gap-3">
          <Stars />
          <h3 className="font-sans text-base font-semibold tracking-normal">
            What practices say about us on Google
          </h3>
        </div>
        <div className="flex items-center gap-4">
          {site.googleReviewsUrl && (
            <a
              href={site.googleReviewsUrl}
              target="_blank"
              rel="noopener"
              className="text-sm font-semibold text-brand underline-offset-4 hover:underline"
            >
              See all reviews
            </a>
          )}
          <button
            type="button"
            onClick={() => setPaused((current) => !current)}
            aria-pressed={paused}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full bg-white px-3.5 text-sm font-semibold text-ink-soft shadow-card outline outline-1 outline-ink/5 transition-colors hover:text-ink motion-reduce:hidden"
          >
            {paused ? <Play className="size-3.5 fill-current" /> : <Pause className="size-3.5 fill-current" />}
            {paused ? "Play" : "Pause"}
          </button>
        </div>
      </div>

      <div className="group mt-5 overflow-x-auto py-2 [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] [scrollbar-width:none] motion-safe:overflow-hidden">
        <ul
          className="flex w-max animate-[marquee_85s_linear_infinite] group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused]"
          style={paused ? { animationPlayState: "paused" } : undefined}
        >
          {/* Rendered twice so the strip loops seamlessly; the copy is hidden from assistive tech. */}
          {[...googleReviews, ...googleReviews].map((review, index) => {
            const duplicate = index >= googleReviews.length;
            return (
              <li
                key={index}
                aria-hidden={duplicate || undefined}
                className={`w-[19.5rem] shrink-0 pr-4 sm:w-[24rem] sm:pr-5 ${duplicate ? "motion-reduce:hidden" : ""}`}
              >
                <figure className="card flex h-full flex-col p-5 sm:p-6">
                  <Stars />
                  <blockquote className="mt-3 line-clamp-6 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {review.text}
                  </blockquote>
                  <figcaption className="mt-auto flex items-center gap-3 pt-5">
                    <span
                      aria-hidden
                      className={`grid size-10 shrink-0 place-items-center rounded-full font-display text-base font-bold ${
                        avatarTones[(index % googleReviews.length) % avatarTones.length]
                      }`}
                    >
                      {review.name.replace(/^Dr\.\s+/, "").charAt(0)}
                    </span>
                    <span className="leading-tight">
                      <span className="block text-[0.9375rem] font-semibold">{review.name}</span>
                      <span className="block text-[0.8125rem] text-muted">Google review</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
