import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { SITE } from "@/lib/site";
import { abs, breadcrumbs, seo } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () =>
    seo({
      title: "Custom software development | Web, mobile, cloud and IoT | Radixyn",
      description: "Radixyn builds custom software to your spec: web apps, iOS and Android apps, cloud and DevOps, IoT firmware, product design and code audits.",
      path: "/services",
      jsonLd: [
        breadcrumbs([{ name: "Custom builds", path: "/services" }]),
        ...services.map((s) => ({
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.desc,
          serviceType: s.title,
          provider: { "@id": `${SITE.url}/#org` },
          areaServed: "Worldwide",
          url: abs("/services"),
        })),
      ],
    }),
  component: ServicesPage,
});

const services = [
  { title: "Web apps", desc: "Dashboards, SaaS products and internal tools.", points: ["React, Next.js, TypeScript", "Design systems", "APIs and databases"] },
  { title: "Mobile apps", desc: "iOS and Android apps, native or cross-platform.", points: ["Swift / Kotlin", "React Native", "App Store release"] },
  { title: "Cloud and DevOps", desc: "Deployment pipelines, monitoring and infrastructure.", points: ["AWS, GCP, Azure", "Kubernetes and Terraform", "CI/CD and alerts"] },
  { title: "Hardware and IoT", desc: "Firmware and software for connected devices.", points: ["ESP32 / STM32", "BLE and MQTT", "Device dashboards"] },
  { title: "Product design", desc: "Interfaces designed alongside the code.", points: ["UX flows", "Component libraries", "Prototypes"] },
  { title: "Audits", desc: "A review of your existing code or architecture, with a written list of fixes.", points: ["Code review", "Security check", "Performance"] },
];

function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Custom builds" title="Software built to your spec" description="Tell us what you need. We scope it, build it and hand it over." variant="knot" />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-t border-border">
            {services.map(({ title, desc, points }, i) => (
              <Reveal key={title} delay={i * 0.04}>
                <div className="grid gap-4 border-b border-border py-8 md:grid-cols-12">
                  <span className="font-mono-label text-primary md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-2xl font-semibold md:col-span-4">{title}</h3>
                  <p className="text-muted-foreground md:col-span-4">{desc}</p>
                  <ul className="font-mono-label space-y-1 text-muted-foreground md:col-span-3">
                    {points.map((p) => <li key={p}>+ {p}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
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
