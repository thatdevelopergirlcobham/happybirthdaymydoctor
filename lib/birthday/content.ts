/**
 * EVERYTHING YOU CAN EDIT LIVES HERE.
 *
 * Words: change any text below and save.
 * Photos and videos: drop the files into /public/birthday/... and
 * they show up by themselves. Use `photoDetails` and `videoDetails`
 * further down to give a file a caption, date or intro.
 */
import type {
  Gift,
  LoveNote,
  MediaDetails,
  OpeningScene,
  PhotoDetails,
  Picture,
  Scrap,
} from "./types";

/** Background music. volume goes from 0 to 1. */
export const music = {
  src: "/birthday/music/bgsound.m4a",
  volume: 0.5,
};

/* ------------------------------------------------------------------ */
/* The opening                                                         */
/* ------------------------------------------------------------------ */

export const opening: OpeningScene[] = [
  {
    kind: "narration",
    lines: [
      {
        text: "I've read thousands of novels, most proclaiming love in the most beautiful ways imaginable.",
      },
      {
        text: "I've read Elizabeth Bennet's words, seen love written in a thousand different ways,",
      },
      { text: "but somehow, none of them quite prepared me for you." },
      {
        text: "Mary Oliver Nsikhe, you are a love story of your own.",
        big: true,
      },
    ],
    next: "Turn the page",
  },
  {
    kind: "portrait",
    lines: [
      { text: "And there she is.", big: true },
      { text: "The girl who became my girl. My day one. My favourite human." },
      { text: "Twenty looks so good on you, Mary." },
    ],
    next: "Keep reading",
  },
  {
    kind: "after",
    title: "AFTER",
    year: "2019",
    lines: [
      {
        text: "Because some people come into your life, and afterwards, nothing is quite the same.",
      },
    ],
    next: "And after you?",
  },
  {
    kind: "afterMessage",
    lines: [
      { text: "You just entered my everyday life and sat down." },
      {
        text: "Now it's “hey babyyyyyyy” and “how was your night”. It's you keeping food for me because I said I'm coming.",
      },
      {
        text: "I can't even tell you when it happened. I just know there's before Mary, and there's after. And omo, I'm not going back.",
      },
    ],
    next: "One more movie",
  },
  {
    kind: "meBeforeYou",
    title: "ME BEFORE YOU",
    year: "2016",
    lines: [
      { text: "Me before you, and me after you." },
      {
        text: "Because having you in my life has been one of those things I wouldn't exchange for anything.",
      },
    ],
    next: "Start your birthday",
  },
];

/* ------------------------------------------------------------------ */
/* The birthday hero                                                   */
/* ------------------------------------------------------------------ */

export const hero = {
  heading: "TWENTY LOOKS BEAUTIFUL ON YOU.",
  message:
    "To my favourite girl, my day-one, my Mary. Today is all about you.",
  button: "Open your birthday surprise",
  portraitAlt: "Mary, in braids and glossy lips, looking right at you",
  /** Which part of the photo to keep in view when it is cropped. */
  portraitFocus: "40% 45%",
};

/* ------------------------------------------------------------------ */
/* The letter                                                          */
/* ------------------------------------------------------------------ */

export const letter = {
  greeting: "My babyyyyyyyy,",
  paragraphs: [
    "You're twenty. TWENTY!!! Omo. 😭❤️",
    "You know me, I don't know how to say everything in one message. So manage this one, it's long.",
    "You're my day one. My best friend, my baby, my mama, my sister. I know that's plenty titles for one person, but you're the one doing all the jobs, so take them.",
    "On my own birthday you told me that the day we first talked, you were thinking I'm another annoying person you should avoid. Avoid who?? 😹 See your life now. You're stuck with me.",
    "Thank you for being here, my love. Sincerely, you've kept me going so many more days than you think. Sometimes it was food. Sometimes it was just “hey babyyyyy” on a day I was not okay. You probably didn't think it was anything. It was something to me.",
    "And your brain?? Abeg. You be unstoppable force. I've seen you put effort into things, I've seen you tired and still going, and I'm just there like yes, that's my girl. I even like using you to brag sef.",
    "I am more than proud of you. The white coat, yes. The exams, yes. But also you, on a random day, tired and hungry, still showing up. I'm proud of the woman you're becoming, and I get to watch it from the front seat.",
    "I hope your twenties are soft with you, my princess. I hope you go out, travel, laugh till your belly pains you, get the money, get the rest. I hope good things find you before you even start looking. You deserve all of it, and I'm not saying it because it's your birthday.",
    "I love you so much, Mary Oliver Nsikhe. In every season, time and place. (Yes, I stole that from you. It's mine now. 🥹❤️)",
  ],
  signOff: "Your day one,",
  signature: "Dawn",
};

/* ------------------------------------------------------------------ */
/* The scrapbook                                                       */
/* ------------------------------------------------------------------ */

export const scrapbook = {
  heading: "Our little world",
  intro: "Little pieces of us. Tap a picture to see it properly.",
  /** Put her main portrait in the scrapbook too. */
  includeHeroPhoto: true,
  heroPhoto: {
    caption: "this face. omo. 😭❤️",
    description: "My babe.",
  } satisfies PhotoDetails,
};

/**
 * Optional details for each photo, by file name.
 * Anything you leave out still shows, just without a caption.
 *
 * layout: "polaroid" | "page" | "full"
 *
 * Example:
 *   "white-coat.jpg": {
 *     caption: "my doctor",
 *     date: "30 November",
 *     description: "Longer words for the full-screen view.",
 *     layout: "full",
 *     focus: "50% 20%",
 *   },
 */
export const photoDetails: Record<string, PhotoDetails> = {
  "01-dawn-and-dr.jpeg": {
    caption: "me and my doctor 🥹",
    alt: "A close selfie of two friends, heads together, one with a stethoscope around her neck",
    layout: "page",
    focus: "50% 45%",
  },
  "02-dr-mary.jpeg": {
    caption: "Dr. Mary. omo.",
    alt: "Mary standing with a stethoscope around her neck",
    layout: "polaroid",
    focus: "50% 45%",
  },
  "03-last-year-birthday.jpeg": {
    caption: "last year's birthday",
    alt: "Two friends leaning on each other and smiling behind a birthday cake",
    layout: "page",
    focus: "50% 70%",
  },
  "04-mary.jpeg": {
    caption: "fine girl",
    alt: "Mary leaning against a yellow wall with a small smile",
    layout: "polaroid",
    focus: "50% 55%",
  },
  "05-my-whole-world.jpeg": {
    caption: "my whole world ❤️",
    alt: "Three friends laughing at a table with a birthday cake",
    layout: "full",
    focus: "60% 50%",
  },
};

/** The note itself. To use another picture, replace the file. */
const fiftyNaira: Picture = {
  src: "/birthday/extras/fifty-naira.jpg",
  alt: "A Nigerian fifty naira note",
  width: 640,
  height: 356,
};

/** Paper scraps tucked between the photographs. All of these happened. */
export const scraps: Scrap[] = [
  {
    date: "6 September",
    text: "I came to your house and you made me choose between rice and stew and soup. I said I don't like rice and stew. You offered plantain. Na why I love you.",
    paper: "lined",
  },
  {
    text: "The 50 naira that joined us together. ❤️",
    image: fiftyNaira,
    paper: "receipt",
  },
  {
    date: "9 October",
    text: "“The love of your life is hereeeeeee”",
    note: "you, outside, coming to carry me for my birthday surprise",
    paper: "pink",
  },
  {
    date: "17 October",
    text: "I said treat me like a baby. You said I'm joining you to pound crayfish. 😡",
    paper: "gold",
  },
  {
    date: "30 November",
    text: "White coat day. My best friend. In a WHITE COAT. 🥹",
    paper: "lined",
  },
];

/* ------------------------------------------------------------------ */
/* The gifts                                                           */
/* ------------------------------------------------------------------ */

export const giftsSection = {
  heading: "Open your gifts",
  intro: "They're all yours. Don't rush, open them one by one.",
  allOpened: "You've opened everything. Greedy girl. I love you. 😹❤️",
};

export const gifts: Gift[] = [
  {
    id: "reminder",
    title: "A little reminder",
    surprise: "heart",
    look: "blush",
    content: {
      kind: "notes",
      button: "Tell me more",
      notes: [
        "Babe. This is for the days you forget.",
        "You are loved. By me. Every single day, even when my network is misbehaving and you're seeing one tick.",
        "You're never extra to me. You're the main thing.",
        "And you don't have to do anything to earn it. It mustn't be perfect. Just be Mary, that one is enough.",
        "I told you before and I'm telling you again: can't ever love you less. ❤️",
      ],
    },
  },
  {
    id: "brain",
    title: "Your brain is actually something else",
    surprise: "brain",
    look: "stripes",
    content: {
      kind: "report",
      heading: "Brain scan results",
      rows: [
        { label: "Patient", value: "Mary Oliver Nsikhe" },
        { label: "Level", value: "400. FOUR HUNDRED. 😭" },
        { label: "Size of brain", value: "Too big. Machine is confused." },
        { label: "Also fine?", value: "Yes. It's not fair to other people." },
        {
          label: "Diagnosis",
          value: "Unstoppable force. No cure. We're not looking for one.",
        },
      ],
      after: [
        "Me, I was struggling to spell stethoscope. You? You're wearing it.",
        "You wey pass MB and all your exams? Please. I brag about you to people who did not ask.",
        "Medicine is lucky to have you, my princess. I'm more than proud of you.",
      ],
    },
  },
  {
    id: "friendship",
    title: "Our friendship",
    surprise: "star",
    look: "hearts",
    content: {
      kind: "deck",
      button: "Next one",
      cards: [
        { text: "The 50 naira that joined us together. ❤️", image: fiftyNaira },
        "Your “new Benz” that you were driving to come and pick me on my birthday. 🤭",
        "“Dawn ohhhhhhh.” Once I see my name with that ohhh, I know there is gist. Or there is trouble.",
        "Mumu x2 😂😂😂",
        "Baby. Mama. Ml. My queen. My princess. My honey boo. My sugarrrrrr. We should pick one. We won't.",
        "You're my doctor. I'm your engineer. One of us must blow, and the other one must chop from it.",
        "Day one till whenever. You're not getting rid of me. ❤️",
      ],
    },
  },
  {
    // Shows once you add /public/birthday/videos/gift.mp4
    id: "video",
    title: "Something to remember",
    surprise: "film",
    look: "dots",
    content: {
      kind: "video",
      intro: "Sit down first. Okay, press play.",
    },
  },
  {
    id: "last",
    title: "One more thing, baby",
    surprise: "letter",
    look: "wine",
    content: {
      kind: "notes",
      button: "Go on",
      notes: [
        "You told me I became your person, and that you don't know exactly when it happened.",
        "Same here, mama. I can't point to the day.",
        "I just know that you're my person too. When I have gist, it's you. When I'm hungry, it's you. When everything is choking me, it's still you.",
        "Thank you for making me a better person. I said it on your white coat day and I meant it with my full chest.",
        "I'll love you when you're twenty, and when you're Dr. Nsikhe and too busy to reply me. I'll be there saying “hey babyyyyy” till you answer.",
        "I love you so much. That's the gift. The boxes were just for fine. 😭❤️",
      ],
    },
  },
];

/* ------------------------------------------------------------------ */
/* Things I love about you                                             */
/* ------------------------------------------------------------------ */

export const loveSection = {
  heading: "Things I love about you",
  intro: "I folded them so you'd have to open each one. 🤭",
};

export const loveNotes: LoveNote[] = [
  {
    title: "Your brain",
    text: "I hear the names of the things you're studying and I'm already tired. You? You pass them.",
  },
  {
    title: "How you think of people",
    text: "You asked me what I wanted for my birthday so many times that you ruined the surprise yourself. 😹 That's how much you care.",
  },
  {
    title: "You don't give up",
    text: "Tired, hungry, no data, no light. And you still go. I see it, mama. All of it.",
  },
  {
    title: "You show up",
    text: "You'd never planned a surprise before. You did mine basically alone. You outdid yourself.",
  },
  {
    title: "You're so you",
    text: "You don't do generic replies. If you're answering, you're ANSWERING. I respect it. I also fear it.",
  },
  {
    title: "You're mad funny",
    text: "You called your orientation an “introduction meeting into witchcraftcy”. I have not recovered. 😭",
  },
  {
    title: "You and medicine",
    text: "You'll tell me the suffer is real, and then you'll go back to that hospital. It fills my heart.",
  },
  {
    title: "You make love feel easy",
    text: "One “my babyyyyyy” from you and I've forgotten what was doing me.",
  },
  {
    title: "You're my person",
    text: "Not like a figure of speech. Like if they ask me who my person is, I'm giving them your name and surname.",
  },
];

/* ------------------------------------------------------------------ */
/* The medical student corner                                          */
/* ------------------------------------------------------------------ */

export const medicine = {
  heading: "Dr. Mary in the making.",
  nameTag: { name: "Dr. Mary", role: "loading… 400 level" },
  paragraphs: [
    "Congratulations, my baby. Look at you. 400 level, white coat, stethoscope, hospital. You did that. With your own brain and your own two eyes that have not slept.",
    "I know nothing about medicine. But for you, I'll start learning everything so I can contribute to your conversations. So far I can spell stethoscope. We move.",
    "The white coat is just a little stepping stone. Very soon it will be your sponsio, and I'll be there making noise.",
  ],
  heartbeat: {
    button: "Check your heartbeat",
    again: "Check again",
    result: "Twenty years strong. Doctor Dawn says you're fine. Very fine. 😌",
  },
  prescription: {
    heading: "Prescription",
    signedBy: "Dr. Dawn (not licensed)",
    items: [
      { what: "Birthday cake", how: "1 slice, 3 times daily" },
      { what: "Sleep", how: "Any time nobody is calling you for ward round" },
      { what: "Hugs from Dawn", how: "On arrival. No maximum dose" },
      { what: "Food", how: "BEFORE school, not only malt" },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Videos                                                              */
/* ------------------------------------------------------------------ */

export const mediaSection = {
  heading: "Press play, my love",
  intro: "Us, on video. Watch it as many times as you want.",
};

/**
 * Optional titles and introductions, by file name.
 *
 * Example:
 *   "us-at-the-beach.mp4": { title: "Us, outside", intro: "Look at your laugh." },
 */
export const videoDetails: Record<string, MediaDetails> = {};

/* ------------------------------------------------------------------ */
/* The ending                                                          */
/* ------------------------------------------------------------------ */

export const finale = {
  heading: "And before you go, my baby...",
  paragraphs: [
    "I love you. I'm putting it first so that even if you stop reading here, you've gotten the main thing.",
    "I'm grateful life brought us together. Out of everybody, I got you. I won, abeg.",
    "I'm proud of you. I'll say it till you're tired of hearing it, and then I'll say it again.",
    "I will always celebrate you. The big things with white coats, and the small ones, like surviving orientation from 9 to 4. 😹",
    "Enjoy being twenty, mama. Every bit of it. Go out. Eat the cake. Take the pictures. Let people do things for you for once.",
    "You deserve good things. Beautiful ones. On my birthday you told me, “May your 20's be it and more.” So take it back, my love. It and more.",
  ],
  closing:
    "Happy 20th birthday, my day-one girl. I love you so much. Always. ❤️",
  celebrate: "Throw more petals",
  replay: "Watch the opening again",
};

/* ------------------------------------------------------------------ */
/* Contents (the ribbon at the top corner)                             */
/* ------------------------------------------------------------------ */

export const chapters = [
  { id: "twenty", title: "Twenty" },
  { id: "letter", title: "A letter from me" },
  { id: "memories", title: "Our little world" },
  { id: "gifts", title: "Your gifts" },
  { id: "love", title: "Things I love about you" },
  { id: "medicine", title: "Dr. Mary" },
  { id: "media", title: "Press play" },
  { id: "ending", title: "Before you go" },
];
