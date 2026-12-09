import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { products } from "@/lib/products";
import { changelog } from "@/lib/changelog";
import { work } from "@/lib/work";
import { services } from "@/lib/services";
import { abs } from "@/lib/seo";

interface SitemapEntry { path: string; changefreq: string; priority: string; lastmod?: string; image?: string }

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const latest = changelog[0]?.date;
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0", lastmod: latest },
          { path: "/products", changefreq: "weekly", priority: "0.9", lastmod: latest },
          ...products.map((p) => ({ path: `/products/${p.slug}`, changefreq: "monthly", priority: "0.8", lastmod: p.releases[0]?.date, image: p.img })),
          { path: "/services", changefreq: "monthly", priority: "0.9" },
          ...services.map((s) => ({ path: `/services/${s.slug}`, changefreq: "monthly", priority: "0.8" })),
          ...(work.length ? [{ path: "/work", changefreq: "monthly", priority: "0.8" }] : []),
          { path: "/pricing", changefreq: "monthly", priority: "0.7" },
          ...(changelog.length ? [{ path: "/changelog", changefreq: "weekly", priority: "0.6", lastmod: latest }] : []),
          { path: "/about", changefreq: "yearly", priority: "0.5" },
          { path: "/contact", changefreq: "yearly", priority: "0.6" },
          { path: "/privacy", changefreq: "yearly", priority: "0.3" },
        ];
        const urls = entries
          .map((e) =>
            [
              "  <url>",
              `    <loc>${abs(e.path)}</loc>`,
              e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : "",
              `    <changefreq>${e.changefreq}</changefreq>`,
              `    <priority>${e.priority}</priority>`,
              e.image ? `    <image:image><image:loc>${abs(e.image)}</image:loc></image:image>` : "",
              "  </url>",
            ].filter(Boolean).join("\n"),
          )
          .join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
