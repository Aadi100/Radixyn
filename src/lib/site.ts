export const SITE = {
  name: "Radixyn",
  // Public origin, no trailing slash. Override with VITE_SITE_URL in Vercel once you have a custom domain.
  url: ((import.meta.env.VITE_SITE_URL as string | undefined) ?? "https://radixyn.vercel.app").replace(/\/$/, ""),
  tagline: "Software products and custom builds",
  description:
    "Radixyn builds software products, free and paid, and takes on custom projects: web apps, mobile apps, cloud infrastructure and IoT hardware.",
  email: "hello@radixyn.com",
  github: "https://github.com/Aadi100",
  locale: "en_US",
  themeColor: "#14120f",
  // Set to false once real products, clients, numbers and quotes are in place.
  // While true, a small "placeholder content" badge shows on every page.
  placeholder: true,
};
