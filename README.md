# For Mary, on her 20th

A birthday website from Dawn: a three-chapter opening, a letter, a scrapbook, gifts and a white coat.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. The video gift and the "Press play" section stay hidden until you add videos.

## Add photos and videos

Drop files into these folders. They show up by themselves (rebuild or redeploy if the site is already live).

| What | Where | File types |
| --- | --- | --- |
| Main portrait (first file is used) | `public/birthday/hero/` | jpg, png, webp, avif |
| Scrapbook photos | `public/birthday/photos/` | jpg, png, webp, avif |
| Videos for "Press play" | `public/birthday/videos/` | mp4 (best), webm, mov |
| Videos inside the scrapbook | `public/birthday/videos/memory-anything.mp4` | same |
| Background music | `public/birthday/music/bgsound.m4a` | m4a, mp3 |
| The video gift | `public/birthday/videos/gift.mp4` | same |

- iPhone HEIC photos will not show. Export them as JPG first.
- For a video cover, put a picture with the same name beside it: `gift.mp4` and `gift.jpg`.
- Photos show in file name order: `01-beach.jpg`, `02-school.jpg`.

## Change the words

Everything written on the site is in `lib/birthday/content.ts`: the opening, letter, captions, gifts, love notes and the ending. Captions, dates and intros go in `photoDetails` and `videoDetails`, by file name.

The pace of the opening is set at the top of `components/birthday/Opening.tsx`.

## Privacy

The site asks search engines not to list it, but anyone with the link can open it.
