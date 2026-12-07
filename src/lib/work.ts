import novis from "@/assets/novis-health.jpg";

export type Work = {
  img: string;
  client: string;
  title: string;
  category: string;
  problem: string;
  built: string;
  result: string;
  tech: string[];
  quote?: { text: string; who: string; role: string };
  href?: string;
};

// Real client projects only. If this list is empty, the Client work page, its menu
// and footer links, the home-page section and the client quotes are all hidden.
// Add a `quote` only with the client's real words and permission.
export const work: Work[] = [
  {
    img: novis,
    client: "Novis Health",
    title: "Online store for a health brand",
    category: "E-commerce",
    problem: "A new Karachi health brand needed to sell its wellness and derma lines online, nationwide, with cash on delivery.",
    built: "A storefront with a filterable catalogue, discounted product bundles, cart and cash-on-delivery checkout, order tracking, customer accounts, a blog and the regulatory pages the products require.",
    result: "Live at novis-health.com and taking orders across Pakistan.",
    tech: ["React", "Supabase", "Vercel"],
    href: "https://www.novis-health.com/",
  },
];
