"use client";

import { motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { Fragment, useState } from "react";
import { scrapbook, scraps } from "@/lib/birthday/content";
import type { Clip, Photo, Scrap } from "@/lib/birthday/types";
import { Modal } from "./Modal";
import { VideoPlayer } from "./VideoPlayer";

const TILT = [-4, 3, -2, 5, -5, 2, 4, -3];

const PAPER: Record<Scrap["paper"], string> = {
  lined: "paper-lined shadow-md",
  receipt: "paper-receipt pb-10",
  pink: "bg-blush shadow-md",
  gold: "bg-[#f1d9a4] shadow-md",
};

function PaperScrap({ scrap, tilt }: { scrap: Scrap; tilt: number }) {
  return (
    <div
      className="w-[15.5rem] shrink-0"
      style={{ rotate: `${tilt}deg` }}
    >
      <div className={`${PAPER[scrap.paper]} px-5 py-5 text-burgundy`}>
        {scrap.image && (
          <Image {...scrap.image} alt={scrap.image.alt} sizes="15rem" className="mb-3" />
        )}
        {scrap.date && <p className="text-sm text-wine">{scrap.date}</p>}
        <p className="font-hand mt-1 text-[1.75rem] leading-[1.78rem]">
          {scrap.text}
        </p>
        {scrap.note && (
          <p className="mt-2 text-sm leading-snug text-wine">{scrap.note}</p>
        )}
      </div>
    </div>
  );
}

function PhotoPiece({
  photo,
  tilt,
  onOpen,
}: {
  photo: Photo;
  tilt: number;
  onOpen: () => void;
}) {
  const label = `See this picture full screen: ${photo.alt}`;
  const picture = (sizes: string) => (
    <Image
      src={photo.src}
      alt=""
      fill
      sizes={sizes}
      className="object-cover transition-transform duration-700 group-hover:scale-105"
      style={{ objectPosition: photo.focus }}
    />
  );
  const words = (
    <>
      {photo.caption && (
        <span className="font-hand block text-3xl leading-none">
          {photo.caption}
        </span>
      )}
      {photo.date && <span className="mt-1 block text-sm">{photo.date}</span>}
    </>
  );

  if (photo.layout === "full") {
    return (
      <button
        type="button"
        onClick={onOpen}
        aria-label={label}
        className="group relative -mx-5 block h-[clamp(20rem,62vw,78svh)] w-[calc(100%+2.5rem)] shrink-0 overflow-hidden text-left sm:-mx-10 sm:w-[calc(100%+5rem)]"
      >
        {picture("100vw")}
        <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-night/80 to-transparent px-6 pt-20 pb-7 text-cream">
          {words}
        </span>
      </button>
    );
  }

  const polaroid = photo.layout === "polaroid";
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-label={label}
      initial={{ rotate: tilt * 3 }}
      whileInView={{ rotate: tilt }}
      whileHover={{ rotate: 0, scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 90, damping: 12 }}
      className={`group relative shrink-0 text-left text-burgundy shadow-[0_6px_9px_rgb(42_8_20/0.4)] ${
        polaroid ? "w-[19rem] bg-white p-3 pb-5" : "w-[21rem] max-w-full"
      }`}
    >
      <span
        aria-hidden
        className="tape absolute -top-3 left-1/2 z-10 h-7 w-24 -translate-x-1/2 -rotate-2"
      />
      <span
        className={`relative block overflow-hidden ${
          polaroid ? "aspect-square" : "aspect-3/4 border-8 border-cream"
        }`}
      >
        {picture("21rem")}
      </span>
      {(photo.caption || photo.date) && (
        <span
          className={`block ${polaroid ? "pt-4 text-center" : "bg-cream px-4 pt-1 pb-4"}`}
        >
          {words}
        </span>
      )}
    </motion.button>
  );
}

function Lightbox({
  photos,
  start,
  onClose,
}: {
  photos: Photo[];
  start: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(start);
  const photo = photos[index];
  const many = photos.length > 1;
  const move = (by: number) =>
    setIndex((i) => (i + by + photos.length) % photos.length);

  function onDragEnd(_: unknown, { offset }: PanInfo) {
    if (many && Math.abs(offset.x) > 60) move(offset.x < 0 ? 1 : -1);
  }

  return (
    <Modal label="Photograph" onClose={onClose} className="h-dvh w-screen">
      <div
        className="flex size-full flex-col bg-night text-cream"
        onKeyDown={(e) => {
          if (!many) return;
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <motion.div
          key={photo.src}
          className="relative min-h-0 flex-1 touch-pan-y"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          drag={many ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={onDragEnd}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="100vw"
            draggable={false}
            className="object-contain"
          />
        </motion.div>
        <div className="flex min-h-24 items-center justify-between gap-3 px-4 py-4">
          {many && (
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous picture"
              className="grid size-12 shrink-0 place-items-center rounded-full bg-burgundy hover:bg-wine"
            >
              <ChevronLeft />
            </button>
          )}
          <div aria-live="polite" className="flex-1 text-center">
            {photo.caption && (
              <p className="font-hand text-4xl leading-none">{photo.caption}</p>
            )}
            {photo.description && (
              <p className="mx-auto mt-1 max-w-prose">{photo.description}</p>
            )}
            {photo.date && (
              <p className="mt-1 text-sm text-blush">{photo.date}</p>
            )}
          </div>
          {many && (
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next picture"
              className="grid size-12 shrink-0 place-items-center rounded-full bg-burgundy hover:bg-wine"
            >
              <ChevronRight />
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
}

export function Scrapbook({
  photos,
  clips,
}: {
  photos: Photo[];
  clips: Clip[];
}) {
  const [open, setOpen] = useState<number | null>(null);
  // Tuck one scrap after each photo; whatever is left goes at the end.
  const leftover = scraps.slice(photos.length);

  return (
    <section
      id="memories"
      className="scalloped overflow-x-clip bg-[#e79aa8] px-5 py-24 sm:px-10 sm:py-32"
    >
      <h2 className="font-display text-center text-[clamp(2.8rem,11vw,6rem)] leading-none text-burgundy">
        {scrapbook.heading}
      </h2>
      <p className="mt-4 text-center text-lg">{scrapbook.intro}</p>
      <div className="mx-auto mt-14 flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-12">
        {photos.map((photo, i) => (
          <Fragment key={photo.src}>
            <PhotoPiece
              photo={photo}
              tilt={TILT[i % TILT.length]}
              onOpen={() => setOpen(i)}
            />
            {scraps[i] && (
              <PaperScrap
                scrap={scraps[i]}
                tilt={TILT[(i + 3) % TILT.length]}
              />
            )}
            {clips[i] && <VideoPlayer clip={clips[i]} className="w-[21rem]" />}
          </Fragment>
        ))}
        {clips.slice(photos.length).map((clip) => (
          <VideoPlayer key={clip.src} clip={clip} className="w-[21rem]" />
        ))}
        {leftover.map((scrap, i) => (
          <PaperScrap
            key={scrap.text}
            scrap={scrap}
            tilt={TILT[(i + 1) % TILT.length]}
          />
        ))}
      </div>
      {open !== null && (
        <Lightbox
          photos={photos}
          start={open}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  );
}
