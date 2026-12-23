import fs from "node:fs";
import path from "node:path";
import {
  hero,
  photoDetails,
  scrapbook,
  videoDetails,
} from "./content";
import type { Clip, Media, MediaDetails, Photo, PhotoLayout } from "./types";

const IMAGE = /\.(jpe?g|png|webp|avif)$/i;
const VIDEO = /\.(mp4|webm|mov|m4v)$/i;

/** Layouts for photos that don't choose one, so the page never looks like a grid. */
const LAYOUT_CYCLE: PhotoLayout[] = [
  "polaroid",
  "page",
  "polaroid",
  "polaroid",
  "full",
  "page",
];

function list(folder: string, pattern: RegExp) {
  const dir = path.join(process.cwd(), "public", "birthday", folder);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => pattern.test(file) && !file.startsWith("."))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
}

const url = (folder: string, file: string) =>
  `/birthday/${folder}/${encodeURIComponent(file)}`;

const stem = (file: string) => file.replace(/\.[^.]+$/, "");

function clips(
  folder: string,
  pattern: RegExp,
  details: Record<string, MediaDetails>,
) {
  // A picture with the same name as a video becomes its cover.
  const covers = list(folder, IMAGE);
  return list(folder, pattern).map((file) => {
    const cover = covers.find((c) => stem(c) === stem(file));
    const clip: Clip = {
      ...details[file],
      src: url(folder, file),
      poster: cover && url(folder, cover),
    };
    return { name: stem(file).toLowerCase(), clip };
  });
}

/** Reads the media folders at build time, so only files that exist are ever shown. */
export function readMedia(): Media {
  const heroFile = list("hero", IMAGE)[0];
  const portrait = heroFile ? url("hero", heroFile) : null;

  const photos: Photo[] = list("photos", IMAGE).map((file, i) => {
    const details = photoDetails[file] ?? {};
    return {
      ...details,
      src: url("photos", file),
      alt: details.alt ?? details.caption ?? "A photograph from our scrapbook",
      layout: details.layout ?? LAYOUT_CYCLE[i % LAYOUT_CYCLE.length],
    };
  });

  if (portrait && scrapbook.includeHeroPhoto) {
    photos.unshift({
      ...scrapbook.heroPhoto,
      src: portrait,
      alt: hero.portraitAlt,
      focus: hero.portraitFocus,
      layout: "polaroid",
    });
  }

  const videos = clips("videos", VIDEO, videoDetails);
  const isGift = (c: { name: string }) => c.name === "gift";
  const isMemory = (c: { name: string }) => c.name.startsWith("memory");

  return {
    portrait,
    photos,
    scrapbookClips: videos.filter(isMemory).map((c) => c.clip),
    videos: videos.filter((c) => !isGift(c) && !isMemory(c)).map((c) => c.clip),
    giftVideo: videos.find(isGift)?.clip ?? null,
  };
}
