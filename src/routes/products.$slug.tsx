import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ProductDemo } from "@/components/site/ProductDemo";
import { Tilt } from "@/components/site/Tilt";
import { Magnetic } from "@/components/site/Magnetic";
import { getProduct } from "@/lib/products";
import { SITE } from "@/lib/site";
import { abs, breadcrumbs, seo } from "@/lib/seo";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData: p }) => {
    if (!p) return seo({ title: "Product not found | Radixyn", description: SITE.description, path: "/products", noindex: true });
    const path = `/products/${p.slug}`;
    const price = p.price === "Free" ? "0" : p.priceLabel.match(/[\d.]+/)?.[0];
    return seo({
      title: p.metaTitle ?? `${p.title} | ${p.category} by Radixyn`,
      description: p.metaDescription ?? `${p.desc} ${p.priceLabel}.`,
      path,
      image: p.img,
      imageAlt: `${p.title} screenshot`,
      type: "product",
      jsonLd: [
        breadcrumbs([{ name: "Products", path: "/products" }, { name: p.title, path }]),
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: p.title,
          description: p.long,
          applicationCategory: p.appCategory ?? "BusinessApplication",
          operatingSystem: "Web",
          url: abs(path),
          image: abs(p.img),
          softwareVersion: p.releases[0]?.version,
          datePublished: p.releases[p.releases.length - 1]?.date,
          dateModified: p.releases[0]?.date,
          featureList: p.features.map((f) => f.t),
          publisher: { "@id": `${SITE.url}/#org` },
          ...(p.repoUrl ? { codeRepository: p.repoUrl } : {}),
          ...(p.liveUrl ? { sameAs: [p.liveUrl], installUrl: p.liveUrl } : {}),
          offers: { "@type": "Offer", ...(price ? { price } : {}), priceCurrency: "USD", url: abs(path), availability: "https://schema.org/InStock" },
        },
      ],
    });
  },
  component: ProductPage,
});

function ProductPage() {
  const p = Route.useLoaderData();
  const buy = p.liveUrl ?? (p.price === "Free" ? p.repoUrl ?? "/contact" : p.buyUrl ?? `mailto:${SITE.email}?subject=Buy ${p.title}`);
  const external = buy.startsWith("http") || buy.startsWith("mailto");
  const cta = p.liveUrl
    ? p.price === "Free" ? "Use it free" : `Open ${p.title}`
    : p.price === "Free" ? (p.repoUrl ? "Get it on GitHub" : "Use it free") : `Buy for ${p.priceLabel}`;
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-foreground/80">
        <div className="bg-grid absolute inset-0 -z-10" />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-20">
          <Reveal>
            <Link to="/products" className="font-mono-label -my-3 inline-block py-3 text-muted-foreground hover:text-primary">&larr; All products</Link>
            <p className="font-mono-label mt-8 text-primary">( {p.category} )</p>
            <h1 className="mt-4 text-[2.6rem] font-semibold leading-[1] sm:text-7xl">{p.title}</h1>
            <p className="mt-6 max-w-md text-xl">{p.tagline}</p>
            <p className="mt-4 max-w-md text-muted-foreground">{p.desc}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic>
                <Button asChild size="lg">
                  {external ? (
                    <a href={buy}>{cta} <ArrowRight className="size-4" /></a>
                  ) : (
                    <Link to="/contact">Use it free <ArrowRight className="size-4" /></Link>
                  )}
                </Button>
              </Magnetic>
              <span className="font-mono-label border border-current px-3 py-2">{p.priceLabel}</span>
            </div>
          </Reveal>
          <Tilt max={6}>
            <img src={p.img} alt={`${p.title} screenshot`} width={1280} height={800} fetchPriority="high" decoding="async" className="aspect-[16/10] w-full border border-foreground/80 object-cover" />
          </Tilt>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl grid-cols-3 px-4 sm:px-6 lg:px-8">
          {p.stats.map((s, i) => (
            <Reveal key={s.v} delay={i * 0.06}>
              <div className="border-r border-border p-6 last:border-r-0">
                <div className="text-3xl font-semibold text-primary sm:text-5xl">{s.k}</div>
                <div className="font-mono-label mt-2 text-muted-foreground">{s.v}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {p.demo ? (
            <SectionHeader eyebrow="Try it" title="Use it right here" description="This demo runs in your browser. Nothing is saved." />
          ) : (
            <SectionHeader eyebrow="About" title={`What ${p.title} does`} />
          )}
          <div className={"mt-12 grid gap-10 " + (p.demo ? "lg:grid-cols-2" : "max-w-3xl")}>
            {p.demo && <Reveal><ProductDemo demo={p.demo} /></Reveal>}
            <Reveal delay={0.1}>
              <p className="text-lg text-muted-foreground">{p.long}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.tech.map((t) => <span key={t} className="font-mono-label border border-border px-2 py-1">{t}</span>)}
              </div>
              {p.repoUrl && (
                <Button asChild variant="outline" className="mt-6"><a href={p.repoUrl}><Github className="size-4" /> Source on GitHub</a></Button>
              )}
              {p.liveUrl && (
                <Button asChild variant="outline" className="mt-6"><a href={p.liveUrl}>Open {new URL(p.liveUrl).host} <ArrowRight className="size-4" /></a></Button>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-foreground/80 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Features" title="What it does" />
          <div className="mt-12 grid md:grid-cols-3">
            {p.features.map((f, i) => (
              <Reveal key={f.t} delay={i * 0.08}>
                <div className="h-full border-t border-border p-6 md:border-r md:last:border-r-0">
                  <span className="font-mono-label text-primary">0{i + 1}</span>
                  <h3 className="mt-4 text-xl font-semibold">{f.t}</h3>
                  <p className="mt-2 text-muted-foreground">{f.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {p.releases.length > 0 && (
      <section className="border-t border-border pb-24 pt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Changelog" title="Recent releases" />
          <div className="mt-12 border-t border-border">
            {p.releases.map((r) => (
              <div key={r.version} className="grid gap-2 border-b border-border py-6 md:grid-cols-12">
                <span className="font-mono-label text-primary md:col-span-2">v{r.version}</span>
                <span className="font-mono-label text-muted-foreground md:col-span-2">{r.date}</span>
                <ul className="space-y-1 md:col-span-8">{r.notes.map((n) => <li key={n}>+ {n}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}
    </>
  );
}
