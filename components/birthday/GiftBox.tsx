"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Gift, GiftLook, GiftSurprise } from "@/lib/birthday/types";
import { useReducedMotion } from "./useReducedMotion";

type Phase = "closed" | "shaking" | "loosening" | "opening" | "open";
const ORDER: Phase[] = ["closed", "shaking", "loosening", "opening", "open"];

const LOOKS: Record<
  GiftLook,
  { box: string; lid: string; ribbon: string; pattern?: string }
> = {
  blush: { box: "#f3b9c3", lid: "#f8ced4", ribbon: "#8f2145" },
  stripes: { box: "#fff1ea", lid: "#d5627f", ribbon: "#d5627f", pattern: "stripes" },
  hearts: { box: "#d5627f", lid: "#e07f97", ribbon: "#fff1ea", pattern: "hearts" },
  dots: { box: "#fbdfe0", lid: "#8f2145", ribbon: "#cfa254", pattern: "dots" },
  wine: { box: "#8f2145", lid: "#a62c54", ribbon: "#e6c380" },
};

function Surprise({ kind }: { kind: GiftSurprise }) {
  switch (kind) {
    case "heart":
      return (
        <path
          d="M100 78C72 56 62 42 66 28c4-13 22-15 34 2 12-17 30-15 34-2 4 14-6 28-34 50z"
          fill="#cf5c79"
        />
      );
    case "brain":
      return (
        <g fill="#f3a9b7" stroke="#8f2145" strokeWidth="2.5">
          <path d="M98 20c-10-8-24-4-25 7-11 3-13 17-5 23-3 11 8 20 18 16 4 7 12 6 12 0z" />
          <path d="M102 20c10-8 24-4 25 7 11 3 13 17 5 23 3 11-8 20-18 16-4 7-12 6-12 0z" />
          <path
            d="M80 32c6-1 9 3 9 8M78 52c5 1 9-1 11-5M120 32c-6-1-9 3-9 8M122 52c-5 1-9-1-11-5"
            fill="none"
          />
        </g>
      );
    case "star":
      return (
        <g fill="#e6c380">
          <path d="M100 12l9 21 23 2-17 15 5 22-20-12-20 12 5-22-17-15 23-2z" />
          <circle cx="64" cy="26" r="4" />
          <circle cx="137" cy="66" r="4" />
        </g>
      );
    case "film":
      return (
        <g>
          <rect x="62" y="30" width="76" height="46" rx="4" fill="#fff1ea" />
          <path
            d="M62 30l74-12 2 12-76 12zM72 28l8 11M90 25l8 11M108 22l8 11"
            fill="#cf5c79"
            stroke="#470f24"
            strokeWidth="3"
          />
          <path d="M94 48l18 10-18 10z" fill="#8f2145" />
        </g>
      );
    case "letter":
      return (
        <g>
          <rect x="60" y="18" width="80" height="56" rx="3" fill="#fff5ee" />
          <path
            d="M60 20l40 30 40-30"
            fill="none"
            stroke="#d9a3ad"
            strokeWidth="3"
          />
          <circle cx="100" cy="50" r="9" fill="#cf5c79" />
        </g>
      );
  }
}

export function GiftBox({
  gift,
  onOpen,
}: {
  gift: Gift;
  onOpen: () => void;
}) {
  const [phase, setPhase] = useState<Phase>("closed");
  const reduced = useReducedMotion();
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const at = (p: Phase) => ORDER.indexOf(phase) >= ORDER.indexOf(p);
  const look = LOOKS[gift.look];
  const id = `gift-${gift.id}`;

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function press() {
    if (phase === "open") return onOpen();
    if (phase !== "closed") return;
    if (reduced) {
      setPhase("open");
      return onOpen();
    }
    setPhase("shaking");
    timers.current = [
      setTimeout(() => setPhase("loosening"), 750),
      setTimeout(() => setPhase("opening"), 1500),
      setTimeout(() => {
        setPhase("open");
        onOpen();
      }, 3100),
    ];
  }

  const fold = { transformBox: "fill-box" } as const;

  return (
    <button
      type="button"
      onClick={press}
      aria-label={
        phase === "open"
          ? `Look inside again: ${gift.title}`
          : `Open gift: ${gift.title}`
      }
      className="group flex w-40 flex-col items-center sm:w-52"
    >
      <motion.svg
        viewBox="0 0 200 214"
        className="w-full overflow-visible transition-transform duration-300 group-hover:-translate-y-1"
        animate={
          phase === "shaking"
            ? { rotate: [0, -5, 5, -6, 6, -3, 3, 0], y: [0, -4, 0, -5, 0, -2, 0] }
            : { rotate: 0, y: 0 }
        }
        transition={{ duration: 0.7 }}
      >
        <defs>
          <pattern id={`${id}-stripes`} width="22" height="22" patternUnits="userSpaceOnUse">
            <rect width="9" height="22" fill="#f0a9b6" />
          </pattern>
          <pattern id={`${id}-dots`} width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="6" r="3.5" fill="#cf5c79" />
            <circle cx="17" cy="17" r="3.5" fill="#cf5c79" />
          </pattern>
          <pattern id={`${id}-hearts`} width="28" height="26" patternUnits="userSpaceOnUse">
            <path
              d="M14 19C8 14 6 11 7 8c1-3 5-3 7 0 2-3 6-3 7 0 1 3-1 6-7 11z"
              fill="#f8ced4"
            />
          </pattern>
          <clipPath id={`${id}-out`}>
            <rect x="-40" y="-80" width="280" height="202" />
          </clipPath>
        </defs>

        {/* inside of the box */}
        <rect x="34" y="100" width="132" height="26" fill="#2a0814" />

        <g clipPath={`url(#${id}-out)`}>
          <motion.g
            initial={false}
            animate={{
              y: at("opening") ? 14 : 96,
              scale: at("opening") ? 1 : 0.6,
              opacity: at("opening") ? 1 : 0,
            }}
            transition={{ type: "spring", stiffness: 60, damping: 9, delay: at("opening") ? 0.45 : 0 }}
          >
            <Surprise kind={gift.surprise} />
          </motion.g>
        </g>

        {/* box */}
        <rect x="30" y="112" width="140" height="96" fill={look.box} />
        {look.pattern && (
          <rect x="30" y="112" width="140" height="96" fill={`url(#${id}-${look.pattern})`} />
        )}
        <rect x="30" y="112" width="140" height="10" fill="#2a0814" opacity=".14" />
        <motion.rect
          x="89" y="112" width="22" height="96" fill={look.ribbon}
          initial={false}
          animate={{ scaleY: at("loosening") ? 0 : 1 }}
          transition={{ duration: 0.65, ease: "easeIn" }}
          style={{ ...fold, originY: 1 }}
        />

        {/* lid */}
        <motion.g
          initial={false}
          animate={
            at("opening")
              ? { rotate: -34, x: -46, y: -8, opacity: 1 }
              : { rotate: 0, x: 0, y: 0, opacity: 1 }
          }
          transition={{ type: "spring", stiffness: 70, damping: 11 }}
          style={{ ...fold, originX: 0, originY: 1 }}
        >
          <rect x="22" y="86" width="156" height="30" rx="2" fill={look.lid} />
          <motion.rect
            x="89" y="86" width="22" height="30" fill={look.ribbon}
            initial={false}
            animate={{ opacity: at("loosening") ? 0 : 1 }}
          />
        </motion.g>

        {/* bow */}
        <motion.g
          initial={false}
          animate={
            at("loosening")
              ? { y: 62, rotate: 22, scaleX: 1.25, scaleY: 0.5, opacity: 0 }
              : { y: 0, rotate: 0, scaleX: 1, scaleY: 1, opacity: 1 }
          }
          transition={{ duration: 0.75, ease: "easeIn" }}
          style={{ ...fold, originX: 0.5, originY: 0.7 }}
          fill={look.ribbon}
        >
          <path d="M100 84C82 50 48 46 50 68c1 14 28 18 50 16z" />
          <path d="M100 84c18-34 52-38 50-16-1 14-28 18-50 16z" />
          <path d="M98 84l-22 24 14-2 12-20zM102 84l22 24-14-2-12-20z" />
          <path
            d="M96 80C84 64 66 60 62 68M104 80c12-16 30-20 34-12"
            fill="none" stroke="#2a0814" strokeOpacity=".25" strokeWidth="3"
          />
          <rect x="91" y="75" width="18" height="16" rx="5" />
        </motion.g>
      </motion.svg>
      <span className="font-display mt-4 text-center text-xl leading-tight text-cream sm:text-2xl">
        {gift.title}
      </span>
    </button>
  );
}
