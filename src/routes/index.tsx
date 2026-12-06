import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Star,
  Code,
  Smartphone,
  Cloud,
  Cpu,
  Zap,
  ShieldCheck,
  Rocket,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/site/SectionHeader";
import heroImg from "@/assets/hero.jpg";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nexora — Software House Engineering Modern Products" },
      { name: "description", content: "We build sleek web, mobile, cloud and hardware-integrated software for ambitious teams. Discover Nexora." },
      { property: "og:title", content: "Nexora — Engineering Modern Products" },
      { property: "og:description", content: "Web, mobile, cloud and hardware-integrated software for ambitious teams." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const services = [
  { Icon: Code, title: "Web Development", desc: "Production-grade web apps built with React, Next.js and TypeScript." },
  { Icon: Smartphone, title: "Mobile Apps", desc: "Native and cross-platform apps for iOS and Android users love." },
  { Icon: Cloud, title: "DevOps & Cloud", desc: "Automated pipelines, observability and scalable cloud infrastructure." },
  { Icon: Cpu, title: "Hardware Integration", desc: "Firmware, IoT and embedded software bridging silicon to software." },
];

const testimonials = [
  { name: "Sarah Chen", role: "CTO, FinPay", quote: "Nexora rebuilt our platform in three months and doubled throughput. Best engineering partner we've worked with.", rating: 5 },
  { name: "Marcus Webb", role: "Founder, GridSense", quote: "From firmware to dashboard, they shipped an end-to-end IoT product faster than any team we evaluated.", rating: 5 },
  { name: "Aisha Rahman", role: "VP Engineering, Lumen", quote: "Sharp engineers, calm execution. Our DevOps maturity jumped two levels in a quarter.", rating: 5 },
];

const projects = [
  { img: p1, title: "Commerce OS", desc: "B2B commerce platform serving 1.2M SKUs across 14 markets.", tech: ["Next.js", "Postgres", "Stripe"] },
  { img: p2, title: "FinPay Mobile", desc: "Cross-border payments app with biometric auth and real-time FX.", tech: ["React Native", "Node", "AWS"] },
  { img: p3, title: "GridSense IoT", desc: "Energy monitoring across 3,000+ industrial sites in real time.", tech: ["ESP32", "MQTT", "TimescaleDB"] },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImg}
          alt=""
          width={1920}
          height={1280}
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60 dark:opacity-80"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/60 via-background/70 to-background" />

        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex animate-fade-in items-center gap-2 rounded-full border border-primary/30 bg-background/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur">
              <Zap className="size-3.5" /> Software, engineered with intent
            </span>
            <h1 className="mt-6 animate-fade-up text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              We build products that <span className="gradient-text">move the world</span> forward.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl animate-fade-up text-lg text-muted-foreground sm:text-xl" style={{ animationDelay: "0.1s" }}>
              From web platforms and mobile apps to cloud infrastructure and hardware integration —
              Nexora is the engineering partner ambitious teams trust.
            </p>
            <div className="mt-10 flex animate-fade-up flex-wrap justify-center gap-3" style={{ animationDelay: "0.2s" }}>
              <Button asChild size="lg" className="glow-shadow">
                <Link to="/contact">Start a project <ArrowRight className="size-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/portfolio">See our work</Link>
              </Button>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-6 text-center">
              {[
                { k: "120+", v: "Projects shipped" },
                { k: "40+", v: "Engineers" },
                { k: "12", v: "Countries served" },
              ].map((s) => (
                <div key={s.v} className="animate-fade-up">
                  <div className="font-display text-2xl font-bold sm:text-3xl">{s.k}</div>
                  <div className="text-xs text-muted-foreground sm:text-sm">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="border-t border-border bg-muted/20 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What we do"
            title="Full-stack capability under one roof"
            description="Strategy, design, engineering and operations — composed for the outcome you need."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ Icon, title, desc }, i) => (
              <Card
                key={title}
                className="group animate-fade-up border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="gradient-bg mb-5 flex size-11 items-center justify-center rounded-lg text-primary-foreground transition-transform group-hover:scale-110">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </Card>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="outline">
              <Link to="/services">Explore all services <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Selected work"
            title="Products shipped, problems solved"
            description="A glimpse of recent engagements across industries."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {projects.map((p, i) => (
              <Card
                key={p.title}
                className="group animate-fade-up overflow-hidden border-border p-0 transition-all hover:-translate-y-1 hover:shadow-xl"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    width={1280}
                    height={800}
                    className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="outline">
              <Link to="/portfolio">View full portfolio <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-t border-border bg-muted/20 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Client voices"
            title="Trusted by teams that ship"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Card
                key={t.name}
                className="animate-fade-up border-border p-6"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="flex gap-1 text-primary">
                  {Array.from({ length: t.rating }).map((_, k) => (
                    <Star key={k} className="size-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-foreground">"{t.quote}"</p>
                <div className="mt-6">
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeader
                eyebrow="Why Nexora"
                title="Senior engineers. Predictable delivery."
                description="We pair strategy with deep technical craft so your product ships on time and scales when it lands."
                align="left"
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                { Icon: Rocket, t: "Fast iteration", d: "Two-week shipping cycles by default." },
                { Icon: ShieldCheck, t: "Security-first", d: "Threat-modeled from day one." },
                { Icon: Cpu, t: "Deep stack", d: "From silicon to UI, we cover it." },
                { Icon: Zap, t: "Outcome-driven", d: "Tied to your business metrics." },
              ].map(({ Icon, t, d }) => (
                <Card key={t} className="border-border p-5">
                  <Icon className="size-5 text-primary" />
                  <h4 className="mt-3 font-semibold">{t}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="gradient-bg relative overflow-hidden rounded-3xl px-8 py-16 text-center text-primary-foreground glow-shadow sm:px-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to build something exceptional?</h2>
            <p className="mx-auto mt-4 max-w-xl text-base opacity-90">
              Tell us about your product. We'll come back within 24 hours with a plan.
            </p>
            <div className="mt-8 flex justify-center">
              <Button asChild size="lg" variant="secondary">
                <Link to="/contact">Get in touch <ArrowRight className="size-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
