import humanizer from "@/assets/humanizer.jpg";
import clipStudio from "@/assets/clip-studio.jpg";

export type Demo =
  | { type: "phrases" }
  | { type: "tasks" }
  | { type: "chart" }
  | { type: "terminal"; prompt: string; commands: { cmd: string; out: string[] }[] };

export type Release = { version: string; date: string; notes: string[] };

export type Product = {
  slug: string;
  img: string;
  title: string;
  tagline: string;
  category: string;
  desc: string;
  long: string;
  tech: string[];
  price: "Free" | "Paid";
  priceLabel: string;
  features: { t: string; d: string }[];
  stats: { k: string; v: string }[];
  demo?: Demo; // only for a real interactive slice of the product; omit otherwise
  releases: Release[];
  buyUrl?: string; // Stripe / Lemon Squeezy payment link for paid products
  repoUrl?: string; // public repo for open-source products
  liveUrl?: string; // where the product runs, if it's a hosted app
  appCategory?: string; // schema.org applicationCategory, e.g. UtilitiesApplication, BusinessApplication
  metaTitle?: string; // <title>, under about 60 characters. Falls back to a generated one.
  metaDescription?: string; // 120 to 160 characters. Falls back to `desc`.
};

export const products: Product[] = [
  {
    slug: "humanizer",
    img: humanizer,
    title: "Humanizer & AI Checker",
    tagline: "See which sentences read as AI, then make them sound like you.",
    category: "Web app",
    desc: "A free AI checker, AI humanizer and plagiarism checker. No sign-up, and your text is never stored.",
    long: "Paste a draft and every sentence is scored for patterns common in AI-generated writing, with the reason it was flagged: stock phrases, even rhythm, repeated openings, low vocabulary variety. Then rewrite it in a natural, casual, professional or academic tone and compare the score before and after. A plagiarism checker compares essays with reference texts, and writing guides cover AI detection, paraphrasing and citations. No detector can prove who wrote a text, so the tool shows its reasons instead of a verdict.",
    tech: ["React", "Vite", "Self-hosted"],
    price: "Free",
    priceLabel: "Free",
    liveUrl: "https://humanizer.radixyn.com/",
    appCategory: "UtilitiesApplication",
    metaTitle: "Free AI Checker & AI Humanizer | Radixyn",
    metaDescription:
      "Check text for AI writing patterns sentence by sentence, then humanize it in your tone. Free, no sign-up, and your text is never stored. Built by Radixyn.",
    features: [
      { t: "Sentence-by-sentence AI check", d: "Each sentence is marked low, mixed or high, with the exact phrases and patterns behind the score." },
      { t: "Humanize in your tone", d: "Fast Polish swaps stock phrases and varies rhythm. Pick natural, casual, professional or academic, at light, medium or strong." },
      { t: "Plagiarism checker", d: "Compare an essay with up to three reference texts. Exact, near-exact and partial matches are highlighted per sentence." },
    ],
    stats: [{ k: "Free", v: "No sign-up" }, { k: "15k", v: "Characters per check" }, { k: "0", v: "Texts stored" }],
    demo: { type: "phrases" },
    releases: [],
  },
  {
    slug: "clip-studio",
    img: clipStudio,
    title: "Clip Studio",
    tagline: "Turn clips into finished videos.",
    category: "Web app",
    desc: "Finds the best Twitch and YouTube moments and edits them into Shorts, compilations and story videos with a voice, captions and a thumbnail. Pay per use.",
    long: "Clip Studio finds the best moments on Twitch and YouTube by game, topic or creator, then edits them into vertical Shorts, long compilations or AI story videos, with a narrator voice, burned-in captions and a thumbnail. Every clip credits its creator and links the original, and a safety check runs on each one. Upload to your own YouTube channel automatically or hold videos for review, and schedule the studio to make videos for you. You pay with tokens for what you use, new members start with free tokens, and a failed video costs nothing.",
    tech: ["Web app", "AI voice & writing", "YouTube upload"],
    price: "Paid",
    priceLabel: "Pay per use",
    liveUrl: "https://clipstudio.radixyn.com/",
    appCategory: "MultimediaApplication",
    metaTitle: "Clip Studio: Turn Clips into YouTube Videos | Radixyn",
    metaDescription:
      "Find the best Twitch and YouTube moments and turn them into Shorts, compilations and story videos with voice, captions and thumbnails. Start free, pay per use.",
    features: [
      { t: "Find the moment", d: "Search Twitch and YouTube by game, topic or creator, in Normal, Trending or Creative Commons mode. Every clip credits its creator and links the original." },
      { t: "Shorts, compilations and story videos", d: "Make a vertical Short, join many clips into one long video, or pick a genre and let AI write, draw and narrate a story." },
      { t: "Voice, captions and thumbnails", d: "An AI narrator, burned-in captions and a thumbnail in eight styles, with your own colours and logo." },
      { t: "Upload with control", d: "Upload to your own YouTube channel automatically or hold for review, Unlisted first, with a daily upload limit and a safety check on every clip." },
    ],
    stats: [{ k: "Tokens", v: "Pay for what you use" }, { k: "Free", v: "Tokens to start" }, { k: "0", v: "Cost if a video fails" }],
    releases: [],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
