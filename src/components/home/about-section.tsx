import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { homeCopy } from "@/content/home";

export function AboutSection() {
  return (
    <Section theme="white">
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div className="flex flex-col">
          <Reveal>
            <SectionHeading
              eyebrow={homeCopy.about.eyebrow}
              title={homeCopy.about.title}
              titleClassName="max-w-2xl"
            />
          </Reveal>
          <Reveal delay={0.15} className="mt-10 lg:mt-auto lg:pt-24">
            <p className="max-w-xl text-justify text-base leading-relaxed text-ink/75 md:text-[17px]">
              {homeCopy.about.body}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone lg:aspect-[5/4]">
            <Image
              src="/assets/photos/about.jpg"
              alt="Area penimbunan pasir dengan menara di lokasi tambang"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
