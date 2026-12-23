import type { SyntheticEvent } from "react";

/** Only one video plays at a time. */
export function pauseOthers(e: SyntheticEvent<HTMLMediaElement>) {
  for (const media of document.querySelectorAll("video"))
    if (media !== e.currentTarget) media.pause();
}
