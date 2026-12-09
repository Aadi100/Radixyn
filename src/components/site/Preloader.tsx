import { useEffect, useState } from "react";

// Plays once per visit, and only when the visit starts on the home page. People who land on an
// inner page from a search result go straight to the content. The inline script in the root head
// adds `rx-skip` to <html> for those visits, so the overlay never flashes before React can hide it.
export function Preloader() {
  const [show, setShow] = useState(true);
  const [n, setN] = useState(0);
  const [out, setOut] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (sessionStorage.getItem("rx-seen") || window.location.pathname !== "/" || reduce) {
      sessionStorage.setItem("rx-seen", "1");
      setShow(false);
      return;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 700);
      setN(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        sessionStorage.setItem("rx-seen", "1");
        setOut(true);
        setTimeout(() => setShow(false), 600);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  if (!show) return null;
  return (
    <div className={"rx-preloader fixed inset-0 z-[200] flex flex-col justify-between bg-background p-6 transition-transform duration-[600ms] ease-[cubic-bezier(0.76,0,0.24,1)] " + (out ? "-translate-y-full" : "")}>
      <span className="font-mono-label text-muted-foreground">Radixyn / loading</span>
      <div className="flex items-end justify-between">
        <span className="text-4xl font-semibold sm:text-8xl">Radixyn<span className="text-primary">.</span></span>
        <span className="font-mono text-3xl text-primary sm:text-7xl">{String(n).padStart(3, "0")}</span>
      </div>
    </div>
  );
}
