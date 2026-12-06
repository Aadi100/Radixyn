import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SectionHeader } from "@/components/site/SectionHeader";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Nexora Software House" },
      { name: "description", content: "Tell us about your project. Nexora responds within one business day." },
      { property: "og:title", content: "Contact Nexora" },
      { property: "og:description", content: "Get in touch — we respond within 24 hours." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  company: z.string().trim().max(120).optional(),
  message: z.string().trim().min(10, "At least 10 characters").max(2000),
});

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form) as Record<string, string>;
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Thanks! We'll be in touch within 24 hours.");
      (e.target as HTMLFormElement).reset();
    }, 700);
  };

  return (
    <>
      <section className="border-b border-border bg-muted/20 py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Contact"
            title="Let's build something together"
            description="Share a few details about your project and we'll respond within one business day."
          />
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <h3 className="text-xl font-semibold">Get in touch</h3>
              <p className="mt-3 text-sm text-muted-foreground">
                Prefer email? Reach the team directly or drop by our San Francisco office.
              </p>
              <div className="mt-8 space-y-5">
                {[
                  { Icon: Mail, label: "Email", value: "hello@nexora.dev", href: "mailto:hello@nexora.dev" },
                  { Icon: Phone, label: "Phone", value: "+1 (415) 555-0123", href: "tel:+14155550123" },
                  { Icon: MapPin, label: "Office", value: "548 Market St, San Francisco, CA" },
                ].map(({ Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="gradient-bg flex size-10 shrink-0 items-center justify-center rounded-lg text-primary-foreground">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
                      {href ? (
                        <a href={href} className="text-sm font-medium hover:text-primary">{value}</a>
                      ) : (
                        <div className="text-sm font-medium">{value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 overflow-hidden rounded-xl border border-border">
                <iframe
                  title="Nexora office location"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-122.4044%2C37.7884%2C-122.3954%2C37.7924&layer=mapnik&marker=37.7904%2C-122.3999"
                  className="h-64 w-full"
                  loading="lazy"
                />
              </div>
            </div>

            <Card className="border-border p-6 sm:p-8 lg:col-span-3">
              <form className="space-y-5" onSubmit={onSubmit}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" required maxLength={100} placeholder="Jane Smith" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" required maxLength={255} placeholder="jane@company.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company <span className="text-muted-foreground">(optional)</span></Label>
                  <Input id="company" name="company" maxLength={120} placeholder="Acme Inc." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">How can we help?</Label>
                  <Textarea id="message" name="message" required minLength={10} maxLength={2000} rows={6} placeholder="Tell us about your project, goals and timeline…" />
                </div>
                <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
                  {submitting ? "Sending…" : (<>Send message <Send className="size-4" /></>)}
                </Button>
                <p className="text-xs text-muted-foreground">
                  By submitting, you agree to be contacted about your inquiry.
                </p>
              </form>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
