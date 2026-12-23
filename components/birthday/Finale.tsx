"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { finale } from "@/lib/birthday/content";
import { REPLAY_EVENT } from "./Experience";
import { Petals } from "./Petals";
import { throwPetals } from "./throwPetals";

export function Finale() {
  const closing = useRef<HTMLParagraphElement>(null);
  const reached = useInView(closing, { once: true, amount: 0.8 });

  useEffect(() => {
    if (reached && closing.current) throwPetals(closing.current, 50);
  }, [reached]);

  return (
    <section
      id="ending"
      className="scalloped bg-night px-6 pt-28 pb-24 text-cream"
    >
      <Petals />
      <div className="relative mx-auto max-w-[36rem]">
        <h2 className="font-display text-[clamp(2.6rem,10vw,5rem)] leading-[0.95] text-blush">
          {finale.heading}
        </h2>
        <div className="mt-10 space-y-6 text-[1.125rem] leading-[1.75]">
          {finale.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <p
          ref={closing}
          className="font-display mt-20 text-center text-[clamp(2.2rem,8.5vw,3.8rem)] leading-[1.08]"
        >
          {finale.closing}
        </p>
        <div className="mt-12 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={(e) => throwPetals(e.currentTarget, 50)}
            className="min-h-12 rounded-full bg-blush px-7 font-medium text-burgundy transition-colors hover:bg-cream"
          >
            {finale.celebrate}
          </button>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(REPLAY_EVENT))}
            className="min-h-12 px-3 text-blush underline underline-offset-4 hover:text-cream"
          >
            {finale.replay}
          </button>
        </div>
      </div>
    </section>
  );
}
