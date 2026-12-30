import type { Metadata } from "next";
import { Drill, FileText, Layers, Map, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageContainer } from "@/components/ui/page-container";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { homeCopy, type ExpertiseIcon } from "@/content/home";
import { getServicesContent } from "@/lib/content-cache";

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Bidang keahlian CV Al-Fatih Pratama: dokumen pertambangan (11 layanan) dan kegiatan keteknikan (9 layanan), didukung tenaga ahli kompeten dan bersertifikasi.",
};

const icons: Record<ExpertiseIcon, LucideIcon> = {
  documents: FileText,
  exploration: Drill,
  geotech: Layers,
  survey: Map,
};

export default async function LayananPage() {
  const services = await getServicesContent();

  return (
    <PageContainer>
      <PageIntro
        eyebrow={homeCopy.expertise.eyebrow}
        title={homeCopy.expertise.title}
        backgroundImage={{
          src: "/assets/photos/about.jpg",
          alt: "Area penimbunan pasir dengan menara di lokasi tambang",
        }}
      >
        <p>{homeCopy.expertise.body}</p>
      </PageIntro>

      <Section theme="ink">
        <Reveal>
          <SectionHeading
            eyebrow={homeCopy.expertise.eyebrow}
            title="Dua pilar layanan"
            titleClassName="max-w-2xl"
          />
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homeCopy.expertise.cards.map((card, index) => {
            const Icon = icons[card.icon];
            return (
              <Reveal key={card.title} delay={index * 0.08}>
                <article className="flex h-full flex-col rounded-2xl bg-stone p-6 text-ink">
                  <Icon aria-hidden="true" className="size-7" strokeWidth={1.5} />
                  <h3 className="mt-8 text-xl leading-snug tracking-tight">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70 md:text-[15px]">
                    {card.body}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {services.map((group) => (
        <Section key={group.id} id={group.id} theme="white">
          <SectionHeading eyebrow="BIDANG KEAHLIAN" title={group.title} />
          <ol className="mt-10 grid gap-x-12 gap-y-4 md:grid-cols-2">
            {group.items.map((item, index) => (
              <Reveal
                key={item}
                delay={index * 0.03}
                className="flex gap-4 border-b border-ink/10 pb-4"
              >
                <span className="font-mono text-sm tabular-nums text-ink/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-base leading-relaxed md:text-[17px]">{item}</span>
              </Reveal>
            ))}
          </ol>
        </Section>
      ))}

      <Section theme="white">
        <div className="flex flex-col items-start gap-6">
          <SectionHeading
            eyebrow="KONSULTASI"
            title="Butuh layanan dokumen atau keteknikan?"
            titleClassName="max-w-2xl"
          />
          <ArrowLink href="/kontak" variant="on-light">
            {homeCopy.services.cta}
          </ArrowLink>
        </div>
      </Section>
    </PageContainer>
  );
}
