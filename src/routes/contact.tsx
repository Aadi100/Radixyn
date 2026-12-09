import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { inquirySchema, sendInquiry } from "@/lib/api/contact.functions";
import { z } from "zod";
import { Mail, Send } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PageHero } from "@/components/site/PageHero";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { SITE } from "@/lib/site";
import { abs, breadcrumbs, seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    seo({
      title: "Contact Radixyn | Request a custom software build",
      description: "Ask about a Radixyn product or request a custom web, mobile, cloud or IoT build. Tell us what you need and we reply within one business day.",
      path: "/contact",
      jsonLd: [
        breadcrumbs([{ name: "Contact", path: "/contact" }]),
        { "@context": "https://schema.org", "@type": "ContactPage", url: abs("/contact"), mainEntity: { "@id": `${SITE.url}/#org` } },
      ],
    }),
  validateSearch: z.object({ type: z.string().optional() }),
  component: ContactPage,
});

const types = [["web", "Web app"], ["mobile", "Mobile app"], ["cloud", "Cloud and DevOps"], ["hardware", "Hardware and IoT"], ["product", "A question about a product"], ["other", "Something else"]];
const budgets = ["Under $2k", "$2k to $5k", "$5k to $15k", "$15k to $50k", "$50k+", "Not sure yet"];
const timelines = ["As soon as possible", "Within 1 month", "1 to 3 months", "3+ months", "Flexible"];
const field = "w-full border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary";

function ContactPage() {
  const search = Route.useSearch();
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const data = Object.fromEntries(new FormData(formEl)) as Record<string, string>;
    const parsed = inquirySchema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setSubmitting(true);
    try {
      const res = await sendInquiry({ data: parsed.data });
      if (res.ok) {
        setDone(true);
        formEl.reset();
      } else {
        toast.error(res.reason === "not_configured" ? `Sending isn't set up yet. Please email ${SITE.email}.` : `Could not send. Please email ${SITE.email}.`);
      }
    } catch {
      toast.error(`Could not send. Please email ${SITE.email}.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Toasts are only used by this form, so the toast library loads with this page, not the whole site. */}
      <Toaster richColors position="top-right" />
      <PageHero eyebrow="Contact" title="Contact us" description="Ask about a product or describe what you want built. We reply within one business day." variant="gyro" />

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <h3 className="text-xl font-semibold">Email</h3>
              <p className="mt-3 text-sm text-muted-foreground">
                Prefer email? Write to us directly.
              </p>
              <div className="mt-8 space-y-5">
                {[
                  { Icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
                ].map(({ Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center border border-foreground/80">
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
            </div>

            <Card className="border-foreground/80 p-6 shadow-none sm:p-8 lg:col-span-3">
              {done ? (
                <div className="py-10">
                  <p className="font-mono-label text-primary">( Sent )</p>
                  <h3 className="mt-4 text-3xl font-semibold">Thanks. We'll reply within one business day.</h3>
                  <Button className="mt-6" variant="outline" onClick={() => setDone(false)}>Send another</Button>
                </div>
              ) : (
              <form className="space-y-5" onSubmit={onSubmit}>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" name="name" required maxLength={100} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" required maxLength={255} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company <span className="text-muted-foreground">(optional)</span></Label>
                  <Input id="company" name="company" maxLength={120} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">What do you need?</Label>
                  <select id="type" name="type" defaultValue={search.type ?? "web"} className={field}>
                    {types.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="budget">Budget</Label>
                    <select id="budget" name="budget" defaultValue="Not sure yet" className={field}>{budgets.map((b) => <option key={b}>{b}</option>)}</select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timeline">Timeline</Label>
                    <select id="timeline" name="timeline" defaultValue="Flexible" className={field}>{timelines.map((b) => <option key={b}>{b}</option>)}</select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Tell us more</Label>
                  <Textarea id="message" name="message" required minLength={10} maxLength={2000} rows={6} placeholder="What problem are you solving, and who is it for?" />
                </div>
                <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
                  {submitting ? "Sending..." : (<>Send message <Send className="size-4" /></>)}
                </Button>
                <p className="text-xs text-muted-foreground">We use your details only to reply.</p>
              </form>
              )}
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
