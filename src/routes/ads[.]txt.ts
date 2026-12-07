import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { SITE } from "@/lib/site";

// Authorized Digital Sellers file for Google AdSense. Set SITE.adsensePublisherId to enable it.
export const Route = createFileRoute("/ads.txt")({
  server: {
    handlers: {
      GET: async () => {
        if (!SITE.adsensePublisherId) return new Response("Not found", { status: 404 });
        return new Response(`google.com, pub-${SITE.adsensePublisherId}, DIRECT, f08c47fec0942fa0\n`, {
          headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
