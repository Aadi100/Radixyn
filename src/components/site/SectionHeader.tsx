import { Reveal } from "./Reveal";

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({ eyebrow, title, description }: Props) {
  return (
    <Reveal>
      <div className="grid gap-6 border-t border-foreground/80 pt-6 md:grid-cols-12">
        <span className="font-mono-label text-muted-foreground md:col-span-3">( {eyebrow} )</span>
        <div className="md:col-span-9">
          <h2 className="text-3xl font-semibold leading-[1.05] sm:text-5xl">{title}</h2>
          {description && <p className="mt-5 max-w-xl text-lg text-muted-foreground">{description}</p>}
        </div>
      </div>
    </Reveal>
  );
}
