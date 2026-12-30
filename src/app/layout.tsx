import type { Metadata } from "next";
import { IBM_Plex_Mono, Outfit } from "next/font/google";
import { Agentation } from "agentation";
import "lenis/dist/lenis.css";
import "./globals.css";
import { MotionProvider } from "@/components/layout/motion-provider";
import { PageTransition } from "@/components/layout/page-transition";
import { SiteCookieConsent } from "@/components/layout/site-cookie-consent";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteUrl } from "@/lib/site";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const description =
  "CV Al-Fatih Pratama — perusahaan jasa pertambangan di Pangkalpinang: pengeboran eksplorasi dan geoteknik serta penyusunan dokumen studi pertambangan.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CV Al-Fatih Pratama — Mitra Jasa Pertambangan",
    template: "%s — CV Al-Fatih Pratama",
  },
  description,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "CV Al-Fatih Pratama",
    title: "CV Al-Fatih Pratama — Mitra Jasa Pertambangan",
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${outfit.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <noscript>
          <style>{`[data-reveal],[data-reveal] *{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <link rel="preload" as="image" href="/assets/brand/logo-icon.png" />
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Lewati ke konten
        </a>
        <MotionProvider>
          <PageTransition>
            <SiteCookieConsent />
            <SiteHeader />
            <main id="konten" className="flex-1">
              {children}
            </main>
            <SiteFooter />
            {process.env.NODE_ENV === "development" ? (
              <Agentation
                endpoint={
                  process.env.NEXT_PUBLIC_AGENTATION_ENDPOINT ?? "http://localhost:4747"
                }
                appName="CV Al-Fatih Pratama"
              />
            ) : null}
          </PageTransition>
        </MotionProvider>
      </body>
    </html>
  );
}
