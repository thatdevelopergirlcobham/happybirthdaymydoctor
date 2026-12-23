"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { music } from "@/lib/birthday/content";

const VIDEO_EVENT = "birthday:video";

/** Videos call this so the music steps aside while they play. */
export function tellMusic(videoPlaying: boolean) {
  window.dispatchEvent(new CustomEvent(VIDEO_EVENT, { detail: videoPlaying }));
}

/**
 * Background music. It tries to start as soon as the page opens. Most phones
 * refuse sound before the first touch, so there it starts on her first tap.
 */
export function Music() {
  const audio = useRef<HTMLAudioElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  // False once she pauses it herself. After that, only she can restart it.
  const wanted = useRef(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    let videoPlaying = false;
    el.volume = music.volume;

    const sync = () => {
      if (wanted.current && !videoPlaying && !document.hidden)
        el.play().catch(() => {}); // Blocked until she taps. That's fine.
      else el.pause();
    };
    const onGesture = (e: Event) => {
      if (button.current?.contains(e.target as Node)) return;
      if (el.paused) sync();
    };
    const onVideo = (e: Event) => {
      videoPlaying = (e as CustomEvent<boolean>).detail;
      sync();
    };

    sync();
    window.addEventListener("click", onGesture, true);
    window.addEventListener("keydown", onGesture, true);
    window.addEventListener(VIDEO_EVENT, onVideo);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.removeEventListener("click", onGesture, true);
      window.removeEventListener("keydown", onGesture, true);
      window.removeEventListener(VIDEO_EVENT, onVideo);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  function toggle() {
    const el = audio.current;
    if (!el) return;
    wanted.current = el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }

  const Icon = playing ? Pause : Play;
  return (
    <>
      <audio
        ref={audio}
        src={music.src}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        ref={button}
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause the music" : "Play the music"}
        className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[55] grid size-12 place-items-center rounded-full border border-blush/50 bg-burgundy text-cream transition-colors hover:bg-wine sm:right-8"
      >
        <Icon className="size-5 fill-current" />
      </button>
    </>
  );
}
