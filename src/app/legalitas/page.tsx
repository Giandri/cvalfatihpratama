import type { Metadata } from "next";
import { ArrowLink } from "@/components/ui/arrow-link";
import { LegalCards, type LegalPdfItem } from "@/components/ui/legal-cards";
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
  const textItems = company.legality.filter((item) => !item.pdf);
  const pdfItems = company.legality.filter((item): item is LegalPdfItem =>
    Boolean(item.pdf),
  );

  return (
    <PageContainer>
      <PageIntro
        eyebrow={homeCopy.legality.eyebrow}
        title={homeCopy.legality.title}
        backgroundImage={{
          src: "/assets/photos/legalitas.jpg",
          alt: "Armada truk di lokasi operasional pertambangan",
        }}
      />

      <Section theme="white">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {textItems.map((item) => (
            <div
              key={item.id}
              id={item.id}
              className="scroll-mt-28 border-t border-ink/15 pt-4"
            >
              <p className="font-mono text-eyebrow font-medium uppercase text-ink/55">
                {item.label}
              </p>
              <p className="mt-2 text-base leading-relaxed text-ink/85 md:text-[17px]">
                {item.cardText}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 md:mt-14">
          <LegalCards items={pdfItems} />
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
