"use client";

import { AnimatePresence, MotionConfig } from "framer-motion";
import { type ReactNode, useEffect, useState } from "react";
import { ContentsRibbon } from "./ContentsRibbon";
import { Music } from "./Music";
import { Opening } from "./Opening";

export const REPLAY_EVENT = "birthday:replay-opening";

type Props = {
  portrait: string | null;
  chapters: { id: string; title: string }[];
  children: ReactNode;
};

/** Plays the opening first, then hands over to the birthday itself. */
export function Experience({ portrait, chapters, children }: Props) {
  const [opening, setOpening] = useState(true);

  useEffect(() => {
    const replay = () => setOpening(true);
    window.addEventListener(REPLAY_EVENT, replay);
    return () => window.removeEventListener(REPLAY_EVENT, replay);
  }, []);

  function begin() {
    window.scrollTo({ top: 0, behavior: "instant" });
    setOpening(false);
  }

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence initial={false}>
        {opening && (
          <Opening key="opening" portrait={portrait} onDone={begin} />
        )}
      </AnimatePresence>
      <main inert={opening}>{children}</main>
      <Music />
      {!opening && <ContentsRibbon chapters={chapters} />}
    </MotionConfig>
  );
}
