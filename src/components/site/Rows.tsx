import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import type { Product } from "@/lib/products";
import type { Work } from "@/lib/work";

const Thumb = ({ src, alt }: { src: string; alt: string }) => (
  <Tilt className="hidden w-56 shrink-0 md:block" max={10}>
    <img src={src} alt={alt} loading="lazy" width={1280} height={800} className="aspect-[16/10] w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0" />
  </Tilt>
);

export function ProductRow({ p, i }: { p: Product; i: number }) {
  const inner = (
    <div className="group row-link flex items-center gap-6 border-b border-border px-2 py-6 sm:px-4">
      <span className="font-mono-label muted-in-row w-8 text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
      <Thumb src={p.img} alt={p.title} />
      <div className="min-w-0 flex-1">
        <h3 className="text-xl font-semibold sm:text-2xl">{p.title}</h3>
        <p className="muted-in-row mt-2 max-w-xl text-sm text-muted-foreground">{p.desc}</p>
        <p className="font-mono-label muted-in-row mt-3 text-muted-foreground">{p.category} · {p.tech.join(" / ")}</p>
      </div>
      <span className="font-mono-label border border-current px-2 py-1">{p.price}</span>
      <ArrowUpRight className="size-6 shrink-0" />
    </div>
  );
  return <Reveal delay={i * 0.05}><Link to="/products/$slug" params={{ slug: p.slug }}>{inner}</Link></Reveal>;
}

export function WorkRow({ w, i }: { w: Work; i: number }) {
  const inner = (
    <div className="group row-link flex items-center gap-6 border-b border-border px-2 py-6 sm:px-4">
      <span className="font-mono-label muted-in-row w-8 text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
      <Thumb src={w.img} alt={w.title} />
      <div className="min-w-0 flex-1">
        <h3 className="text-xl font-semibold sm:text-2xl">{w.title}</h3>
        <p className="font-mono-label muted-in-row mt-2 text-muted-foreground">{w.client} · {w.category}</p>
        <p className="muted-in-row mt-3 max-w-xl text-sm text-muted-foreground"><b className="text-foreground group-hover:text-inherit">Problem:</b> {w.problem}</p>
        <p className="muted-in-row mt-1 max-w-xl text-sm text-muted-foreground"><b className="text-foreground group-hover:text-inherit">Built:</b> {w.built}</p>
        <p className="mt-3 text-sm font-semibold">{w.result}</p>
      </div>
      <ArrowUpRight className="size-6 shrink-0" />
    </div>
  );
  return <Reveal delay={i * 0.05}>{w.href ? <a href={w.href}>{inner}</a> : inner}</Reveal>;
}

