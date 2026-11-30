"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { track } from "@/lib/tracking";
import { Play } from "./icons";

/**
 * Click-to-load founder video. Renders nothing until a video URL is configured,
 * and loads no player code until the visitor presses play.
 */
export function FounderVideo() {
  const [playing, setPlaying] = useState(false);
  const url = site.founderVideoUrl;
  if (!url) return null;

  const isFile = /\.(mp4|webm)(\?|$)/i.test(url);

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-ink">
      {playing ? (
        isFile ? (
          <video src={url} controls autoPlay playsInline className="size-full" />
        ) : (
          <iframe
            src={`${url}${url.includes("?") ? "&" : "?"}autoplay=1`}
            title="Dean Steinman on keeping patient CPA under $100"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="size-full"
          />
        )
      ) : (
        <button
          type="button"
          onClick={() => {
            setPlaying(true);
            track("VideoPlay", { video: "founder" });
          }}
          className="group absolute inset-0 flex cursor-pointer items-end p-4 text-left text-white"
          style={
            site.founderVideoPoster
              ? {
                  backgroundImage: `linear-gradient(to top, rgb(11 16 32 / 0.85), transparent 60%), url(${JSON.stringify(site.founderVideoPoster)})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : undefined
          }
        >
          <span className="flex items-center gap-3">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform group-hover:scale-105">
              <Play />
            </span>
            <span>
              <span className="block font-semibold leading-tight">
                How we keep patient CPA under $100
              </span>
              <span className="block text-sm text-white/70">Dean Steinman, Founder</span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
