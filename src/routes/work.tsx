import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { WorkRow } from "@/components/site/Rows";
import { work } from "@/lib/work";
import { SITE } from "@/lib/site";
import { breadcrumbs, seo } from "@/lib/seo";

export const Route = createFileRoute("/work")({
  head: () =>
    seo({
      title: "Client work and case studies | Radixyn",
      description: work.length
        ? `Custom software Radixyn has built for clients, such as ${work[0].title.toLowerCase()} for ${work[0].client}: the problem, what we built and the result.`
        : "Custom software Radixyn has built for clients: the problem each one had, what we built, and the result.",
      path: "/work",
      noindex: work.length === 0,
      jsonLd: [
        breadcrumbs([{ name: "Client work", path: "/work" }]),
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: work.map((w, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: { "@type": "CreativeWork", name: `${w.title} for ${w.client}`, description: w.built, creator: { "@id": `${SITE.url}/#org` }, ...(w.href ? { url: w.href } : {}) },
          })),
        },
      ],
    }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Client work" title="Built for other people" description="Projects we delivered to a client's spec." variant="wave" />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-t border-border">
            {work.map((w, i) => <WorkRow key={w.title} w={w} i={i} />)}
          </div>
          {work.length === 0 && (
            <p className="max-w-xl py-10 text-lg text-muted-foreground">
              Case studies will go here once clients have signed off on sharing them. In the meantime, see what we've{" "}
              <Link to="/products" className="text-primary underline underline-offset-4">built for ourselves</Link>.
            </p>
          )}
          <div className="mt-14">
            <Button asChild size="lg"><Link to="/contact">Start your project <ArrowRight className="size-4" /></Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}
