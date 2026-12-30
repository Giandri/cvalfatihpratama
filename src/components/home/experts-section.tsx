import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ExpertCard } from "@/components/ui/expert-card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { experts } from "@/content/experts";
import { homeCopy } from "@/content/home";

export function ExpertsSection() {
  return (
    <Section theme="white">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <Reveal>
          <SectionHeading
            eyebrow={homeCopy.experts.eyebrow}
            title={homeCopy.experts.title}
            titleClassName="max-w-2xl"
          />
        </Reveal>
        <Reveal delay={0.1} className="shrink-0">
          <ArrowLink href="/tentang#tim-ahli" variant="on-light">
            {homeCopy.experts.cta}
          </ArrowLink>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-5">
        {experts.slice(0, 3).map((expert, index) => (
          <Reveal key={expert.name} delay={index * 0.08}>
            <ExpertCard expert={expert} variant="compact" />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
