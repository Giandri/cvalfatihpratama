import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ExpertCard } from "@/components/ui/expert-card";
import { PageContainer } from "@/components/ui/page-container";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/content/company";
import { homeCopy } from "@/content/home";
import { getExpertsContent } from "@/lib/content-cache";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "CV Al-Fatih Pratama didirikan pada 27 Februari 2018 dan bergerak di bidang jasa pertambangan: pengeboran eksplorasi dan geoteknik, penyusunan dokumen studi pertambangan, serta visi dan misi perusahaan.",
};

export default async function TentangPage() {
  const experts = await getExpertsContent();

  return (
    <PageContainer>
      <PageIntro
        eyebrow={homeCopy.about.eyebrow}
        title={homeCopy.about.title}
        backgroundImage={{
          src: "/assets/photos/about.jpg",
          alt: "Area penimbunan pasir dengan menara di lokasi tambang",
        }}
      />

      <Section theme="white">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-14">
          <div>
            <div className="space-y-6">
              {company.about.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={index * 0.06}>
                  <p className="text-justify text-base leading-relaxed text-ink/80 md:text-[17px]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4">
              <ArrowLink href="/layanan" variant="on-light" fullWidthMobile>
                LAYANAN
              </ArrowLink>
              <ArrowLink href="/legalitas" variant="on-light" fullWidthMobile>
                LEGALITAS
              </ArrowLink>
            </div>
          </div>

          <Reveal delay={0.1} className="order-first lg:order-none">
            <figure className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone lg:aspect-[5/4]">
              <Image
                src="/assets/photos/layanan-dokumen.jpg"
                alt="Kegiatan layanan dokumentasi pertambangan di ruang rapat"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </figure>
          </Reveal>
        </div>
      </Section>

      <Section theme="mint" id="visi-misi">
        <Reveal>
          <p className="font-mono text-eyebrow uppercase opacity-80">VISI</p>
          <p className="mt-5 max-w-4xl text-h2 text-balance">
            &ldquo;{company.vision}&rdquo;
          </p>
        </Reveal>

        <div className="mt-14 border-t border-ink/20 pt-8">
          <p className="font-mono text-eyebrow uppercase opacity-80">MISI</p>
          <div className="mt-6 grid gap-x-12 gap-y-6 md:grid-cols-2">
            {company.missions.map((mission, index) => (
              <Reveal
                key={mission.number}
                delay={index * 0.05}
                className="flex gap-5 border-t border-ink/20 pt-5"
              >
                <span className="font-mono text-sm tabular-nums text-ink/60">
                  {mission.number}
                </span>
                <p className="text-base leading-relaxed md:text-[17px]">{mission.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section theme="white" id="tim-ahli">
        <Reveal>
          <SectionHeading
            eyebrow={homeCopy.experts.eyebrow}
            title={homeCopy.experts.title}
            titleClassName="max-w-2xl"
          />
        </Reveal>

        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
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
