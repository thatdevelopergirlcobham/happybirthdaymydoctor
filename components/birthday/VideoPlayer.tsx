"use client";

import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Clip } from "@/lib/birthday/types";
import { tellMusic } from "./Music";
import { pauseOthers } from "./pauseOthers";

export function VideoPlayer({
  clip,
  className = "",
}: {
  clip: Clip;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [cover, setCover] = useState<"first" | "again" | null>("first");

  // Closing a gift while its video plays should bring the music back.
  useEffect(() => () => tellMusic(false), []);

  return (
    <figure className={`max-w-full ${className}`}>
      <div className="relative overflow-hidden bg-night outline-8 -outline-offset-1 outline-cream">
        <video
          ref={ref}
          // Without a cover picture, show a frame from just after the start.
          src={clip.poster ? clip.src : `${clip.src}#t=0.1`}
          poster={clip.poster}
          preload="metadata"
          playsInline
          controls={cover === null}
          onPlay={(e) => {
            pauseOthers(e);
            tellMusic(true);
            setCover(null);
          }}
          onPause={() => tellMusic(false)}
          onEnded={() => setCover("again")}
          className="block max-h-[78svh] min-h-52 w-full object-contain"
        />
        {cover && (
          <button
            type="button"
            onClick={() => ref.current?.play()}
            aria-label={`${cover === "again" ? "Watch again" : "Play"}: ${clip.title ?? "video"}`}
            className="group absolute inset-0 grid place-items-center bg-night/25"
          >
            <span className="grid size-18 place-items-center rounded-full bg-cream text-wine transition-transform group-hover:scale-110">
              <Play className="ml-1 size-8 fill-current" />
            </span>
          </button>
        )}
      </div>
      {(clip.title || clip.intro || clip.date) && (
        <figcaption className="px-1 pt-5">
          {clip.title && (
            <p className="font-display text-2xl leading-tight">{clip.title}</p>
          )}
          {clip.intro && <p className="mt-1 leading-relaxed">{clip.intro}</p>}
          {clip.date && <p className="mt-1 text-sm opacity-80">{clip.date}</p>}
        </figcaption>
      )}
    </figure>
  );
}
