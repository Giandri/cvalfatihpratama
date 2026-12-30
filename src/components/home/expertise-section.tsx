import { Drill, FileText, Layers, Map, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { homeCopy, type ExpertiseIcon } from "@/content/home";

const icons: Record<ExpertiseIcon, LucideIcon> = {
  documents: FileText,
  exploration: Drill,
  geotech: Layers,
  survey: Map,
};

export function ExpertiseSection() {
  return (
    <Section theme="ink">
      <div className="max-w-3xl">
        <Reveal>
          <SectionHeading
            eyebrow={homeCopy.expertise.eyebrow}
            title={homeCopy.expertise.title}
          />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-[17px]">
            {homeCopy.expertise.body}
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mt-8">
          <ArrowLink href="/layanan" variant="on-dark">
            {homeCopy.expertise.cta}
          </ArrowLink>
        </Reveal>
      </div>

      <div className="relative isolate -mx-4 mt-12 rounded-2xl sm:-mx-5 lg:mt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-2xl"
        >
          <DottedGlowBackground
            className="[mask-image:linear-gradient(to_top,black_25%,transparent_100%)] motion-reduce:hidden"
            opacity={0.9}
            gap={16}
            radius={1.5}
            color="rgba(144,203,53,0.6)"
            glowColor="rgba(144,203,53,0.95)"
            backgroundOpacity={0}
            speedMin={0.3}
            speedMax={1.5}
            speedScale={1}
          />
        </div>

        <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-4">
          {homeCopy.expertise.cards.map((card, index) => {
            const Icon = icons[card.icon];
            return (
              <Reveal key={card.title} delay={index * 0.08}>
                <article className="flex h-full flex-col rounded-2xl bg-stone p-6 text-ink transition-transform duration-300 hover:-translate-y-1">
                  <Icon aria-hidden="true" className="size-7" strokeWidth={1.5} />
                  <h3 className="mt-10 text-xl leading-snug tracking-tight">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70 md:text-[15px]">
                    {card.body}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
