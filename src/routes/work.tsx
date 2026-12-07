import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { WorkRow } from "@/components/site/Rows";
import { work } from "@/lib/work";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Client work | Radixyn" },
      { name: "description", content: "Software Radixyn has built for clients." },
      { property: "og:title", content: "Client work | Radixyn" },
      { property: "og:description", content: "Software Radixyn has built for clients." },
      { property: "og:url", content: "/work" },
    ],
    links: [{ rel: "canonical", href: "/work" }],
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
          <div className="mt-14">
            <Button asChild size="lg"><Link to="/contact">Start your project <ArrowRight className="size-4" /></Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}
