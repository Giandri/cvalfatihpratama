"use client";

import { CookieConsent } from "@/components/kino/cookie-consent/cookie-consent";
import { createConsent } from "@/lib/consent";

export const cookieConsent = createConsent({
  categories: [
    {
      id: "necessary",
      label: "Wajib",
      description:
        "Diperlukan agar situs berfungsi dengan aman dan mengingat pilihan Anda.",
      required: true,
    },
    {
      id: "analytics",
      label: "Analitik",
      description:
        "Membantu kami memahami halaman mana yang paling sering dibuka agar situs terus diperbaiki.",
    },
  ],
  storageKey: "alfatih-cookie-consent",
});

export function SiteCookieConsent() {
  return (
    <CookieConsent
      consent={cookieConsent}
      title="Cookie"
      description="Kami menggunakan cookie agar situs berjalan dengan baik dan, dengan persetujuan Anda, untuk memahami penggunaan situs."
      className="fixed bottom-0 left-0 z-[80] w-full max-w-sm p-3 sm:p-4 md:p-5"
    />
  );
}
