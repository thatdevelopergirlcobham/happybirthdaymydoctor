"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Fragment, useEffect, useState } from "react";
import { hero, opening } from "@/lib/birthday/content";
import type { Line, OpeningScene } from "@/lib/birthday/types";
import { useReducedMotion } from "./useReducedMotion";

/* Pacing, in seconds. Raise these to slow the narration down. */
const WORD = 0.23;
const BIG_WORD = 0.36;
const PAUSE = 0.9;
const BIG_PAUSE = 1.5;
const FIRST_WORD: Record<OpeningScene["kind"], number> = {
  narration: 1.8,
  portrait: 3.2,
  after: 4,
  afterMessage: 1,
  meBeforeYou: 4.6,
};

/** Works out when each line starts, and when the whole scene has been said. */
function schedule(scene: OpeningScene) {
  let clock = FIRST_WORD[scene.kind];
  const starts = scene.lines.map((line, i) => {
    if (i > 0) clock += line.big ? BIG_PAUSE : PAUSE;
    const start = clock;
    clock += line.text.split(" ").length * (line.big ? BIG_WORD : WORD);
    return start;
  });
  return { starts, end: clock + 1.2 };
}

function Narration({ line, start }: { line: Line; start: number }) {
  const pace = line.big ? BIG_WORD : WORD;
  return (
    <p
      className={
        line.big
          ? "font-display text-[clamp(2.1rem,7.5vw,4rem)] leading-[1.08] text-cream"
          : "font-display text-[clamp(1.3rem,4.6vw,1.9rem)] leading-[1.45] text-blush"
      }
    >
      {line.text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <span
            className="word"
            style={{ animationDelay: `${(start + i * pace).toFixed(2)}s` }}
          >
            {word}
          </span>{" "}
        </Fragment>
      ))}
    </p>
  );
}

function Backdrop({ kind }: { kind: OpeningScene["kind"] }) {
  const water = kind === "after" || kind === "afterMessage";
  const light =
    kind === "meBeforeYou"
      ? "radial-gradient(circle at 50% 38%, #a8323f 0%, #6b1530 38%, transparent 72%)"
      : water
        ? "radial-gradient(ellipse at 50% 52%, #5a2140 0%, #33102a 45%, transparent 75%)"
        : "radial-gradient(circle at 50% 30%, #6d1a37 0%, #45102400 65%)";
  return (
    <motion.div
      aria-hidden
      className="absolute inset-0 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 2.4 }}
    >
      <div className="glow absolute -inset-[10%]" style={{ background: light }} />
      {water &&
        [0, 3, 6, 9].map((delay) => (
          <span
            key={delay}
            className="ripple"
            style={{ animationDelay: `${delay}s` }}
          />
        ))}
    </motion.div>
  );
}

function Title({ scene }: { scene: OpeningScene }) {
  if (scene.kind === "after") {
    return (
      <div className="text-center">
        <h2 className="title-in font-display text-[clamp(4.2rem,22vw,13rem)] leading-[0.85] tracking-[0.04em] text-cream">
          {scene.title}
        </h2>
        <p
          aria-hidden
          className="title-in reflection font-display text-[clamp(4.2rem,22vw,13rem)] leading-[0.85] tracking-[0.04em] text-cream"
        >
          {scene.title}
        </p>
        <p className="font-display -mt-[6vw] text-lg text-blush italic sm:-mt-12">
          the movie, {scene.year}
        </p>
      </div>
    );
  }
  if (scene.kind === "meBeforeYou" && scene.title) {
    const [me, before, you] = scene.title.split(" ");
    return (
      <div className="text-center">
        <h2
          aria-label={scene.title}
          className="font-display text-[clamp(3.6rem,17vw,8rem)] leading-[0.95] text-cream"
        >
          <span className="drift-left inline-block">{me}</span>{" "}
          <span className="drift-mid block text-[0.5em] tracking-[0.12em] text-[#f3c65b] italic">
            {before}
          </span>{" "}
          <span className="drift-right inline-block">{you}</span>
        </h2>
        <div aria-hidden className="bee-ribbon mx-auto mt-6 h-3 w-56 sm:w-80" />
        <p className="font-display mt-4 text-lg text-blush italic">
          the movie, {scene.year}
        </p>
      </div>
    );
  }
  return null;
}

function Scene({
  scene,
  portrait,
  onNext,
}: {
  scene: OpeningScene;
  portrait: string | null;
  onNext: () => void;
}) {
  const reduced = useReducedMotion();
  const [told, setTold] = useState(false);
  const { starts, end } = schedule(scene);
  const ready = told || reduced;

  useEffect(() => {
    const timer = setTimeout(() => setTold(true), end * 1000);
    return () => clearTimeout(timer);
  }, [end]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!["Enter", " ", "ArrowRight"].includes(e.key)) return;
      if (e.target instanceof HTMLButtonElement) return;
      e.preventDefault();
      if (ready) onNext();
      else setTold(true);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ready, onNext]);

  const isPortrait = scene.kind === "portrait" && portrait;

  return (
    <motion.div
      // Tapping early shows the rest of the words, never the next scene.
      onClick={() => setTold(true)}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 1.3, ease: "easeInOut" }}
      className={`absolute inset-0 overflow-y-auto ${ready ? "show-all" : ""}`}
    >
      {isPortrait && (
        <div className="absolute inset-x-0 top-0 h-[66svh] md:left-auto md:h-full md:w-[62%]">
          <div className="reveal-portrait portrait-mask relative size-full">
            <Image
              src={portrait}
              alt={hero.portraitAlt}
              fill
              sizes="(min-width: 768px) 62vw, 100vw"
              className="object-cover"
              style={{ objectPosition: hero.portraitFocus }}
            />
            <div className="grain absolute inset-0" />
          </div>
        </div>
      )}
      <div
        className={`relative flex min-h-full flex-col px-7 pt-20 pb-10 sm:px-12 ${
          isPortrait
            ? "justify-end md:max-w-[52%] md:justify-center md:pl-20"
            : "mx-auto max-w-3xl items-center justify-center text-center"
        }`}
      >
        <Title scene={scene} />
        <div className={`space-y-5 ${scene.title ? "mt-9" : ""}`}>
          {scene.lines.map((line, i) => (
            <Narration key={i} line={line} start={starts[i]} />
          ))}
        </div>
        <div className="mt-9 h-12">
          <motion.button
            type="button"
            initial={false}
            animate={{ opacity: ready ? 1 : 0 }}
            transition={{ duration: 1.2 }}
            disabled={!ready}
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="font-display min-h-12 border-b border-gold px-1 text-xl text-cream italic transition-colors hover:text-gold"
          >
            {scene.next}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export function Opening({
  portrait,
  onDone,
}: {
  portrait: string | null;
  onDone: () => void;
}) {
  const [index, setIndex] = useState(0);
  const scene = opening[index];
  const next = () =>
    index + 1 < opening.length ? setIndex(index + 1) : onDone();

  return (
    <motion.section
      data-opening
      aria-label="The opening"
      className="fixed inset-0 z-50 overflow-hidden bg-night"
      exit={{ opacity: 0 }}
      transition={{ duration: 1.6, ease: "easeInOut" }}
    >
      <AnimatePresence>
        <Backdrop key={scene.kind} kind={scene.kind} />
      </AnimatePresence>
      <div aria-hidden className="grain absolute inset-0" />
      <AnimatePresence mode="wait">
        <Scene key={index} scene={scene} portrait={portrait} onNext={next} />
      </AnimatePresence>
      <button
        type="button"
        onClick={onDone}
        className="absolute top-[max(0.75rem,env(safe-area-inset-top))] right-3 min-h-11 rounded-full bg-night/55 px-4 text-sm text-blush hover:text-cream"
      >
        Skip the opening
      </button>
    </motion.section>
  );
}
