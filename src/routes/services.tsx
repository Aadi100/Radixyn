import { createFileRoute, Link } from "@tanstack/react-router";
import { Code, Smartphone, Cloud, Cpu, Palette, Search, ArrowRight, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/site/SectionHeader";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Nexora Software House" },
      { name: "description", content: "Web development, mobile apps, DevOps, cloud and hardware/software integration delivered by senior engineers." },
      { property: "og:title", content: "Services — Nexora" },
      { property: "og:description", content: "Web, mobile, DevOps, cloud and hardware integration." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const services = [
  { Icon: Code, title: "Web Development", desc: "Custom web platforms, dashboards and SaaS products engineered for scale.", points: ["React, Next.js, TypeScript", "Design systems", "Edge & SSR"] },
  { Icon: Smartphone, title: "Mobile Applications", desc: "Native iOS, Android and cross-platform apps with refined UX.", points: ["Swift / Kotlin", "React Native", "App Store launch"] },
  { Icon: Cloud, title: "DevOps & Cloud", desc: "Infrastructure, CI/CD, observability and cost-optimized deployments.", points: ["AWS · GCP · Azure", "Kubernetes & Terraform", "SLO & monitoring"] },
  { Icon: Cpu, title: "Hardware Integration", desc: "Firmware, IoT, and software-hardware bridges built for reliability.", points: ["ESP32 / STM32", "BLE & MQTT", "Edge AI"] },
  { Icon: Palette, title: "Product Design", desc: "Design systems and interfaces engineered alongside the code.", points: ["UX research", "Component libraries", "Prototyping"] },
  { Icon: Search, title: "Audits & Consulting", desc: "Architecture, security and performance reviews with clear next steps.", points: ["Code audits", "Security review", "Scaling plans"] },
];

function ServicesPage() {
  return (
    <>
      <section className="border-b border-border bg-muted/20 py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Services"
            title="Engineering capability, end to end"
            description="One partner across the full product lifecycle — strategy, design, build and operate."
          />
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map(({ Icon, title, desc, points }, i) => (
              <Card
                key={title}
                className="group animate-fade-up border-border p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <div className="gradient-bg mb-5 flex size-11 items-center justify-center rounded-lg text-primary-foreground transition-transform group-hover:scale-110">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
                <ul className="mt-5 space-y-2">
                  {points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/20 py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Have a brief in mind?</h2>
          <p className="mt-4 text-muted-foreground">
            Share what you're building. We respond within one business day.
          </p>
          <div className="mt-8">
            <Button asChild size="lg">
              <Link to="/contact">Start the conversation <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
