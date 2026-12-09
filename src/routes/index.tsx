import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ProductRow, WorkRow } from "@/components/site/Rows";
import { Scene3D } from "@/components/site/Scene3D";
import { Reveal } from "@/components/site/Reveal";
import { Configurator } from "@/components/site/Configurator";
import { Magnetic } from "@/components/site/Magnetic";
import { products } from "@/lib/products";
import { work } from "@/lib/work";
import { services } from "@/lib/services";
import { SITE } from "@/lib/site";
import { abs, seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: "Custom Software Development & Products | Radixyn",
      description: SITE.description,
      path: "/",
      jsonLd: [{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Radixyn products",
        itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: abs(`/products/${p.slug}`) })),
      }],
    }),
  component: HomePage,
});

const steps = [
  { t: "Brief", d: "Send a short description of the problem. We reply with questions, not a pitch." },
  { t: "Scope", d: "A written scope, a price or estimate, and a timeline." },
  { t: "Build", d: "Working builds every week or two, so you see progress as it happens." },
  { t: "Hand over", d: "You own the code. We stay on for fixes if you want us to." },
];

function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-foreground/80">
        <div className="bg-grid absolute inset-0 -z-10" />
        <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 md:pb-20 md:pt-14 lg:px-8 lg:pb-28 lg:pt-24">
          <span className="font-mono-label animate-fade-up text-primary">( Radixyn / custom software studio )</span>
          <h1 className="mt-6 max-w-4xl animate-fade-up text-[2.35rem] font-semibold leading-[1.02] sm:text-6xl md:mt-8 lg:text-[4.4rem]" style={{ animationDelay: "0.08s" }}>
            Software we built.
            <br />
            <span className="text-primary">Software we'll build for you.</span>
          </h1>
          <p className="mt-6 max-w-md animate-fade-up text-base text-muted-foreground sm:text-lg md:mt-8" style={{ animationDelay: "0.16s" }}>
            Our own products, like a free AI checker and humanizer. And custom web, mobile, cloud and IoT software for people who need something specific.
          </p>
          {/* In the page flow on phones so it never sits on the text; floats right from md up. */}
          <Scene3D variant="core" className="relative -z-10 mx-auto h-[300px] w-full max-w-[360px] sm:h-[400px] sm:max-w-[460px] lg:absolute lg:right-0 lg:top-4 lg:h-[680px] lg:w-[680px] lg:max-w-none" />
          <div className="mt-6 grid lg:mt-14 max-w-3xl animate-fade-up border-t border-foreground/80 sm:grid-cols-2" style={{ animationDelay: "0.24s" }}>
            <Link to="/products" className="row-link group flex items-center justify-between border-b border-border p-5 sm:border-r">
              <span><span className="font-mono-label muted-in-row block text-muted-foreground">Option A</span><span className="text-xl font-semibold">Use our products</span></span>
              <ArrowUpRight className="size-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <Link to="/contact" className="row-link group flex items-center justify-between border-b border-border p-5">
              <span><span className="font-mono-label muted-in-row block text-muted-foreground">Option B</span><span className="text-xl font-semibold">Have us build yours</span></span>
              <ArrowUpRight className="size-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Products" title="Things we've built and shipped" description="Built, run and maintained by us. Open one and use it now." />
          <div className="mt-12 border-t border-border">
            {products.map((p, i) => <ProductRow key={p.title} p={p} i={i} />)}
          </div>
          <div className="mt-8"><Button asChild variant="outline"><Link to="/products">All products <ArrowRight className="size-4" /></Link></Button></div>
        </div>
      </section>

      {work.length > 0 && (
        <section className="pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader eyebrow="Client work" title="Built for other people" />
            <div className="mt-12 border-t border-border">
              {work.map((w, i) => <WorkRow key={w.title} w={w} i={i} />)}
            </div>
            <div className="mt-8"><Button asChild variant="outline"><Link to="/work">All client work <ArrowRight className="size-4" /></Link></Button></div>
          </div>
        </section>
      )}

      <section className="border-t border-foreground/80 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Custom software" title="What we build for clients" description="Six kinds of project, each with its own page: what it covers, how we work and the questions people ask." />
          <div className="mt-12 grid border-t border-border md:grid-cols-2">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 2) * 0.06}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="group row-link flex items-start justify-between gap-6 border-b border-border px-1 py-6 sm:px-4 md:odd:border-r">
                  <span>
                    <span className="block text-xl font-semibold">{s.h1}</span>
                    <span className="muted-in-row mt-2 block text-sm text-muted-foreground">{s.summary}</span>
                  </span>
                  <ArrowUpRight className="mt-1 size-6 shrink-0" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-foreground/80 bg-muted/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Custom builds" title="Pick what you want built" description="Choose a type and the shape changes. Then start the project with it already selected." />
          <div className="mt-12"><Configurator /></div>
        </div>
      </section>

      {work.some((w) => w.quote) && (
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader eyebrow="Clients" title="What people say" />
            <div className="mt-12 grid border-t border-foreground/80 md:grid-cols-2">
              {work.filter((w) => w.quote).map((w, i) => (
                <Reveal key={w.title} delay={i * 0.1}>
                  <figure className="h-full border-b border-border p-8 md:border-r md:last:border-r-0">
                    <blockquote className="text-2xl font-medium leading-snug">"{w.quote!.text}"</blockquote>
                    <figcaption className="font-mono-label mt-6 text-muted-foreground">{w.quote!.who}, {w.quote!.role}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Process" title="Four steps from idea to launch" />
          <div className="mt-12 grid border-t border-foreground/80 md:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.08}>
                <div className="h-full border-b border-border p-6 md:border-b-0 md:border-r md:last:border-r-0">
                  <div className="text-6xl font-semibold text-primary">{i + 1}</div>
                  <h3 className="mt-6 text-lg font-semibold">{s.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <Scene3D variant="gyro" className="pointer-events-none absolute -right-16 top-1/2 -z-0 h-[460px] w-[460px] -translate-y-1/2 opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <h2 className="max-w-3xl text-4xl font-semibold leading-[1.02] sm:text-6xl">Got something you want built?</h2>
          <p className="mt-6 max-w-md text-lg opacity-85">Send a short description. We reply within one business day.</p>
          <div className="mt-10"><Magnetic><Button asChild size="lg" className="bg-foreground text-background hover:bg-foreground/85">
            <Link to="/contact">Contact us <ArrowRight className="size-4" /></Link>
          </Button></Magnetic></div>
        </div>
      </section>
    </>
  );
}
