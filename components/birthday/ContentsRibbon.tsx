"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { Modal } from "./Modal";

type Chapter = { id: string; title: string };

/** A bookmark that gets longer as she reads. Tap it for the contents page. */
export function ContentsRibbon({ chapters }: { chapters: Chapter[] }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(chapters[0].id);
  const [tucked, setTucked] = useState(false);
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const height = useTransform(smooth, [0, 1], [64, 190]);

  // On a phone the ribbon would sit on her words, so it slips up out of the way
  // while she reads down, and drops back when she scrolls up.
  useEffect(() => {
    let last = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setTucked(y > last && y > 80);
      last = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setCurrent(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { id } of chapters) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [chapters]);

  function go(id: string) {
    setOpen(false);
    // Wait for the dialog to release the page before scrolling.
    requestAnimationFrame(() =>
      document.getElementById(id)?.scrollIntoView(),
    );
  }

  const position = chapters.findIndex((c) => c.id === current) + 1;

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Contents. You are on part ${position} of ${chapters.length}`}
        style={{
          height,
          clipPath: "polygon(0 0,100% 0,100% 100%,50% calc(100% - 12px),0 100%)",
        }}
        className={`font-display fixed top-0 right-4 z-40 w-11 bg-wine text-lg leading-none text-cream transition-transform duration-500 focus-visible:translate-y-0 sm:right-8 ${
          tucked ? "max-md:-translate-y-[calc(100%-20px)]" : ""
        }`}
      >
        <span className="absolute inset-x-0 top-4">{position}</span>
        <span className="absolute inset-x-0 top-9 text-xs text-blush">
          of {chapters.length}
        </span>
      </motion.button>
      {open && (
        <Modal
          label="Contents"
          onClose={() => setOpen(false)}
          className="w-[min(92vw,26rem)]"
        >
          <nav className="bg-cream px-8 pt-9 pb-8 text-burgundy">
            <h2 className="font-display text-3xl">Contents</h2>
            <ol className="mt-5">
              {chapters.map((c, i) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => go(c.id)}
                    aria-current={c.id === current ? "true" : undefined}
                    className="font-display flex min-h-12 w-full items-baseline gap-2 text-left text-xl hover:text-rosy aria-[current]:text-rosy"
                  >
                    {c.title}
                    <span
                      aria-hidden
                      className="flex-1 border-b-2 border-dotted border-blush"
                    />
                    {i + 1}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </Modal>
      )}
    </>
  );
}
