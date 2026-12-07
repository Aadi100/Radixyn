import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import type { Product } from "@/lib/products";
import type { Work } from "@/lib/work";

const Thumb = ({ src, alt }: { src: string; alt: string }) => (
  <Tilt className="hidden w-56 shrink-0 md:block" max={10}>
    <img src={src} alt={alt} loading="lazy" decoding="async" width={1280} height={800} className="aspect-[16/10] w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0" />
  </Tilt>
);

const Index = ({ i }: { i: number }) => (
  <span className="font-mono-label muted-in-row hidden w-8 text-muted-foreground sm:block">{String(i + 1).padStart(2, "0")}</span>
);

const Price = ({ p, className = "" }: { p: Product; className?: string }) => (
  <span className={`font-mono-label shrink-0 border border-current px-2 py-1 ${className}`}>{p.price}</span>
);

export function ProductRow({ p, i }: { p: Product; i: number }) {
  const inner = (
    <div className="group row-link flex items-start gap-4 border-b border-border px-1 py-6 sm:items-center sm:gap-6 sm:px-4">
      <Index i={i} />
      <Thumb src={p.img} alt={`${p.title} screenshot`} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-3">
          <h3 className="text-xl font-semibold sm:text-2xl">{p.title}</h3>
          <Price p={p} className="sm:hidden" />
        </div>
        <p className="muted-in-row mt-2 max-w-xl text-sm text-muted-foreground">{p.desc}</p>
        <p className="font-mono-label muted-in-row mt-3 text-muted-foreground">{p.category} · {p.tech.join(" / ")}</p>
      </div>
      <Price p={p} className="hidden sm:inline-block" />
      <ArrowUpRight className="mt-1 size-6 shrink-0 sm:mt-0" />
    </div>
  );
  return <Reveal delay={i * 0.05}><Link to="/products/$slug" params={{ slug: p.slug }}>{inner}</Link></Reveal>;
}

export function WorkRow({ w, i }: { w: Work; i: number }) {
  const inner = (
    <div className="group row-link flex items-start gap-4 border-b border-border px-1 py-6 sm:items-center sm:gap-6 sm:px-4">
      <Index i={i} />
      <Thumb src={w.img} alt={`${w.title} for ${w.client}`} />
      <div className="min-w-0 flex-1">
        <h3 className="text-xl font-semibold sm:text-2xl">{w.title}</h3>
        <p className="font-mono-label muted-in-row mt-2 text-muted-foreground">{w.client} · {w.category}</p>
        <p className="muted-in-row mt-3 max-w-xl text-sm text-muted-foreground"><b className="text-foreground group-hover:text-inherit">Problem:</b> {w.problem}</p>
        <p className="muted-in-row mt-1 max-w-xl text-sm text-muted-foreground"><b className="text-foreground group-hover:text-inherit">Built:</b> {w.built}</p>
        <p className="mt-3 text-sm font-semibold">{w.result}</p>
      </div>
      {w.href && <ArrowUpRight className="mt-1 size-6 shrink-0 sm:mt-0" />}
    </div>
  );
  return <Reveal delay={i * 0.05}>{w.href ? <a href={w.href}>{inner}</a> : inner}</Reveal>;
}
