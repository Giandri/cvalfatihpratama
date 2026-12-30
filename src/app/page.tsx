import type { Metadata } from "next";
import { PageContainer } from "@/components/ui/page-container";
import { Hero } from "@/components/home/hero";
import { AboutSection } from "@/components/home/about-section";
import { VisionMissionSection } from "@/components/home/vision-mission-section";
import { ExpertiseSection } from "@/components/home/expertise-section";
import { ServicesSection } from "@/components/home/services-section";
import { ExpertsSection } from "@/components/home/experts-section";
import { LegalitySection } from "@/components/home/legality-section";
import { GallerySection } from "@/components/home/gallery-section";
import { FaqSection } from "@/components/home/faq-section";
import { company } from "@/content/company";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "CV Al-Fatih Pratama — Mitra Jasa Pertambangan" },
  description:
    "Mitra terpercaya untuk pengeboran eksplorasi, geoteknik, dan dokumen pertambangan. Didukung tenaga ahli kompeten dan bersertifikasi.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  url: siteUrl,
  email: company.contact.email,
  telephone: company.contact.phone,
  foundingDate: company.founded,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.contact.address,
    addressLocality: "Pangkalpinang",
    addressCountry: "ID",
  },
  sameAs: [company.contact.linkedin],
};

export default function HomePage() {
  return (
    <PageContainer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <AboutSection />
      <VisionMissionSection />
      <ExpertiseSection />
      <ServicesSection />
      <ExpertsSection />
      <LegalitySection />
      <GallerySection />
      <FaqSection />
    </PageContainer>
  );
}
