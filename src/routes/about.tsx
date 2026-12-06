import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Target, Heart, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Nexora Software House" },
      { name: "description", content: "Meet the team and mission behind Nexora — engineers, designers and operators building software with intent." },
      { property: "og:title", content: "About Nexora" },
      { property: "og:description", content: "Our team, mission and values." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const team = [
  { name: "Elena Voss", role: "Co-founder & CEO", initials: "EV" },
  { name: "Daniel Park", role: "Co-founder & CTO", initials: "DP" },
  { name: "Priya Menon", role: "Head of Design", initials: "PM" },
  { name: "Jonas Eklund", role: "Head of Engineering", initials: "JE" },
  { name: "Maya Okafor", role: "VP, Cloud Platform", initials: "MO" },
  { name: "Tomás Rivera", role: "Lead Mobile Engineer", initials: "TR" },
  { name: "Hana Suzuki", role: "Lead Designer", initials: "HS" },
  { name: "Lukas Brandt", role: "Hardware Lead", initials: "LB" },
];

const values = [
  { Icon: Target, t: "Outcomes over output", d: "We measure success by your metrics, not lines of code." },
  { Icon: Heart, t: "Craft is care", d: "Quality is a kindness to the next engineer and every user." },
  { Icon: Sparkles, t: "Optimistic engineering", d: "Hard problems get solved by teams that believe they can." },
];

function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-muted/20 py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="About"
            title="A software house with conviction"
            description="We started Nexora in 2018 to bridge the gap between thoughtful design, deep engineering and the realities of shipping a real business."
          />
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="animate-fade-up">
              <span className="inline-block rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                Our mission
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Build software the world can rely on.
              </h2>
              <p className="mt-6 text-muted-foreground">
                We partner with founders, product teams and operators to design and build software that
                holds up — under scale, under scrutiny, and over years of evolution. Our work spans web,
                mobile, cloud and hardware, but our promise is constant: senior engineering and calm execution.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-1">
              {values.map(({ Icon, t, d }, i) => (
                <Card
                  key={t}
                  className="animate-fade-up border-border p-6"
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="gradient-bg flex size-10 shrink-0 items-center justify-center rounded-lg text-primary-foreground">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{t}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/20 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="The team" title="People behind the products" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Card
                key={m.name}
                className="group animate-fade-up border-border p-6 text-center transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="gradient-bg mx-auto flex size-20 items-center justify-center rounded-full text-xl font-bold text-primary-foreground transition-transform group-hover:scale-105">
                  {m.initials}
                </div>
                <h3 className="mt-4 font-semibold">{m.name}</h3>
                <p className="text-sm text-muted-foreground">{m.role}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
