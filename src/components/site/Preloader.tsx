import { useEffect, useState } from "react";

export function Preloader() {
  const [show, setShow] = useState(true);
  const [n, setN] = useState(0);
  const [out, setOut] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("rx-seen")) { setShow(false); return; }
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1100);
      setN(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        sessionStorage.setItem("rx-seen", "1");
        setOut(true);
        setTimeout(() => setShow(false), 700);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  if (!show) return null;
  return (
    <div className={"fixed inset-0 z-[200] flex flex-col justify-between bg-background p-6 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] " + (out ? "-translate-y-full" : "")}>
      <span className="font-mono-label text-muted-foreground">Radixyn / loading</span>
      <div className="flex items-end justify-between">
        <span className="text-4xl font-semibold sm:text-8xl">Radixyn<span className="text-primary">.</span></span>
        <span className="font-mono text-3xl text-primary sm:text-7xl">{String(n).padStart(3, "0")}</span>
      </div>
    </div>
  );
}
