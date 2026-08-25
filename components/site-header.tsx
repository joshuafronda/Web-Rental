import Link from "next/link";

import { GetStartedButton } from "@/components/get-started-button";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#showcase", label: "Showcase" },
  { href: "/rates", label: "Rates" },
  { href: "#cta", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="text-sm font-semibold tracking-[0.08em] text-foreground"
        >
          FITSECONOMY
        </Link>
        <nav className="hidden items-center gap-8 sm:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <GetStartedButton href="#cta" />
      </div>
    </header>
  );
}
