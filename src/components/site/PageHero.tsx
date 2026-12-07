import { Scene3D, type Variant } from "./Scene3D";
import { Reveal } from "./Reveal";

export function PageHero({ eyebrow, title, description, variant }: { eyebrow: string; title: string; description: string; variant: Variant }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-foreground/80">
      <div className="bg-grid absolute inset-0 -z-10" />
      <div className="mx-auto max-w-7xl px-4 pb-4 pt-10 sm:px-6 md:pt-12 lg:px-8 lg:pb-24 lg:pt-16">
        <Reveal>
          <span className="font-mono-label text-primary">( {eyebrow} )</span>
          <h1 className="mt-6 max-w-4xl text-[2.25rem] font-semibold leading-[1.04] sm:text-6xl md:mt-8 lg:max-w-[55%] lg:text-7xl">{title}</h1>
          <p className="mt-6 max-w-md text-base text-muted-foreground sm:text-lg md:mt-8">{description}</p>
        </Reveal>
        {/* In the page flow on phones so it never sits on the text; floats right from md up. */}
        <Scene3D variant={variant} className="relative -z-10 mx-auto mt-2 h-[260px] w-full max-w-[340px] sm:h-[340px] sm:max-w-[420px] lg:absolute lg:right-10 lg:top-1/2 lg:mt-0 lg:h-[520px] lg:w-[520px] lg:max-w-none lg:-translate-y-1/2" />
      </div>
    </section>
  );
}
