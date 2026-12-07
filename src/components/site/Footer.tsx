import { Link } from "@tanstack/react-router";
import { Github, Mail } from "lucide-react";
import { SITE } from "@/lib/site";
import { work } from "@/lib/work";
import { changelog } from "@/lib/changelog";

export function Footer() {
  return (
    <footer className="border-t border-foreground/80 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
              <span className="text-xl font-extrabold tracking-tight">Radixyn<span className="text-primary">.</span></span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Our own software products, and custom builds for web, mobile, cloud and hardware.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                // Add Twitter / LinkedIn here once you have real profile URLs.
                { Icon: Github, href: SITE.github, label: "GitHub" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="flex size-11 items-center md:size-9 justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Company</h4>
            <ul className="mt-2 grid grid-cols-2 gap-x-6 text-sm text-muted-foreground md:block">
              <li><Link to="/pricing" className="block py-2 hover:text-foreground md:py-1">Pricing</Link></li>
              {changelog.length > 0 && <li><Link to="/changelog" className="block py-2 hover:text-foreground md:py-1">Changelog</Link></li>}
              <li><Link to="/about" className="block py-2 hover:text-foreground md:py-1">About</Link></li>
              <li><Link to="/products" className="block py-2 hover:text-foreground md:py-1">Products</Link></li>
              {work.length > 0 && <li><Link to="/work" className="block py-2 hover:text-foreground md:py-1">Client work</Link></li>}
              <li><Link to="/services" className="block py-2 hover:text-foreground md:py-1">Custom builds</Link></li>
              <li><Link to="/contact" className="block py-2 hover:text-foreground md:py-1">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="size-4 text-primary" />
                <a href={`mailto:${SITE.email}`} className="block py-2 hover:text-foreground md:py-1">{SITE.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Radixyn. All rights reserved.</p>
          <nav aria-label="Legal" className="flex gap-6">
            <Link to="/privacy" className="py-2 hover:text-foreground">Privacy Policy</Link>
            <Link to="/about" className="py-2 hover:text-foreground">About</Link>
            <Link to="/contact" className="py-2 hover:text-foreground">Contact</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
