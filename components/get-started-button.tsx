"use client";

import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";

interface GetStartedButtonProps {
  /** Where the button sends the visitor: a "#section" anchor or any URL (mailto:, https://, ...). */
  href: string;
  label?: string;
}

export function GetStartedButton({ href, label = "Get started" }: GetStartedButtonProps) {
  return (
    <LiquidMetalButton
      label={label}
      onClick={() => {
        if (href.startsWith("#")) {
          document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
        } else {
          window.location.href = href;
        }
      }}
    />
  );
}
