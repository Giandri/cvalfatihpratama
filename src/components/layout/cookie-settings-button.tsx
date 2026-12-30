"use client";

import { cookieConsent } from "@/components/layout/site-cookie-consent";

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => cookieConsent.open()}
      className="font-mono text-xs underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
    >
      Pengaturan Cookie
    </button>
  );
}
