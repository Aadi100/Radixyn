import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { ProductRow } from "@/components/site/Rows";
import { products } from "@/lib/products";
import { abs, breadcrumbs, seo } from "@/lib/seo";

export const Route = createFileRoute("/products/")({
  head: () =>
    seo({
      title: "Software products by Radixyn | Free and paid apps",
      description: `Software built and run by Radixyn: ${products.map((p) => p.title).join(", ")}. Open a product, try the live demo and use it for free.`,
      path: "/products",
      jsonLd: [
        breadcrumbs([{ name: "Products", path: "/products" }]),
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: abs(`/products/${p.slug}`) })),
        },
      ],
    }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <>
      <PageHero eyebrow="Products" title="Things we've built and shipped" description="Software we build and run ourselves. Open it and use it." variant="stack" />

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
