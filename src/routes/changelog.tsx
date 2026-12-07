import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { changelog } from "@/lib/changelog";
import { breadcrumbs, seo } from "@/lib/seo";
import { products } from "@/lib/products";

export const Route = createFileRoute("/changelog")({
  head: () =>
    seo({
      title: "Changelog | Radixyn product releases",
      description: `Every release of every Radixyn product, newest first: new features, fixes and version notes for ${products.map((p) => p.title).join(", ")}.`,
      path: "/changelog",
      noindex: changelog.length === 0,
      jsonLd: [breadcrumbs([{ name: "Changelog", path: "/changelog" }])],
    }),
  component: ChangelogPage,
});

function ChangelogPage() {
  return (
    <>
      <PageHero eyebrow="Changelog" title="What shipped, and when" description="Every release of every product, newest first." variant="stack" />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-t border-border">
            {changelog.map((r, i) => (
              <Reveal key={r.slug + r.version} delay={i * 0.03}>
                <div className="grid gap-2 border-b border-border py-6 md:grid-cols-12">
                  <span className="font-mono-label text-muted-foreground md:col-span-2">{r.date}</span>
                  <Link to="/products/$slug" params={{ slug: r.slug }} className="font-semibold hover:text-primary md:col-span-3">{r.product} <span className="font-mono-label text-primary">v{r.version}</span></Link>
                  <ul className="space-y-1 md:col-span-7">{r.notes.map((n) => <li key={n}>+ {n}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </div>
          {changelog.length === 0 && (
            <p className="max-w-xl py-10 text-lg text-muted-foreground">
              No release notes yet. Release notes will appear here as each product ships updates. Browse the{" "}
              <Link to="/products" className="text-primary underline underline-offset-4">products</Link> in the meantime.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
