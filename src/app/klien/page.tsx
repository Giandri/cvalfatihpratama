import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ClientsMarquee } from "@/components/ui/clients-marquee";
import { PageContainer } from "@/components/ui/page-container";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { clients } from "@/content/clients";
import { homeCopy } from "@/content/home";

export const metadata: Metadata = {
  title: "Klien",
  description:
    "Dipercaya oleh 64+ perusahaan pertambangan dan mitra industri di Indonesia.",
};

export default function KlienPage() {
  return (
    <PageContainer>
      <PageIntro eyebrow="KLIEN" title="Klien Kami">
        <p>{homeCopy.visionMission.stats.clientsLabel}</p>
      </PageIntro>

      <section className="overflow-hidden rounded-[var(--radius-card)] bg-white text-ink">
        <div className="mx-auto w-full max-w-[1320px] px-5 pt-16 sm:px-8 md:px-12 md:pt-20 lg:pt-24">
          <Reveal>
            <p className="font-mono text-eyebrow uppercase text-ink/55">Dipercaya oleh</p>
            <h2 className="mt-4 max-w-2xl text-h2">
              10 perusahaan terbesar dalam daftar klien kami
            </h2>
          </Reveal>
        </div>
        <div className="mt-8">
          <ClientsMarquee />
        </div>
      </section>

      <Section theme="white">
        <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {clients.map((client, index) => (
            <Reveal
              key={client}
              delay={Math.min(index * 0.015, 0.3)}
              className="flex gap-4 border-b border-ink/10 pb-3"
            >
              <span className="font-mono text-sm tabular-nums text-ink/45">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-[15px] leading-relaxed break-words">{client}</span>
            </Reveal>
          ))}
        </ul>

        <div className="mt-12">
          <ArrowLink href="/kontak" variant="on-light">
            {homeCopy.services.cta}
          </ArrowLink>
        </div>
      </Section>
    </PageContainer>
  );
}
