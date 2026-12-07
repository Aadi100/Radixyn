export const SITE = {
  name: "Radixyn",
  // Public origin, no trailing slash. Must match Vercel's primary domain (radixyn.com currently redirects to www).
  // Override with VITE_SITE_URL if the domain ever changes.
  url: ((import.meta.env.VITE_SITE_URL as string | undefined) ?? "https://www.radixyn.com").replace(/\/$/, ""),
  tagline: "Software products and custom builds",
  description:
    "Radixyn builds its own software products, including a free AI checker and humanizer, and takes on custom projects: web apps, mobile apps, cloud infrastructure and IoT hardware.",
  email: "hello@radixyn.com",
  github: "https://github.com/Aadi100",
  locale: "en_US",
  themeColor: "#14120f",
  // Set to false once real products, clients, numbers and quotes are in place.
  // While true, a small "placeholder content" badge shows on every page.
  placeholder: false,
  // Google AdSense publisher ID: the 16 digits after "pub-" (AdSense > Account > Account information).
  // Drives both /ads.txt and the ad script in every page's <head>. Leave empty to turn ads off.
  adsensePublisherId: "9047887218399772",
};

export const ADSENSE_CLIENT = SITE.adsensePublisherId ? `ca-pub-${SITE.adsensePublisherId}` : "";
