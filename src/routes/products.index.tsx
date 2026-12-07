import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { ProductRow } from "@/components/site/Rows";
import { products } from "@/lib/products";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products | Radixyn" },
      { name: "description", content: "Software built by Radixyn. Some products are free, some are paid." },
      { property: "og:title", content: "Products | Radixyn" },
      { property: "og:description", content: "Software built by Radixyn. Some free, some paid." },
      { property: "og:url", content: "/products" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <>
      <PageHero eyebrow="Products" title="Things we've built and shipped" description="Use them as they are. Some are free, some are paid." variant="stack" />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-t border-border">
            {products.map((p, i) => <ProductRow key={p.title} p={p} i={i} />)}
          </div>
          <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-foreground/80 p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-semibold">Need something that doesn't exist yet?</h2>
              <p className="mt-2 text-muted-foreground">We also build custom software to your spec.</p>
            </div>
            <Button asChild><Link to="/contact">Tell us what you need <ArrowRight className="size-4" /></Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}
