import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";
import { breadcrumbs, seo } from "@/lib/seo";

export const Route = createFileRoute("/pricing")({
  head: () =>
    seo({
      title: "Pricing for custom software builds | Radixyn",
      description: "How Radixyn prices custom software: fixed-scope projects, monthly retainers, or a one-off code and architecture audit. Every option starts with a written scope.",
      path: "/pricing",
      jsonLd: [
        breadcrumbs([{ name: "Pricing", path: "/pricing" }]),
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
      ],
    }),
  component: PricingPage,
});

// DUMMY NUMBERS. Replace with your real rates.
const models = [
  { n: "Fixed scope", from: "From $4,000", d: "One defined project, one price. Best when you know what you want built.", pts: ["Written scope before work starts", "Weekly working builds", "You own the code"], type: "web" },
  { n: "Monthly retainer", from: "From $2,500 / month", d: "A set number of build days each month. Best for products that keep changing.", pts: ["Priority turnaround", "Cancel with 30 days notice", "Roadmap reviewed monthly"], type: "web" },
  { n: "Audit", from: "From $900", d: "A review of your code or architecture with a written list of fixes.", pts: ["Delivered in 5 working days", "Security and performance", "Fix list ranked by impact"], type: "cloud" },
];

const faqs = [
  { q: "How do you estimate a project?", a: "We read your brief, ask questions, and split it into pieces we can size. You get the pieces, the price of each, and the total before you agree to anything." },
  { q: "Who owns the code?", a: "You do, once the invoice is paid. We keep nothing exclusive." },
  { q: "What if the scope changes?", a: "Small changes are absorbed. Larger ones get a written change note with a price, and nothing starts until you approve it." },
  { q: "Do you offer support after launch?", a: "Yes. Thirty days of fixes are included. After that you can move to a retainer or pay per fix." },
  { q: "How do you take payment?", a: "Half to start, half on delivery for fixed projects. Retainers are billed monthly." },
];

function PricingPage() {
  return (
    <>
      <PageHero eyebrow="Pricing" title="How we price custom builds" description="Three ways to work with us. All start with a written scope." variant="gyro" />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid border-t border-foreground/80 lg:grid-cols-3">
            {models.map((m, i) => (
              <Reveal key={m.n} delay={i * 0.08}>
                <div className="flex h-full flex-col border-b border-border px-1 py-8 sm:p-8 lg:border-b-0 lg:border-r lg:last:border-r-0">
                  <span className="font-mono-label text-primary">0{i + 1}</span>
                  <h3 className="mt-4 text-2xl font-semibold">{m.n}</h3>
                  <p className="mt-3 text-3xl font-semibold">{m.from}</p>
                  <p className="mt-4 text-muted-foreground">{m.d}</p>
                  <ul className="mt-6 flex-1 space-y-2 text-sm">{m.pts.map((p) => <li key={p}>+ {p}</li>)}</ul>
                  <Button asChild variant="outline" className="mt-8"><Link to="/contact" search={{ type: m.type }}>Ask for a quote <ArrowRight className="size-4" /></Link></Button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-foreground/80 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="FAQ" title="Questions we get asked" />
          <div className="mt-12 border-t border-border">
            {faqs.map((f) => (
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
    </>
  );
}
