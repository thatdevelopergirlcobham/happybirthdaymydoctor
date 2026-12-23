"use client";

import Image from "next/image";
import { hero } from "@/lib/birthday/content";
import { Petals } from "./Petals";
import { throwPetals } from "./throwPetals";

/** A round frame with twenty scallops. One for each year. */
function scallops(count = 20) {
  const r = 0.43;
  const at = (i: number) => {
    const a = (i / count) * Math.PI * 2 - Math.PI / 2;
    return `${(0.5 + r * Math.cos(a)).toFixed(4)} ${(0.5 + r * Math.sin(a)).toFixed(4)}`;
  };
  const bump = (r * Math.sin(Math.PI / count) * 1.04).toFixed(4);
  let d = `M${at(0)}`;
  for (let i = 1; i <= count; i++) d += `A${bump} ${bump} 0 0 1 ${at(i)}`;
  return `${d}Z`;
}

const FRAME = scallops();

export function Hero({ portrait }: { portrait: string | null }) {
  return (
    <section
      id="twenty"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-blush px-5 pt-10 pb-14 text-center"
    >
      <svg aria-hidden className="absolute size-0">
        <clipPath id="twenty-scallops" clipPathUnits="objectBoundingBox">
          <path d={FRAME} />
        </clipPath>
      </svg>

      {portrait && (
        <div className="relative w-[min(88vw,50svh)]">
          <div
            className="aspect-square bg-cream p-[3.2%]"
            style={{ clipPath: "url(#twenty-scallops)" }}
          >
            <div
              className="relative size-full"
              style={{ clipPath: "url(#twenty-scallops)" }}
            >
              <Image
                src={portrait}
                alt={hero.portraitAlt}
                fill
                preload
                sizes="(min-width: 768px) 52vh, 84vw"
                className="object-cover"
                style={{ objectPosition: hero.portraitFocus }}
              />
            </div>
          </div>
          <p className="font-display absolute right-[1%] bottom-[2%] grid size-[4.6rem] rotate-12 place-content-center rounded-full bg-wine leading-none text-cream sm:size-24">
            <span className="text-[1.9rem] sm:text-4xl">20th</span>
            <span className="text-sm italic sm:text-base">birthday</span>
          </p>
        </div>
      )}

      <h1 className="font-display mt-5 max-w-[13ch] text-[clamp(2.5rem,10.5vw,4.6rem)] leading-[0.94] text-burgundy md:max-w-none md:text-[min(4.6rem,8.5svh)]">
        {hero.heading}
      </h1>
      <p className="mt-4 max-w-[34ch] text-lg leading-relaxed text-wine">
        {hero.message}
      </p>
      <button
        type="button"
        onClick={(e) => {
          throwPetals(e.currentTarget, 44);
          document.getElementById("letter")?.scrollIntoView();
        }}
        className="mt-7 min-h-13 rounded-full bg-wine px-7 text-lg font-medium text-cream transition-colors hover:bg-burgundy"
      >
        {hero.button}
      </button>
      <Petals />
    </section>
  );
}
