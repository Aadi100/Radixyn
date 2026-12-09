import { SITE } from "./site";

export const abs = (path = "/") => (path.startsWith("http") ? path : `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`);

export const DEFAULT_OG_IMAGE = "/og.png";

type SeoInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article" | "product";
  noindex?: boolean;
  jsonLd?: Record<string, unknown>[];
};

/** Builds the meta, links and JSON-LD scripts for one page's `head`. */
export function seo({ title, description, path, image, imageAlt, type = "website", noindex, jsonLd = [] }: SeoInput) {
  const url = abs(path);
  const img = abs(image ?? DEFAULT_OG_IMAGE);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: type },
      { property: "og:image", content: img },
      { property: "og:image:alt", content: imageAlt ?? title },
      ...(image
        ? [{ property: "og:image:width", content: "1280" }, { property: "og:image:height", content: "800" }]
        : [{ property: "og:image:width", content: "1200" }, { property: "og:image:height", content: "630" }, { property: "og:image:type", content: "image/png" }]),
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: img },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: jsonLd.map((d) => ({ type: "application/ld+json", children: JSON.stringify(d).replace(/</g, "\\u003c") })),
  };
}

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE.url}/#org`,
  name: SITE.name,
  url: SITE.url,
  logo: abs("/icon-512.png"),
  email: SITE.email,
  description: SITE.description,
  sameAs: [SITE.github],
  knowsAbout: ["Custom software development", "Web application development", "Mobile app development", "Cloud infrastructure and DevOps", "IoT and firmware development", "Product design", "Software code audits"],
  areaServed: "Worldwide",
  contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: SITE.email, availableLanguage: ["English"] }],
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  name: SITE.name,
  url: SITE.url,
  publisher: { "@id": `${SITE.url}/#org` },
  inLanguage: "en",
};
