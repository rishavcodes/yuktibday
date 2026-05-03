export type Photo = {
  src: string;
  caption?: string;
  rotate?: number;
  tape?: "yellow" | "pink" | "blue";
};

export type Page =
  | { type: "cover" }
  | { type: "letter"; lines: string[]; signoff?: string }
  | { type: "photos"; photos: Photo[]; note?: string; heading?: string }
  | { type: "countdown" }
  | { type: "finale" };

const captions = [
  "main character behaviour",
  "look at her go",
  "10/10 angry bird mode",
  "softie underneath",
  "drama queen, certified",
  "the original chaos",
  "this face. that day.",
  "iconic, no notes",
  "captured: a Banti moment",
  "literal sunshine",
  "vibe checked",
  "emotional damage incoming",
  "remember this one?",
  "my favourite human",
  "tantrum era",
  "pure serotonin",
  "she did that",
  "permanent best friend",
  "feral but cute",
  "cuteness aggression",
  "cried laughing",
  "we will never forget",
  "absolute legend",
  "soft launch of a meltdown",
];

const rotations = [-3, -1.5, 1, 2.5, -2, 1.8, -1, 2, -2.5, 0.5];
const tapes: Array<"yellow" | "pink" | "blue"> = ["yellow", "pink", "blue"];

function buildPhoto(index: number): Photo {
  return {
    src: `/images/${String(index).padStart(2, "0")}.jpeg`,
    caption: captions[(index - 1) % captions.length],
    rotate: rotations[(index - 1) % rotations.length],
    tape: tapes[(index - 1) % tapes.length],
  };
}

function photoSpread(start: number, count: number, note?: string, heading?: string): Page {
  const photos: Photo[] = [];
  for (let i = 0; i < count; i++) photos.push(buildPhoto(start + i));
  return { type: "photos", photos, note, heading };
}

export const pages: Page[] = [
  { type: "cover" },

  {
    type: "letter",
    lines: [
      "Happy Birthday to my favourite",
      "chaos generator 🎉",
      "",
      "You're the perfect mix of overexcited,",
      "emotional, supportive, and sometimes",
      "very annoying — but that's exactly",
      "what makes you you.",
    ],
  },

  photoSpread(1, 2, "the original duo 💛", "chapter one"),
  photoSpread(3, 2, "exhibit A: chaos"),
  photoSpread(5, 2, "you in your natural habitat"),

  {
    type: "letter",
    lines: [
      "Honestly, life would be way too boring",
      "without your random energy,",
      "childish drama, and those cute little",
      "moments you don't even realize",
      "you create.",
    ],
  },

  photoSpread(7, 2, "case in point ↑"),
  photoSpread(9, 2),
  photoSpread(11, 2, "(this one's my favourite)"),

  {
    type: "letter",
    lines: [
      "March really did something special",
      "bringing you into this world.",
      "",
      "17 / 03 / 2001 — best day on the calendar.",
    ],
  },

  { type: "countdown" },

  photoSpread(13, 2, "softie hours"),
  photoSpread(15, 2),
  photoSpread(17, 2, "look how cute"),
  photoSpread(19, 2, "angry bird unlocked"),

  {
    type: "letter",
    lines: [
      "Through everything, you've always",
      "been there for me — no matter what —",
      "and I don't say this enough,",
      "but that means a lot.",
    ],
  },

  photoSpread(21, 2),
  photoSpread(23, 2, "years of this nonsense ✨"),
  photoSpread(25, 2),
  photoSpread(27, 2, "please never change"),

  {
    type: "letter",
    lines: [
      "Years of friendship,",
      "countless memories,",
      "and still somehow you manage",
      "to surprise me every day.",
    ],
  },

  photoSpread(29, 2),
  photoSpread(31, 2, "chaos, but make it cute"),
  photoSpread(33, 2),
  photoSpread(35, 2, "10/10 would friendship again"),

  {
    type: "letter",
    lines: [
      "Stay exactly the same",
      "chaotic, cute, emotional mess",
      "that I love calling",
      "my best friend 💛",
    ],
  },

  photoSpread(37, 2),
  photoSpread(39, 2, "permanent feature in my life"),
  photoSpread(41, 2),
  photoSpread(43, 2, "love you, idiot"),
  photoSpread(45, 3, "and a few more for the road →"),

  { type: "finale" },
];
