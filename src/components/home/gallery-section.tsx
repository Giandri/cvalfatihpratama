import { ArrowLink } from "@/components/ui/arrow-link";
import { GallerySpreads } from "@/components/ui/gallery-spreads";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { galleryPages } from "@/content/gallery";
import { homeCopy } from "@/content/home";

export function GallerySection() {
  return (
    <Section theme="white">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <Reveal>
          <SectionHeading
            eyebrow={homeCopy.gallery.eyebrow}
            title={homeCopy.gallery.title}
          />
        </Reveal>
        <Reveal delay={0.1} className="shrink-0">
          <ArrowLink href="/galeri" variant="on-light">
            {homeCopy.gallery.cta}
          </ArrowLink>
        </Reveal>
      </div>

      <GallerySpreads pages={galleryPages.slice(0, 1)} className="mt-10 md:mt-14" />
    </Section>
  );
}
