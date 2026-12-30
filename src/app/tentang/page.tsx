import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageContainer } from "@/components/ui/page-container";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { company } from "@/content/company";
import { homeCopy } from "@/content/home";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "CV Al-Fatih Pratama didirikan pada 27 Februari 2018 dan bergerak di bidang jasa pertambangan: pengeboran eksplorasi dan geoteknik serta penyusunan dokumen studi pertambangan.",
};

export default function TentangPage() {
  return (
    <PageContainer>
      <PageIntro eyebrow={homeCopy.about.eyebrow} title={homeCopy.about.title} />

      <Section theme="white">
        <div className="max-w-3xl space-y-6">
          {company.about.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 24)} delay={index * 0.06}>
              <p className="text-justify text-base leading-relaxed text-ink/80 md:text-[17px]">{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <ArrowLink href="/visi-misi" variant="on-light">
            VISI &amp; MISI
          </ArrowLink>
          <ArrowLink href="/legalitas" variant="on-light">
            LEGALITAS
          </ArrowLink>
        </div>
      </Section>
    </PageContainer>
  );
}
