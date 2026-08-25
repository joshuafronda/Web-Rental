"use client";

import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";

import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";

const FOOTER_LINKS = [
  { href: "#about", label: "About" },
  { href: "#showcase", label: "Showcase" },
  { href: "/rates", label: "Rates" },
  { href: "#cta", label: "Contact" },
];

const SOCIAL_LINKS = [
  { href: "https://instagram.com", label: "Instagram", icon: <FaInstagram size={16} /> },
  { href: "https://tiktok.com", label: "TikTok", icon: <FaTiktok size={16} /> },
  { href: "https://facebook.com", label: "Facebook", icon: <FaFacebookF size={16} /> },
];

function openInNewTab(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-10">
        <div className="flex items-center gap-4">
          {SOCIAL_LINKS.map((social) => (
            <LiquidMetalButton
              key={social.href}
              viewMode="icon"
              icon={social.icon}
              aria-label={social.label}
              onClick={() => openInNewTab(social.href)}
            />
          ))}
        </div>

        <div className="flex w-full flex-col items-center justify-between gap-6 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} FITSECONOMY. All rights reserved.
          </p>
          <nav className="flex items-center gap-6">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
