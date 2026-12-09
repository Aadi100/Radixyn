import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { Variant } from "./Scene3DCanvas";

export type { Variant };

// three.js is ~135 KB gzipped. Loading it up front blocked the page, so it now loads as a
// separate chunk only after the page has finished loading and the browser is idle, and only
// when the scene is on (or near) the screen. The page's text and layout never wait for it.
const Canvas = lazy(() => import("./Scene3DCanvas").then((m) => ({ default: m.Scene3DCanvas })));

export function Scene3D({ variant = "core", className }: { variant?: Variant; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cancelled = false;
    let io: IntersectionObserver | undefined;
    let idleId = 0;

    const whenIdle = () => {
      const ric = window.requestIdleCallback as ((cb: () => void, o?: { timeout: number }) => number) | undefined;
      idleId = ric ? ric(arm, { timeout: 3000 }) : window.setTimeout(arm, 1200);
    };
    const arm = () => {
      if (cancelled) return;
      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) {
            setReady(true);
            io?.disconnect();
          }
        },
        { rootMargin: "300px" },
      );
      io.observe(el);
    };

    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });

    return () => {
      cancelled = true;
      io?.disconnect();
      window.removeEventListener("load", whenIdle);
      const cic = window.cancelIdleCallback as ((id: number) => void) | undefined;
      if (cic) cic(idleId);
      else clearTimeout(idleId);
    };
  }, []);

  return (
    <div ref={host} className={className} aria-hidden="true">
      {ready && (
        <Suspense fallback={null}>
          <Canvas variant={variant} className="scene-in h-full w-full" />
        </Suspense>
      )}
    </div>
  );
}
