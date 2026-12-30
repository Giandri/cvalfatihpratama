import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageContainer } from "@/components/ui/page-container";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { company } from "@/content/company";
import { homeCopy } from "@/content/home";

export const metadata: Metadata = {
  title: "Visi & Misi",
  description:
    "Visi dan misi CV Al-Fatih Pratama: menjadi penyedia jasa pertambangan yang terpercaya dan terkemuka dengan menerapkan keselamatan pertambangan.",
};

export default function VisiMisiPage() {
  return (
    <PageContainer>
      <PageIntro
        eyebrow={homeCopy.visionMission.eyebrow}
        title={homeCopy.visionMission.title}
      />

      <Section theme="mint">
        <Reveal>
          <p className="font-mono text-eyebrow uppercase opacity-80">VISI</p>
          <p className="mt-5 max-w-4xl text-h2 text-balance">{company.vision}</p>
        </Reveal>

        <div className="mt-14 grid gap-x-12 gap-y-6 md:grid-cols-2">
          {company.missions.map((mission, index) => (
            <Reveal
              key={mission.number}
              delay={index * 0.05}
              className="flex gap-5 border-t border-black/25 pt-5"
            >
              <span className="font-mono text-sm tabular-nums text-ink/60">{mission.number}</span>
              <p className="text-base leading-relaxed md:text-[17px]">{mission.text}</p>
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
