import { mediaSection } from "@/lib/birthday/content";
import type { Clip } from "@/lib/birthday/types";
import { VideoPlayer } from "./VideoPlayer";

export function Screening({ videos }: { videos: Clip[] }) {
  return (
    <section
      id="media"
      className="scalloped bg-burgundy px-6 py-24 text-cream sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-[clamp(2.8rem,11vw,6rem)] leading-[0.92]">
          {mediaSection.heading}
        </h2>
        <p className="mt-5 text-lg text-blush">{mediaSection.intro}</p>
        <div className="mt-16 flex flex-wrap items-start justify-center gap-x-12 gap-y-14">
          {videos.map((clip, i) => (
            <VideoPlayer
              key={clip.src}
              clip={clip}
              className={i === 0 ? "w-[44rem]" : "w-[24rem]"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
