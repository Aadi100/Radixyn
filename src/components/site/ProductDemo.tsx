import { useEffect, useRef, useState } from "react";
import type { Demo } from "@/lib/products";

const frame = "border border-foreground/80 bg-card";
const bar = (label: string) => (
  <div className="font-mono-label flex items-center justify-between border-b border-border px-4 py-2 text-muted-foreground">
    <span>{label}</span>
    <span className="flex gap-1.5"><i className="size-2 rounded-full bg-border" /><i className="size-2 rounded-full bg-border" /><i className="size-2 rounded-full bg-primary" /></span>
  </div>
);

function Tasks() {
  const [items, setItems] = useState([
    { t: "Draft the Q1 plan", d: false },
    { t: "Reply to the vendor", d: true },
    { t: "Book dentist", d: false },
  ]);
  const [v, setV] = useState("");
  const left = items.filter((i) => !i.d).length;
  return (
    <div className={frame}>
      {bar("taskloop / this week")}
      <form className="flex border-b border-border" onSubmit={(e) => { e.preventDefault(); if (v.trim()) { setItems([{ t: v.trim(), d: false }, ...items]); setV(""); } }}>
        <input value={v} onChange={(e) => setV(e.target.value)} placeholder="Add a task and press Enter" className="w-full bg-transparent px-4 py-3 text-sm outline-none" />
      </form>
      <ul>
        {items.map((it, i) => (
          <li key={it.t + i} className="border-b border-border last:border-0">
            <button onClick={() => setItems(items.map((x, k) => (k === i ? { ...x, d: !x.d } : x)))} className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm">
              <span className={"flex size-4 items-center justify-center border border-foreground " + (it.d ? "bg-primary" : "")} />
              <span className={it.d ? "text-muted-foreground line-through" : ""}>{it.t}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="font-mono-label border-t border-border px-4 py-2 text-muted-foreground">{left} left this week</div>
    </div>
  );
}

const DATA = { "7d": [12, 30, 18, 44, 22, 36, 28], "30d": [20, 34, 28, 40, 26, 48, 32, 38, 30, 44, 36, 50], "90d": [28, 36, 30, 42, 38, 46, 34, 48, 40, 52, 44, 56] } as const;

function Chart() {
  const [r, setR] = useState<keyof typeof DATA>("7d");
  const d = DATA[r];
  const max = Math.max(...d);
  return (
    <div className={frame}>
      {bar("pocketledger / spending")}
      <div className="flex gap-2 border-b border-border p-3">
        {(Object.keys(DATA) as (keyof typeof DATA)[]).map((k) => (
          <button key={k} onClick={() => setR(k)} className={"font-mono-label border px-3 py-1 " + (r === k ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground")}>{k}</button>
        ))}
      </div>
      <div className="flex h-44 items-end gap-2 px-4 pt-6">
        {d.map((x, i) => (
          <div key={r + i} className="flex-1 bg-primary transition-all duration-500" style={{ height: `${(x / max) * 100}%` }} />
        ))}
      </div>
      <div className="font-mono-label border-t border-border px-4 py-2 text-muted-foreground">Total ${d.reduce((a, b) => a + b, 0) * 12}</div>
    </div>
  );
}

function Terminal({ demo }: { demo: Extract<Demo, { type: "terminal" }> }) {
  const [lines, setLines] = useState<string[]>([`Click a command to run it.`]);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const run = (c: (typeof demo.commands)[number]) => {
    timers.current.forEach(clearTimeout);
    setLines([`$ ${demo.prompt} ${c.cmd}`]);
    c.out.forEach((l, i) => {
      timers.current.push(window.setTimeout(() => setLines((p) => [...p, l]), 350 * (i + 1)));
    });
  };
  return (
    <div className={frame}>
      {bar(`${demo.prompt} / terminal`)}
      <div className="flex flex-wrap gap-2 border-b border-border p-3">
        {demo.commands.map((c) => (
          <button key={c.cmd} onClick={() => run(c)} className="font-mono-label border border-border px-3 py-1 text-muted-foreground hover:border-primary hover:text-primary">{c.cmd}</button>
        ))}
      </div>
      <pre className="min-h-44 whitespace-pre-wrap p-4 font-mono text-sm leading-relaxed">{lines.join("\n")}</pre>
    </div>
  );
}

// A cut-down slice of the Humanizer's checker: it only flags stock AI phrases.
const STOCK = [
  "in today's fast-paced world", "plays a crucial role", "delve into", "a testament to", "furthermore", "moreover",
  "in conclusion", "multifaceted", "seamless", "paramount", "leverage", "comprehensive", "underscores", "navigate the",
  "it is important to note", "ever-evolving", "robust", "unlock the potential", "game-changer", "landscape",
];
const PHRASE_RE = new RegExp(`(${STOCK.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
const SAMPLE =
  "In today's fast-paced world, artificial intelligence plays a crucial role in modern software. Furthermore, teams must delve into comprehensive strategies to leverage automation. We shipped the fix on Tuesday and it cut support tickets in half.";

function Phrases() {
  const [text, setText] = useState(SAMPLE);
  const parts = text.split(PHRASE_RE);
  const hits = parts.filter((_, i) => i % 2 === 1);
  return (
    <div className={frame}>
      {bar("humanizer / phrase check")}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, 600))}
        rows={6}
        aria-label="Text to check"
        className="block w-full resize-none border-b border-border bg-transparent px-4 py-3 text-sm outline-none"
      />
      <p className="min-h-28 px-4 py-3 text-sm leading-relaxed">
        {parts.map((p, i) => (i % 2 ? <mark key={i} className="bg-primary/20 text-foreground underline decoration-primary decoration-2 underline-offset-4">{p}</mark> : <span key={i}>{p}</span>))}
      </p>
      <div className="font-mono-label flex flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-2 text-muted-foreground">
        <span>{hits.length} stock {hits.length === 1 ? "phrase" : "phrases"}</span>
        <a href="https://humanizer.radixyn.com/" className="text-primary hover:underline">Full check: rhythm, variety, openings &rarr;</a>
      </div>
    </div>
  );
}

export function ProductDemo({ demo }: { demo: Demo }) {
  if (demo.type === "phrases") return <Phrases />;
  if (demo.type === "tasks") return <Tasks />;
  if (demo.type === "chart") return <Chart />;
  return <Terminal demo={demo} />;
}
