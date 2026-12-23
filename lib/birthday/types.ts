export type Line = { text: string; big?: boolean };

export type OpeningScene = {
  kind: "narration" | "portrait" | "after" | "afterMessage" | "meBeforeYou";
  title?: string;
  year?: string;
  lines: Line[];
  next: string;
};

export type PhotoLayout = "polaroid" | "page" | "full";

export type PhotoDetails = {
  caption?: string;
  date?: string;
  description?: string;
  alt?: string;
  layout?: PhotoLayout;
  /** CSS object-position, e.g. "50% 20%" */
  focus?: string;
};

export type MediaDetails = { title?: string; intro?: string; date?: string };

export type Photo = PhotoDetails & {
  src: string;
  alt: string;
  layout: PhotoLayout;
};

export type Clip = MediaDetails & { src: string; poster?: string };

export type Picture = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type DeckCard = string | { text: string; image: Picture };

export type Scrap = {
  date?: string;
  text: string;
  image?: Picture;
  note?: string;
  paper: "lined" | "receipt" | "pink" | "gold";
};

export type GiftLook =
  | "blush"
  | "stripes"
  | "hearts"
  | "dots"
  | "wine";

export type GiftSurprise =
  | "heart"
  | "brain"
  | "star"
  | "film"
  | "letter";

export type GiftContent =
  | { kind: "notes"; button: string; notes: string[] }
  | {
      kind: "report";
      heading: string;
      rows: { label: string; value: string }[];
      after: string[];
    }
  | { kind: "deck"; button: string; cards: DeckCard[] }
  | { kind: "video"; intro: string };

export type Gift = {
  id: string;
  title: string;
  surprise: GiftSurprise;
  look: GiftLook;
  content: GiftContent;
};

export type LoveNote = { title: string; text: string };

export type Media = {
  portrait: string | null;
  photos: Photo[];
  scrapbookClips: Clip[];
  videos: Clip[];
  giftVideo: Clip | null;
};
