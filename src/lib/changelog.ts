import { products } from "./products";

export const changelog = products
  .flatMap((p) => p.releases.map((r) => ({ ...r, product: p.title, slug: p.slug })))
  .sort((a, b) => b.date.localeCompare(a.date));
