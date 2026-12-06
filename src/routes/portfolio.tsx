import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/site/SectionHeader";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Nexora Software House" },
      { name: "description", content: "Selected work from Nexora — web platforms, mobile apps, IoT and cloud infrastructure." },
      { property: "og:title", content: "Portfolio — Nexora" },
      { property: "og:description", content: "A selection of recent projects we've shipped." },
      { property: "og:url", content: "/portfolio" },
      { property: "og:image", content: p1 },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: PortfolioPage,
});

const projects = [
  { img: p1, title: "Commerce OS", category: "Web Platform", desc: "B2B commerce platform serving 1.2M SKUs across 14 markets with multi-tenant pricing.", tech: ["Next.js", "TypeScript", "Postgres", "Stripe", "AWS"] },
  { img: p2, title: "FinPay Mobile", category: "Mobile App", desc: "Cross-border payments app with biometric auth, real-time FX and KYC onboarding.", tech: ["React Native", "Node.js", "Plaid", "AWS"] },
  { img: p3, title: "GridSense IoT", category: "Hardware + Cloud", desc: "Energy monitoring fleet across 3,000+ industrial sites streaming telemetry in real time.", tech: ["ESP32", "MQTT", "TimescaleDB", "Grafana"] },
  { img: p4, title: "AtlasCloud", category: "DevOps", desc: "Multi-region Kubernetes platform that cut deployment time from hours to minutes.", tech: ["Kubernetes", "Terraform", "ArgoCD", "GCP"] },
  { img: p1, title: "Lumen Analytics", category: "Web Platform", desc: "Real-time analytics workspace for product teams, processing 4B events monthly.", tech: ["Next.js", "ClickHouse", "Kafka"] },
  { img: p2, title: "Vela Health", category: "Mobile App", desc: "Telehealth platform connecting patients with specialists in under 30 seconds.", tech: ["Flutter", "WebRTC", "Firebase"] },
];

function PortfolioPage() {
  return (
    <>
      <section className="border-b border-border bg-muted/20 py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Portfolio"
            title="Work we're proud of"
            description="A cross-section of products built with partners across fintech, energy, health and commerce."
          />
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((p, i) => (
              <Card
                key={p.title + i}
                className="group animate-fade-up overflow-hidden border-border p-0 transition-all hover:-translate-y-1 hover:shadow-xl"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    width={1280}
                    height={800}
                    className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <div className="text-xs font-semibold uppercase tracking-wider text-primary">{p.category}</div>
                  <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{p.desc}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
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
        </div>
      </section>
    </>
  );
}
