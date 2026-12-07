import { useEffect, useRef } from "react";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let x = 0, y = 0, rx = 0, ry = 0, raf = 0, big = false;
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      big = !!(e.target as Element)?.closest?.("a,button,summary,input,textarea,select,[role=button]");
      dot.current!.style.opacity = "1"; ring.current!.style.opacity = "1";
    };
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      dot.current!.style.transform = `translate3d(${x - 3}px, ${y - 3}px, 0)`;
      ring.current!.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0) scale(${big ? 1.7 : 1})`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    loop();
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div ref={dot} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[100] size-1.5 rounded-full bg-primary opacity-0" />
      <div ref={ring} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[100] size-9 rounded-full border border-primary opacity-0 transition-[scale] duration-200" />
    </>
  );
}
