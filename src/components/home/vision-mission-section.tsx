"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import { StatCounter } from "@/components/motion/stat-counter";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { clients } from "@/content/clients";
import { homeCopy } from "@/content/home";

const numberClassName = "text-[clamp(3.5rem,9vw,7rem)] leading-[0.9]";

function RowLine() {
  return (
    <motion.span
      aria-hidden="true"
      className="absolute left-0 top-0 h-px w-full origin-left bg-black/25"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

export function VisionMissionSection() {
  const { stats } = homeCopy.visionMission;

  return (
    <Section theme="mint">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <Reveal>
          <SectionHeading
            eyebrow={homeCopy.visionMission.eyebrow}
            title={homeCopy.visionMission.title}
            titleClassName="max-w-lg"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-2xl text-justify text-base leading-relaxed text-ink/80 md:text-[17px] lg:pt-9">
            {homeCopy.visionMission.body}
          </p>
        </Reveal>
      </div>

      <div className="mt-14 border-b border-black/25 md:mt-20">
        <div className="relative grid gap-4 border-t border-black/25 py-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:py-10">
          <RowLine />
          <p className="max-w-[240px] text-sm leading-relaxed text-ink/75 md:pt-3 md:text-[15px]">
            {stats.foundedLabel}
          </p>
          <StatCounter value={2018} numberClassName={numberClassName} />
        </div>
        <div className="relative grid gap-4 border-t border-black/25 py-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:py-10">
          <p className="max-w-[240px] text-sm leading-relaxed text-ink/75 md:pt-3 md:text-[15px]">
            {stats.clientsLabel}
          </p>
          <StatCounter
            value={clients.length}
            suffix="+"
            numberClassName={numberClassName}
          />
        </div>
      </div>
    </Section>
  );
}
