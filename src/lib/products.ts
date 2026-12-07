import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";

export type Demo =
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
};

// DUMMY DATA. Replace every product, number and date with real ones.
export const products: Product[] = [
  {
    slug: "taskloop",
    img: p1,
    title: "Taskloop",
    tagline: "Plan your week, then actually do it.",
    category: "Web app",
    desc: "A weekly planner that rolls unfinished tasks forward and drops the ones you keep skipping.",
    long: "Taskloop is a small planner for people who over-plan. You list what you want to finish this week, and anything left over on Sunday either rolls forward once or gets dropped. No accounts, no sync, everything stays in your browser.",
    tech: ["React", "TypeScript", "IndexedDB"],
    price: "Free",
    priceLabel: "Free",
    features: [
      { t: "Roll-once rule", d: "Unfinished tasks move to next week one time. After that you decide: do it or drop it." },
      { t: "Works offline", d: "Data lives in your browser. Nothing is uploaded." },
      { t: "Keyboard first", d: "Add, check and reorder tasks without touching the mouse." },
    ],
    stats: [{ k: "12k", v: "Weekly users" }, { k: "4.8", v: "Average rating" }, { k: "0", v: "Accounts needed" }],
    demo: { type: "tasks" },
    releases: [
      { version: "1.4.0", date: "2026-11-18", notes: ["Added drag to reorder", "Dark mode follows system setting"] },
      { version: "1.3.2", date: "2026-10-02", notes: ["Fixed rollover on week boundaries"] },
    ],
  },
  {
    slug: "pocketledger",
    img: p2,
    title: "Pocketledger",
    tagline: "Know where the month went before it ends.",
    category: "Mobile app",
    desc: "Expense tracking on your phone that reads receipts and groups spending by week.",
    long: "Pocketledger lets you snap a receipt, confirm the amount and move on. It groups spending by week, flags subscriptions you forgot, and exports a clean CSV for your accountant.",
    tech: ["React Native", "SQLite"],
    price: "Paid",
    priceLabel: "$4.99 / month",
    features: [
      { t: "Receipt scanning", d: "Point the camera at a receipt and confirm the total." },
      { t: "Subscription finder", d: "Spots repeating charges so you can cancel what you don't use." },
      { t: "CSV export", d: "One tap gives your accountant a clean file." },
    ],
    stats: [{ k: "3.1k", v: "Paying users" }, { k: "4.6", v: "Store rating" }, { k: "2 min", v: "Average setup" }],
    demo: { type: "chart" },
    releases: [
      { version: "2.1.0", date: "2026-11-05", notes: ["Subscription finder", "Faster receipt scanning"] },
      { version: "2.0.0", date: "2026-09-12", notes: ["Rebuilt on React Native", "CSV export"] },
    ],
  },
  {
    slug: "sensorgrid",
    img: p3,
    title: "Sensorgrid",
    tagline: "Telemetry from the floor to a dashboard.",
    category: "Hardware + cloud",
    desc: "Firmware and dashboard for temperature and power sensors on small industrial sites.",
    long: "Sensorgrid is an ESP32 firmware plus a hosted dashboard. Flash a board, claim it with a code, and readings show up within a minute. Alerts go to email or webhook when a reading leaves its range.",
    tech: ["ESP32", "MQTT", "TimescaleDB"],
    price: "Paid",
    priceLabel: "$29 / device / month",
    features: [
      { t: "Claim in a minute", d: "Flash the board, enter the code, see data." },
      { t: "Range alerts", d: "Email or webhook when a reading leaves its range." },
      { t: "Offline buffer", d: "Boards store readings during outages and upload when back online." },
    ],
    stats: [{ k: "850", v: "Devices online" }, { k: "99.9%", v: "Ingest uptime" }, { k: "60 s", v: "Claim to first reading" }],
    demo: {
      type: "terminal",
      prompt: "sensorgrid",
      commands: [
        { cmd: "flash --board esp32", out: ["Detecting board... esp32-wroom", "Writing firmware 3.2.1 ... done", "Claim code: 7QF-29K"] },
        { cmd: "status", out: ["device 7QF-29K  online", "temp   23.4 C", "power  412 W", "last   4 s ago"] },
        { cmd: "alerts --list", out: ["temp > 40 C   email ops@example.com", "power > 900 W  webhook /hooks/power"] },
      ],
    },
    releases: [
      { version: "3.2.1", date: "2026-11-20", notes: ["Offline buffer raised to 48 hours"] },
      { version: "3.2.0", date: "2026-10-14", notes: ["Webhook alerts", "Claim-by-code flow"] },
    ],
  },
  {
    slug: "shipkit",
    img: p4,
    title: "Shipkit",
    tagline: "A deploy command that doesn't need a manual.",
    category: "Developer tool",
    desc: "A small CLI that builds, tests and deploys a Node project with one command.",
    long: "Shipkit wraps the build, test and deploy steps most Node projects repeat. Run one command, get a clear log, and roll back with another. Open source and free to use.",
    tech: ["Node.js", "TypeScript"],
    price: "Free",
    priceLabel: "Free and open source",
    features: [
      { t: "One command", d: "Build, test and deploy from a single call." },
      { t: "Rollback", d: "Return to the last good release with one command." },
      { t: "Readable logs", d: "Each step prints what it did and how long it took." },
    ],
    stats: [{ k: "2.4k", v: "GitHub stars" }, { k: "18k", v: "Weekly installs" }, { k: "MIT", v: "License" }],
    demo: {
      type: "terminal",
      prompt: "shipkit",
      commands: [
        { cmd: "ship", out: ["build   ok  4.1 s", "test    ok  9.8 s  (212 passed)", "deploy  ok  6.3 s", "live at https://app.example.com"] },
        { cmd: "rollback", out: ["Restoring release 41 ... done", "live at https://app.example.com"] },
        { cmd: "--help", out: ["ship       build, test and deploy", "rollback   restore the previous release", "logs       show the last run"] },
      ],
    },
    releases: [
      { version: "0.9.0", date: "2026-11-27", notes: ["Added rollback command", "Faster test step"] },
      { version: "0.8.3", date: "2026-10-30", notes: ["Fixed log colours on Windows"] },
    ],
    repoUrl: "https://github.com/Aadi100",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
