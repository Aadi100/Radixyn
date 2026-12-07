import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { SITE } from "@/lib/site";
import { abs, breadcrumbs, seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    seo({
      title: "About Radixyn | Independent software studio",
      description: "Radixyn is a software company that ships its own free and paid products and builds custom web, mobile, cloud and IoT software for clients.",
      path: "/about",
      jsonLd: [
        breadcrumbs([{ name: "About", path: "/about" }]),
        { "@context": "https://schema.org", "@type": "AboutPage", url: abs("/about"), mainEntity: { "@id": `${SITE.url}/#org` } },
      ],
    }),
  component: AboutPage,
});

const points = [
  { t: "We ship our own products", d: "Building and maintaining our own software keeps our client work practical." },
  { t: "We build to your spec", d: "Custom projects start from your problem, not from a template." },
  { t: "Clear terms", d: "Written scope, stated price, and you own the code when it's done." },
];

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="A software company that builds" description="Radixyn makes software products and takes on custom projects." variant="helix" />

      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-semibold leading-[1.05] sm:text-4xl">Two ways to work with us</h2>
            <p className="mt-6 text-muted-foreground">
              Use one of our products, free or paid, and be running in minutes. Or hire us to build something of your own: a web app, a mobile app, cloud infrastructure or a connected device.
            </p>
            <Button asChild className="mt-8"><Link to="/contact">Talk to us</Link></Button>
          </div>
          <div className="lg:col-span-7">
            {points.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.06}>
                <div className="flex gap-6 border-t border-border py-7">
                  <span className="font-mono-label text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <div><h3 className="text-xl font-semibold">{p.t}</h3><p className="mt-2 text-muted-foreground">{p.d}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
