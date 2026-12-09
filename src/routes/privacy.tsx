import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import { breadcrumbs, seo } from "@/lib/seo";

const UPDATED = "2026-12-07";

export const Route = createFileRoute("/privacy")({
  head: () =>
    seo({
      title: "Privacy Policy and Advertising Cookies | Radixyn",
      description: "How Radixyn handles your data: advertising cookies from Google AdSense, contact form messages, hosting logs, and how to opt out.",
      path: "/privacy",
      jsonLd: [breadcrumbs([{ name: "Privacy Policy", path: "/privacy" }])],
    }),
  component: PrivacyPage,
});

const ext = (href: string) => (
  <a href={href} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-4">{href.replace(/^https:\/\//, "")}</a>
);

const sections: { h: string; body: ReactNode }[] = [
  {
    h: "Advertising",
    body: (
      <>
        <p>
          This website shows ads provided by Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on
          your previous visits to this website and other websites. Google's use of advertising cookies enables it and its partners to
          serve ads based on your visits to this site and/or other sites on the internet.
        </p>
        <p>
          You can opt out of personalised advertising at {ext("https://adssettings.google.com")}, and opt out of some third-party
          vendors' cookies at {ext("https://www.aboutads.info/choices/")}. Google explains how it uses data from sites that use its
          services at {ext("https://policies.google.com/technologies/partner-sites")}.
        </p>
        <p>Visitors in the EEA, UK and Switzerland are asked for consent before advertising cookies are used.</p>
      </>
    ),
  },
  {
    h: "What you send us",
    body: (
      <p>
        If you use the <Link to="/contact" className="text-primary underline underline-offset-4">contact form</Link>, we receive the
        name, email address, company and message you enter. It is delivered to our inbox by our email provider, Resend. We use it only
        to reply to you and to discuss the work you asked about. We don't sell it, and we don't add you to a mailing list.
      </p>
    ),
  },
  {
    h: "Hosting logs",
    body: (
      <p>
        The site is hosted on Vercel. Like any web host, Vercel records basic request data such as IP address, browser type and the page
        requested, to run and secure the service.
      </p>
    ),
  },
  {
    h: "Storage in your browser",
    body: (
      <p>
        Apart from the advertising cookies above, the site stores two small values in your browser: your light or dark theme choice, and
        a flag so the loading screen only plays once per visit. Neither is sent to us.
      </p>
    ),
  },
  {
    h: "Your choices",
    body: (
      <p>
        You can block or delete cookies in your browser settings. To ask what we hold about you, or to have it deleted, email{" "}
        <a href={`mailto:${SITE.email}`} className="text-primary underline underline-offset-4">{SITE.email}</a>.
      </p>
    ),
  },
  {
    h: "Changes",
    body: <p>If this policy changes, the new version will be posted on this page with a new date.</p>,
  },
];

function PrivacyPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono-label text-primary">( Legal )</span>
        <h1 className="mt-6 text-[2.25rem] font-semibold leading-[1.04] sm:text-6xl">Privacy Policy</h1>
        <p className="font-mono-label mt-6 text-muted-foreground">Last updated {UPDATED}</p>

        <div className="mt-12 border-t border-foreground/80">
          {sections.map((s) => (
            <div key={s.h} className="border-b border-border py-8">
              <h2 className="text-xl font-semibold sm:text-2xl">{s.h}</h2>
              <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">{s.body}</div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-muted-foreground">
          Questions? <Link to="/contact" className="text-primary underline underline-offset-4">Contact us</Link> or email{" "}
          <a href={`mailto:${SITE.email}`} className="text-primary underline underline-offset-4">{SITE.email}</a>.
        </p>
      </div>
    </section>
  );
}
