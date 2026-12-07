import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Scene3D, type Variant } from "./Scene3D";
import { Magnetic } from "./Magnetic";
import { Button } from "@/components/ui/button";

const options: { key: "web" | "mobile" | "cloud" | "hardware"; label: string; blurb: string }[] = [
  { key: "web", label: "Web app", blurb: "Dashboards, SaaS products and internal tools in React and TypeScript." },
  { key: "mobile", label: "Mobile app", blurb: "iOS and Android, native or cross-platform." },
  { key: "cloud", label: "Cloud and DevOps", blurb: "Pipelines, monitoring and infrastructure that stays up." },
  { key: "hardware", label: "Hardware and IoT", blurb: "Firmware and software for connected devices." },
];

export function Configurator() {
  const [k, setK] = useState<Variant & ("web" | "mobile" | "cloud" | "hardware")>("web");
  const cur = options.find((o) => o.key === k)!;
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2">
      <div>
        <div className="border-t border-foreground/80">
          {options.map((o, i) => (
            <button
              key={o.key}
              onClick={() => setK(o.key)}
              className={"group flex w-full items-center justify-between border-b border-border px-2 py-5 text-left transition-colors " + (k === o.key ? "text-primary" : "text-muted-foreground hover:text-foreground")}
            >
              <span className="flex items-baseline gap-5">
                <span className="font-mono-label">0{i + 1}</span>
                <span className="text-2xl font-semibold sm:text-3xl">{o.label}</span>
              </span>
              <span className={"font-mono-label transition-opacity " + (k === o.key ? "opacity-100" : "opacity-0")}>Selected</span>
            </button>
          ))}
        </div>
        <p className="mt-6 min-h-12 max-w-md text-muted-foreground">{cur.blurb}</p>
        <div className="mt-6">
          <Magnetic>
            <Button asChild size="lg">
              <Link to="/contact" search={{ type: k }}>Start a {cur.label.toLowerCase()} project <ArrowRight className="size-4" /></Link>
            </Button>
          </Magnetic>
        </div>
      </div>
      <Scene3D variant={k} className="h-[320px] w-full sm:h-[440px]" />
    </div>
  );
}
