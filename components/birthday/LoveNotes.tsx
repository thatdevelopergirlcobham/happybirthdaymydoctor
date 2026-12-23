"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { loveNotes, loveSection } from "@/lib/birthday/content";
import type { LoveNote } from "@/lib/birthday/types";

const COVERS = [
  "bg-wine text-cream",
  "bg-[#e79aa8] text-burgundy",
  "bg-[#f1d9a4] text-burgundy",
  "bg-[#b63f60] text-white",
];
const TILT = [-3, 2, -1.5, 3, -2.5, 1.5, 2.5, -2, 1];

function Note({ note, index }: { note: LoveNote; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <li
      className="max-md:last:odd:col-span-2"
      style={{ rotate: `${TILT[index % TILT.length]}deg` }}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="relative block size-full min-h-56 text-left perspective-[900px] sm:min-h-60"
      >
        <span
          aria-hidden={!open}
          className="flex size-full min-h-56 flex-col justify-center bg-white p-4 text-[1.02rem] leading-snug shadow-[0_4px_5px_rgb(71_15_36/0.22)] sm:min-h-60 sm:p-6 sm:text-lg"
        >
          {note.text}
        </span>
        <motion.span
          className={`font-display absolute inset-0 flex items-end p-4 text-[1.7rem] leading-none backface-hidden sm:p-6 sm:text-3xl ${COVERS[index % COVERS.length]}`}
          style={{ originX: 0 }}
          initial={false}
          animate={{ rotateY: open ? -115 : 0 }}
          transition={{ duration: 0.8, ease: [0.3, 0, 0.2, 1] }}
        >
          {note.title}
        </motion.span>
      </button>
    </li>
  );
}

export function LoveNotes() {
  return (
    <section
      id="love"
      className="scalloped overflow-x-clip bg-petal px-5 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display max-w-[10ch] text-[clamp(2.8rem,11vw,6rem)] leading-[0.92] text-wine">
          {loveSection.heading}
        </h2>
        <p className="mt-5 text-lg">{loveSection.intro}</p>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-8 md:grid-cols-3">
          {loveNotes.map((note, i) => (
            <Note key={note.title} note={note} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
