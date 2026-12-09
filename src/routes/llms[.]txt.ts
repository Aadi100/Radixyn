import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { SITE } from "@/lib/site";
import { abs } from "@/lib/seo";
import { products } from "@/lib/products";
import { services } from "@/lib/services";
import { work } from "@/lib/work";

// A plain-text summary of the site for AI assistants and search tools (see llmstxt.org).
export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () => {
        const lines = [
          `# ${SITE.name}`,
          "",
          `> ${SITE.description}`,
          "",
          "## Products",
          ...products.map((p) => `- [${p.title}](${p.liveUrl ?? abs(`/products/${p.slug}`)}): ${p.desc}`),
          "",
          "## Custom software services",
          ...services.map((s) => `- [${s.h1}](${abs(`/services/${s.slug}`)}): ${s.summary}`),
          ...(work.length ? ["", "## Client work", ...work.map((w) => `- [${w.title} for ${w.client}](${abs("/work")}): ${w.built}`)] : []),
          "",
          "## Company",
          `- [About](${abs("/about")})`,
          `- [Pricing](${abs("/pricing")})`,
          `- [Contact](${abs("/contact")}): ${SITE.email}`,
          `- [Privacy policy](${abs("/privacy")})`,
          "",
        ];
        return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" } });
      },
    },
  },
});
