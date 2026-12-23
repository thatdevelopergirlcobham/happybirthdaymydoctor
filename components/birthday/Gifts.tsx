"use client";

import { useState } from "react";
import { giftsSection } from "@/lib/birthday/content";
import type { Clip, Gift } from "@/lib/birthday/types";
import { GiftBox } from "./GiftBox";
import { GiftContents } from "./GiftContents";
import { Modal } from "./Modal";

export function Gifts({
  gifts,
  video,
}: {
  gifts: Gift[];
  video: Clip | null;
}) {
  const [active, setActive] = useState<Gift | null>(null);
  const [opened, setOpened] = useState<string[]>([]);

  function reveal(gift: Gift) {
    setActive(gift);
    setOpened((ids) => (ids.includes(gift.id) ? ids : [...ids, gift.id]));
  }

  return (
    <section
      id="gifts"
      className="scalloped overflow-x-clip bg-burgundy px-4 py-24 text-center text-cream sm:py-32"
    >
      <h2 className="font-display text-[clamp(2.8rem,11vw,6rem)] leading-none">
        {giftsSection.heading}
      </h2>
      <p className="mt-4 text-lg text-blush">{giftsSection.intro}</p>
      <div className={`mx-auto mt-14 flex flex-wrap items-start justify-center gap-x-5 gap-y-14 sm:gap-x-12 ${
          gifts.length === 4 ? "max-w-5xl" : "max-w-3xl"
        }`}>
        {gifts.map((gift) => (
          <GiftBox key={gift.id} gift={gift} onOpen={() => reveal(gift)} />
        ))}
      </div>
      <p aria-live="polite" className="mt-14 min-h-7 text-lg text-blush">
        {opened.length === gifts.length
          ? giftsSection.allOpened
          : opened.length > 0 &&
            `${opened.length} of ${gifts.length} opened`}
      </p>
      {active && (
        <Modal
          label={active.title}
          onClose={() => setActive(null)}
          className="w-[min(94vw,34rem)] text-left"
        >
          <GiftContents gift={active} video={video} />
        </Modal>
      )}
    </section>
  );
}
