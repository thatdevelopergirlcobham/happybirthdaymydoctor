import { letter } from "@/lib/birthday/content";

export function Letter() {
  return (
    <section
      id="letter"
      aria-label="A letter from Dawn"
      className="scalloped bg-cream px-6 py-24 sm:py-32"
    >
      <article className="mx-auto max-w-[36rem]">
        <h2 className="font-display text-[clamp(2.4rem,9vw,4rem)] leading-none text-wine">
          {letter.greeting}
        </h2>
        <div className="mt-9 space-y-6 text-[1.125rem] leading-[1.75]">
          {letter.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <p className="mt-10 text-lg">{letter.signOff}</p>
        <p className="font-hand -rotate-3 text-[5rem] leading-none text-rosy">
          {letter.signature}
        </p>
      </article>
    </section>
  );
}
