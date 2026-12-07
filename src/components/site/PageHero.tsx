import { Scene3D, type Variant } from "./Scene3D";
import { Reveal } from "./Reveal";

export function PageHero({ eyebrow, title, description, variant }: { eyebrow: string; title: string; description: string; variant: Variant }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-foreground/80">
      <div className="bg-grid absolute inset-0 -z-10" />
      <Scene3D variant={variant} className="absolute -right-10 top-1/2 -z-10 h-[420px] w-[420px] -translate-y-1/2 opacity-60 sm:h-[520px] sm:w-[520px] sm:opacity-100 lg:right-10" />
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
        <Reveal>
          <span className="font-mono-label text-primary">( {eyebrow} )</span>
          <h1 className="mt-8 max-w-4xl text-4xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">{title}</h1>
          <p className="mt-8 max-w-md text-lg text-muted-foreground">{description}</p>
        </Reveal>
      </div>
    </section>
  );
}
