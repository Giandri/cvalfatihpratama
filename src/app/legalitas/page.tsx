import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { LegalCard } from "@/components/ui/legal-card";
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
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {company.legality.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <LegalCard item={item} withDetailLink={false} id={item.id} className="h-full" />
            </Reveal>
          ))}
        </div>

        <div className="mt-12">
          <ArrowLink href="/kontak" variant="on-light">
            {homeCopy.services.cta}
          </ArrowLink>
        </div>
      </Section>
    </PageContainer>
  );
}
