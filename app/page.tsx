import { Experience } from "@/components/birthday/Experience";
import { Finale } from "@/components/birthday/Finale";
import { Gifts } from "@/components/birthday/Gifts";
import { Hero } from "@/components/birthday/Hero";
import { Letter } from "@/components/birthday/Letter";
import { LoveNotes } from "@/components/birthday/LoveNotes";
import { Medicine } from "@/components/birthday/Medicine";
import { Scrapbook } from "@/components/birthday/Scrapbook";
import { Screening } from "@/components/birthday/Screening";
import { chapters, gifts } from "@/lib/birthday/content";
import { readMedia } from "@/lib/birthday/media";

export default function Page() {
  const media = readMedia();
  const hasScreening = media.videos.length > 0;

  // A gift with nothing inside it is not a gift, so it waits for its file.
  const readyGifts = gifts.filter(
    ({ content }) => content.kind !== "video" || media.giftVideo,
  );

  return (
    <Experience
      portrait={media.portrait}
      chapters={chapters.filter((c) => c.id !== "media" || hasScreening)}
    >
      <Hero portrait={media.portrait} />
      <Letter />
      <Scrapbook photos={media.photos} clips={media.scrapbookClips} />
      <Gifts
        gifts={readyGifts}
        video={media.giftVideo}
      />
      <LoveNotes />
      <Medicine />
      {hasScreening && <Screening videos={media.videos} />}
      <Finale />
    </Experience>
  );
}
