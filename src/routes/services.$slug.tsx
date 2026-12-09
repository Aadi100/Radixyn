import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";
import type { Variant } from "@/components/site/Scene3D";
import { getService, services } from "@/lib/services";
import { SITE } from "@/lib/site";
import { abs, breadcrumbs, seo } from "@/lib/seo";

const VARIANT: Record<string, Variant> = {
  "web-app-development": "web",
  "mobile-app-development": "mobile",
  "cloud-and-devops": "cloud",
  "iot-and-hardware-development": "hardware",
  "product-design": "knot",
  "code-audit": "stack",
};

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const s = getService(params.slug);
    if (!s) throw notFound();
    return s;
  },
  head: ({ loaderData: s }) => {
    if (!s) return seo({ title: "Service not found | Radixyn", description: SITE.description, path: "/services", noindex: true });
    const path = `/services/${s.slug}`;
    return seo({
      title: s.metaTitle,
      description: s.metaDescription,
      path,
      jsonLd: [
        breadcrumbs([{ name: "Custom builds", path: "/services" }, { name: s.name, path }]),
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.h1,
          description: s.metaDescription,
          serviceType: s.name,
          provider: { "@id": `${SITE.url}/#org` },
          areaServed: "Worldwide",
          url: abs(path),
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
      ],
    });
  },
  component: ServicePage,
});

function ServicePage() {
  const s = Route.useLoaderData();
  const related = s.related.map((slug) => services.find((x) => x.slug === slug)).filter((x): x is NonNullable<typeof x> => !!x);
  return (
    <>
      <PageHero eyebrow="Custom builds" title={s.h1} description={s.intro} variant={VARIANT[s.slug] ?? "knot"} />

      <nav aria-label="Breadcrumb" className="border-b border-border">
        <ol className="font-mono-label mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-4 text-muted-foreground sm:px-6 lg:px-8">
          <li><Link to="/" className="hover:text-primary">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link to="/services" className="hover:text-primary">Custom builds</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">{s.name}</li>
        </ol>
      </nav>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="What we build" title={`${s.name}: what is covered`} />
          <div className="mt-12 grid border-t border-foreground/80 md:grid-cols-2">
            {s.covers.map((c, i) => (
              <Reveal key={c.t} delay={i * 0.05}>
                <div className="h-full border-b border-border p-6 md:border-r md:even:border-r-0">
                  <span className="font-mono-label text-primary">0{i + 1}</span>
                  <h3 className="mt-4 text-xl font-semibold">{c.t}</h3>
                  <p className="mt-2 text-muted-foreground">{c.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-foreground/80 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <h2 className="text-2xl font-semibold sm:text-3xl">When this is a good fit</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{s.fit}</p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            <h2 className="text-2xl font-semibold sm:text-3xl">How we work on it</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{s.how}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {s.stack.map((t) => <span key={t} className="font-mono-label border border-border px-2 py-1">{t}</span>)}
            </div>
            {s.proof && (
              <p className="mt-6">
                <Link to={s.proof.to} className="inline-flex items-center gap-1 text-primary underline underline-offset-4">
                  {s.proof.text} <ArrowUpRight className="size-4" />
                </Link>
              </p>
            )}
          </Reveal>
        </div>
      </section>

      <section className="border-t border-foreground/80 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="FAQ" title={`${s.name}: common questions`} />
          <div className="mt-12 border-t border-border">
            {s.faqs.map((f) => (
              <details key={f.q} className="group border-b border-border py-5">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold sm:text-lg">
                  {f.q}<span className="font-mono-label text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-foreground/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-mono-label text-muted-foreground">( Related services )</h2>
          <div className="mt-6 grid gap-0 border-t border-border sm:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} to="/services/$slug" params={{ slug: r.slug }} className="group row-link flex items-center justify-between gap-4 border-b border-border px-1 py-5 sm:px-4">
                <span className="font-semibold">{r.name}</span>
                <ArrowUpRight className="size-5 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-foreground/80 bg-primary py-16 text-primary-foreground sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="max-w-2xl text-3xl font-semibold sm:text-5xl">Need {s.name.toLowerCase()}?</h2>
          <p className="mt-4 max-w-md opacity-85">Describe it in a few lines. We reply within one business day.</p>
          <Button asChild size="lg" className="mt-8 bg-foreground text-background hover:bg-foreground/85">
            <Link to="/contact" search={{ type: s.contactType }}>Request a quote <ArrowRight className="size-4" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
}
