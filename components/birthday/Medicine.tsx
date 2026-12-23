"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { medicine } from "@/lib/birthday/content";
import { throwPetals } from "./throwPetals";

const BEAT = "l14 0 6 -10 7 10 9 0 7 14 11 -78 12 96 8 -32 12 0 8 -12 9 12 17 0";
const TRACE = `M0 90 ${BEAT} ${BEAT} l20 0 C300 90 330 142 330 142 C262 92 282 40 308 40 C322 40 330 54 330 60 C330 54 338 40 352 40 C378 40 398 92 330 142 C330 142 360 90 400 90 l20 0 ${BEAT} l60 0`;

function Coat() {
  const { nameTag } = medicine;
  return (
    <svg
      viewBox="0 0 800 520"
      role="img"
      aria-label={`A white coat with a stethoscope and a name tag that says ${nameTag.name}, ${nameTag.role}`}
      className="mx-auto block w-[150%] max-w-[900px] -translate-x-[15%] sm:w-full sm:translate-x-0"
    >
      {/* the dress underneath */}
      <path d="M250 0h300L400 400z" fill="#74193a" />
      <path d="M318 0h164c-14 60-46 92-82 92S332 60 318 0z" fill="#fbe4e4" />
      {/* lapels */}
      <g fill="#fff" stroke="#dcc7ca" strokeWidth="3" strokeLinejoin="round">
        <path d="M262 0 400 410 372 430 208 236l44-22-58-36L212 0z" />
        <path d="M538 0 400 410l28 20 164-194-44-22 58-36L588 0z" />
      </g>
      <path d="M400 412v108" stroke="#dcc7ca" strokeWidth="3" />
      <circle cx="418" cy="468" r="9" fill="#fff" stroke="#c9adb2" strokeWidth="3" />
      {/* stethoscope */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M286 0C292 130 306 220 340 262c20 24 20 62 0 84M514 0c-6 130-20 220-54 262-28 34-72 28-104 78"
          stroke="#2a0814"
          strokeWidth="11"
        />
        <circle cx="336" cy="366" r="25" fill="#cfa254" stroke="#a87f38" strokeWidth="5" />
        <circle cx="336" cy="366" r="12" fill="#fff5ee" />
      </g>
      {/* pocket, pens and name tag */}
      <g>
        <path d="M560 300v60M578 292v60" stroke="#cf5c79" strokeWidth="9" strokeLinecap="round" />
        <path d="M596 300v60" stroke="#cfa254" strokeWidth="9" strokeLinecap="round" />
        <path d="M486 336h140v128l-70 22-70-22z" fill="#fff" stroke="#dcc7ca" strokeWidth="3" />
        <rect x="470" y="352" width="172" height="62" rx="5" fill="#74193a" />
        <text
          x="556" y="381" textAnchor="middle" fill="#fff5ee"
          style={{ font: "26px var(--font-fell)" }}
        >
          {nameTag.name}
        </text>
        <text
          x="556" y="402" textAnchor="middle" fill="#f5cfd3"
          style={{ font: "14px var(--font-figtree)" }}
        >
          {nameTag.role}
        </text>
      </g>
    </svg>
  );
}

function Heartbeat() {
  const { heartbeat } = medicine;
  const [checks, setChecks] = useState(0);
  const [done, setDone] = useState(false);
  return (
    <div className="mt-14 text-center">
      <svg viewBox="0 0 760 170" className="w-full" aria-hidden>
        <path d="M0 90h760" stroke="#f5cfd3" strokeWidth="3" />
        {checks > 0 && (
          <motion.path
            key={checks}
            d={TRACE}
            fill="none"
            stroke="#cf5c79"
            strokeWidth="5"
            strokeLinejoin="round"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3.6, ease: "linear" }}
            onAnimationComplete={() => setDone(true)}
          />
        )}
      </svg>
      <p aria-live="polite" className="font-display min-h-16 text-2xl leading-snug text-wine">
        {done && heartbeat.result}
      </p>
      <button
        type="button"
        disabled={checks > 0 && !done}
        onClick={(e) => {
          setDone(false);
          setChecks(checks + 1);
          throwPetals(e.currentTarget, 10);
        }}
        className="mt-3 min-h-12 rounded-full bg-wine px-6 font-medium text-cream transition-colors hover:bg-burgundy disabled:opacity-60"
      >
        {checks > 0 && !done
          ? "Listening…"
          : checks
            ? heartbeat.again
            : heartbeat.button}
      </button>
    </div>
  );
}

/** The whole section is the coat: she scrolls down the front of it. */
export function Medicine() {
  const { prescription } = medicine;
  return (
    <section
      id="medicine"
      className="scalloped bg-white pb-24 sm:pb-32"
    >
      <div className="overflow-hidden">
        <Coat />
      </div>
      <div className="mx-auto max-w-2xl px-6">
        <h2 className="font-display mt-8 text-center text-[clamp(2.8rem,11vw,5.5rem)] leading-[0.92] text-wine">
          {medicine.heading}
        </h2>
        <div className="mt-8 space-y-5 text-lg leading-relaxed">
          {medicine.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <Heartbeat />
        <div className="mx-auto mt-16 max-w-md rotate-1 bg-[#fdeef0] p-7 shadow-[0_5px_7px_rgb(71_15_36/0.2)]">
          <h3 className="font-display text-3xl text-wine">
            {prescription.heading}
          </h3>
          <dl className="mt-4 space-y-3">
            {prescription.items.map((item) => (
              <div key={item.what}>
                <dt className="font-semibold">{item.what}</dt>
                <dd>{item.how}</dd>
              </div>
            ))}
          </dl>
          <p className="font-hand mt-6 text-right text-4xl leading-none text-rosy">
            {prescription.signedBy}
          </p>
        </div>
      </div>
    </section>
  );
}
