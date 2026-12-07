import { SITE } from "@/lib/site";

export function PlaceholderBadge() {
  if (!SITE.placeholder) return null;
  return (
    <div className="font-mono-label pointer-events-none fixed bottom-3 left-3 hidden sm:block z-[90] border border-primary bg-background/90 px-2 py-1 text-primary">
      Placeholder content
    </div>
  );
}
