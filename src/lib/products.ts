import humanizer from "@/assets/humanizer.jpg";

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
  demo: Demo;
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
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
