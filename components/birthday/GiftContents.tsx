"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import type { Clip, DeckCard, Gift } from "@/lib/birthday/types";
import { VideoPlayer } from "./VideoPlayer";

const buttonClass =
  "mt-8 min-h-12 rounded-full bg-wine px-6 font-medium text-cream transition-colors hover:bg-burgundy";

function Notes({ notes, button }: { notes: string[]; button: string }) {
  const [shown, setShown] = useState(1);
  return (
    <>
      <div aria-live="polite" className="space-y-4 text-lg leading-relaxed">
        {notes.slice(0, shown).map((note) => (
          <motion.p
            key={note}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {note}
          </motion.p>
        ))}
      </div>
      {shown < notes.length && (
        <button
          type="button"
          className={buttonClass}
          onClick={(e) => {
            const target = e.currentTarget;
            setShown(shown + 1);
            requestAnimationFrame(() =>
              target.scrollIntoView({ block: "nearest" }),
            );
          }}
        >
          {button}
        </button>
      )}
    </>
  );
}

function Deck({ cards, button }: { cards: DeckCard[]; button: string }) {
  const [index, setIndex] = useState(0);
  const card = cards[index];
  const last = index === cards.length - 1;
  return (
    <>
      <div aria-live="polite" className="relative mt-2 h-64">
        <div aria-hidden className="absolute inset-0 rotate-3 bg-blush" />
        <div aria-hidden className="absolute inset-0 -rotate-2 bg-[#f1d9a4]" />
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            className="font-display absolute inset-0 grid place-content-center justify-items-center gap-3 bg-white p-6 text-center text-2xl leading-snug"
            initial={{ scale: 0.96 }}
            animate={{ scale: 1, zIndex: 0 }}
            exit={{ x: 380, rotate: 18, opacity: 0, zIndex: 1 }}
            transition={{ duration: 0.55 }}
          >
            {typeof card === "string" ? (
              card
            ) : (
              <>
                <Image
                  {...card.image}
                  alt={card.image.alt}
                  sizes="14rem"
                  className="w-56 -rotate-2"
                />
                {card.text}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <button
        type="button"
        className={buttonClass}
        onClick={() => setIndex(last ? 0 : index + 1)}
      >
        {last ? "Again, from the top" : button}
      </button>
    </>
  );
}

function Report({
  content,
}: {
  content: Extract<Gift["content"], { kind: "report" }>;
}) {
  const start = content.rows.length * 0.7 + 0.6;
  return (
    <>
      <h3 className="font-display text-2xl text-wine italic">
        {content.heading}
      </h3>
      <dl className="mt-3">
        {content.rows.map((row, i) => (
          <motion.div
            key={row.label}
            className="border-b border-blush py-2.5 sm:flex sm:gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 + i * 0.7, duration: 0.6 }}
          >
            <dt className="shrink-0 text-wine sm:w-36">{row.label}</dt>
            <dd className="text-lg leading-snug font-medium">{row.value}</dd>
          </motion.div>
        ))}
      </dl>
      <div className="mt-6 space-y-4 text-lg leading-relaxed">
        {content.after.map((text, i) => (
          <motion.p
            key={text}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: start + i * 1.1, duration: 0.8 }}
          >
            {text}
          </motion.p>
        ))}
      </div>
    </>
  );
}

export function GiftContents({
  gift,
  video,
}: {
  gift: Gift;
  video: Clip | null;
}) {
  const { content } = gift;
  return (
    <motion.div
      className="max-h-[86dvh] overflow-x-hidden overflow-y-auto bg-cream px-6 pt-14 pb-10 text-burgundy sm:px-10"
      initial={{ opacity: 0, y: 60, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 110, damping: 17 }}
    >
      <h2 className="font-display mb-6 text-4xl leading-none text-wine">
        {gift.title}
      </h2>
      {content.kind === "notes" && <Notes {...content} />}
      {content.kind === "deck" && <Deck {...content} />}
      {content.kind === "report" && <Report content={content} />}
      {content.kind === "video" && video && (
        <VideoPlayer clip={{ intro: content.intro, ...video }} />
      )}
    </motion.div>
  );
}
