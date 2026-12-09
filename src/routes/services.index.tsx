import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeader } from "@/components/site/SectionHeader";
import { services } from "@/lib/services";
import { SITE } from "@/lib/site";
import { abs, breadcrumbs, seo } from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  head: () =>
    seo({
      title: "Custom Software Development Services | Radixyn",
      description:
        "Custom software development by Radixyn: web apps, iOS and Android apps, cloud and DevOps, IoT firmware, product design and code audits. Scoped and priced in writing.",
      path: "/services",
      jsonLd: [
        breadcrumbs([{ name: "Custom builds", path: "/services" }]),
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.h1, url: abs(`/services/${s.slug}`) })),
        },
        ...services.map((s) => ({
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.h1,
          description: s.summary,
          serviceType: s.name,
          provider: { "@id": `${SITE.url}/#org` },
          url: abs(`/services/${s.slug}`),
        })),
      ],
    }),
  component: ServicesPage,
});

const steps = [
  { t: "Brief", d: "You describe the problem and who it is for. We reply with questions, not a pitch." },
  { t: "Scope", d: "A written scope with what gets built, in what order, for what price." },
  { t: "Build", d: "Working versions every week or two, so you see progress as it happens." },
  { t: "Hand over", d: "You get the code and the deployment. We stay on for fixes if you want us to." },
];

function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Custom builds" title="Custom software built to your spec" description="Web apps, mobile apps, cloud and IoT. Tell us what you need. We scope it, build it and hand it over." variant="knot" />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-t border-border">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.04}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="group row-link grid gap-3 border-b border-border px-1 py-7 sm:px-4 md:grid-cols-12 md:items-center">
                  <span className="font-mono-label muted-in-row text-muted-foreground md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="text-2xl font-semibold md:col-span-4">{s.h1}</h2>
                  <p className="muted-in-row text-muted-foreground md:col-span-4">{s.summary}</p>
                  <div className="flex items-center justify-between gap-4 md:col-span-3">
                    <span className="font-mono-label muted-in-row text-muted-foreground">{s.stack.slice(0, 3).join(" / ")}</span>
                    <ArrowUpRight className="size-6 shrink-0" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-foreground/80 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Process" title="How a custom project runs" description="The same four steps whether it is a small tool or a full product." />
          <div className="mt-12 grid border-t border-foreground/80 md:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.08}>
                <div className="h-full border-b border-border p-6 md:border-b-0 md:border-r md:last:border-r-0">
                  <div className="text-5xl font-semibold text-primary">{i + 1}</div>
                  <h3 className="mt-5 text-lg font-semibold">{s.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-muted-foreground">
            Not sure what a project would cost? <Link to="/pricing" className="text-primary underline underline-offset-4">See how we price</Link>.
          </p>
        </div>
      </section>

      <section className="border-t border-foreground/80 bg-primary py-20 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="max-w-2xl text-3xl font-semibold sm:text-5xl">Have a project in mind?</h2>
          <p className="mt-4 max-w-md opacity-85">Describe it in a few lines. We reply within one business day.</p>
          <Button asChild size="lg" className="mt-8 bg-foreground text-background hover:bg-foreground/85">
            <Link to="/contact">Contact us <ArrowRight className="size-4" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
}
