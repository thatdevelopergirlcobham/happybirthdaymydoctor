const HEART =
  "M12 21C5 15 2 11.5 2 7.8 2 5 4.2 3 6.8 3c2 0 3.9 1.1 5.2 3.2C13.3 4.1 15.2 3 17.2 3 19.8 3 22 5 22 7.8c0 3.7-3 7.2-10 13.2z";

/** Throws a handful of petals and hearts out of an element. */
export function throwPetals(from: Element, count = 36) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = from.getBoundingClientRect();
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText =
    "position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden";
  document.body.append(layer);

  const flights = Array.from({ length: count }, (_, i) => {
    const size = 10 + Math.random() * 14;
    const piece = document.createElement("div");
    piece.style.cssText = `position:absolute;left:${box.x + box.width / 2}px;top:${box.y + box.height / 2}px;width:${size}px;height:${size}px`;
    if (i % 3 === 0) {
      const color = i % 2 ? "#cfa254" : "#cf5c79";
      piece.innerHTML = `<svg viewBox="0 0 24 24" fill="${color}"><path d="${HEART}"/></svg>`;
    } else {
      piece.className = "petal";
    }
    layer.append(piece);

    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.4;
    const reach = 140 + Math.random() * 320;
    const x = Math.cos(angle) * reach;
    const y = Math.sin(angle) * reach;
    const turn = (Math.random() - 0.5) * 900;
    return piece.animate(
      [
        { transform: "translate(0,0) scale(.3)", opacity: 1 },
        {
          transform: `translate(${x}px,${y}px) rotate(${turn / 2}deg)`,
          opacity: 1,
          offset: 0.35,
          easing: "ease-in",
        },
        {
          transform: `translate(${x * 1.3}px,${y + 620}px) rotate(${turn}deg)`,
          opacity: 0,
        },
      ],
      {
        duration: 2600 + Math.random() * 1600,
        easing: "cubic-bezier(.1,.7,.3,1)",
        fill: "forwards",
      },
    ).finished;
  });
  Promise.allSettled(flights).then(() => layer.remove());
}
