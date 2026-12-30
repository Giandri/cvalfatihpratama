import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ExpertCard } from "@/components/ui/expert-card";
import { PageContainer } from "@/components/ui/page-container";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { experts } from "@/content/experts";
import { homeCopy } from "@/content/home";

export const metadata: Metadata = {
  title: "Tim Ahli",
  description:
    "Tenaga ahli CV Al-Fatih Pratama: kompeten dan bersertifikasi di bidang dokumen lingkungan, estimasi sumberdaya dan cadangan mineral, serta keteknikan pertambangan.",
};

export default function TenagaAhliPage() {
  return (
    <PageContainer>
      <PageIntro eyebrow={homeCopy.experts.eyebrow} title={homeCopy.experts.title} />

      <Section theme="white">
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {experts.map((expert, index) => (
            <Reveal key={expert.name} delay={index * 0.06}>
              <ExpertCard expert={expert} variant="full" />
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
