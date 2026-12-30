import type { Metadata } from "next";
import { ArrowLink } from "@/components/ui/arrow-link";
import { LegalCards } from "@/components/ui/legal-cards";
import { PageContainer } from "@/components/ui/page-container";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { company } from "@/content/company";
import { homeCopy } from "@/content/home";

export const metadata: Metadata = {
  title: "Legalitas",
  description:
    "Legalitas dan perizinan CV Al-Fatih Pratama: akta pendirian, akta perubahan, NIB, NPWP, dan SIUJP.",
};

export default function LegalitasPage() {
  return (
    <PageContainer>
      <PageIntro eyebrow={homeCopy.legality.eyebrow} title={homeCopy.legality.title} />

      <Section theme="white">
        <LegalCards items={company.legality} />

        <div className="mt-12">
          <ArrowLink href="/kontak" variant="on-light">
            {homeCopy.services.cta}
          </ArrowLink>
        </div>
      </Section>
    </PageContainer>
  );
}
