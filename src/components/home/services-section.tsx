import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceDrawer } from "@/components/ui/service-drawer";
import { homeCopy } from "@/content/home";
import { getServicesContent } from "@/lib/content-cache";

export async function ServicesSection() {
  const services = await getServicesContent();

  return (
    <Section theme="white">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <Reveal>
          <SectionHeading
            eyebrow={homeCopy.services.eyebrow}
            title={homeCopy.services.title}
          />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-xl text-justify text-base leading-relaxed text-ink/75 md:text-[17px]">
            {homeCopy.services.body}
          </p>
          <div className="mt-6">
            <ArrowLink href="/kontak" variant="on-light">
              {homeCopy.services.cta}
            </ArrowLink>
          </div>
        </Reveal>
      </div>

      <div className="mt-12 md:mt-16">
        <ServiceDrawer
          groups={services}
          links={homeCopy.services.links.map((link) => ({ ...link }))}
        />
      </div>
    </Section>
  );
}
