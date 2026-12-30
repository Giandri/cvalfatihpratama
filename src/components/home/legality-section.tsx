import { Reveal } from "@/components/motion/reveal";
import { LegalCards, type LegalPdfItem } from "@/components/ui/legal-cards";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/content/company";
import { homeCopy } from "@/content/home";

export function LegalitySection() {
  const textItems = company.legality.filter((item) => !item.pdf);
  const pdfItems = company.legality.filter((item): item is LegalPdfItem =>
    Boolean(item.pdf),
  );

  return (
    <Section theme="white">
      <Reveal>
        <SectionHeading
          eyebrow={homeCopy.legality.eyebrow}
          title={homeCopy.legality.title}
        />
      </Reveal>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 md:mt-10 lg:grid-cols-3">
        {textItems.map((item, index) => (
          <Reveal
            key={item.id}
            delay={Math.min(index * 0.05, 0.15)}
            className="border-t border-ink/15 pt-4"
          >
            <p className="font-mono text-eyebrow font-medium uppercase text-ink/55">
              {item.label}
            </p>
            <p className="mt-2 text-base leading-relaxed text-ink/85 md:text-[17px]">
              {item.cardText}
            </p>
          </Reveal>
        ))}
      </div>

      <div className="mt-6 md:mt-8">
        <LegalCards items={pdfItems} />
      </div>
    </Section>
  );
}
