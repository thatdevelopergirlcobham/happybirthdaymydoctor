import type { CSSProperties } from "react";

/** Fixed positions, so the server and the browser agree on them. */
const PETALS = [
  [4, 15, 0, 40, 300],
  [13, 11, 7, -50, -260],
  [24, 18, 3, 60, 420],
  [35, 10, 11, -30, 280],
  [46, 14, 5, 70, -380],
  [58, 12, 13, -60, 330],
  [67, 17, 1, 40, -300],
  [76, 10, 9, -70, 400],
  [87, 15, 4, 30, -280],
  [95, 12, 12, -80, 360],
];

export function Petals() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {PETALS.map(([left, size, delay, sway, spin]) => (
        <span
          key={left}
          className="petal falling"
          style={
            {
              left: `${left}%`,
              width: size,
              height: size,
              animationDuration: `${12 + (left % 7)}s`,
              animationDelay: `${delay}s`,
              animationFillMode: "backwards",
              "--sway": `${sway}px`,
              "--spin": `${spin}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
