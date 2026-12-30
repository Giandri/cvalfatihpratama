import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ExpertCard } from "@/components/ui/expert-card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { homeCopy } from "@/content/home";
import { getExpertsContent } from "@/lib/content-cache";

export async function ExpertsSection() {
  const experts = await getExpertsContent();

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

      <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:mt-14 lg:grid-cols-3 lg:gap-5 [&::-webkit-scrollbar]:hidden">
        {experts.slice(0, 3).map((expert, index) => (
          <Reveal
            key={expert.name}
            delay={index * 0.08}
            className="w-[78vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none"
          >
            <ExpertCard expert={expert} variant="compact" />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
