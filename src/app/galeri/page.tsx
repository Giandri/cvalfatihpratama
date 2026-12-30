import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageContainer } from "@/components/ui/page-container";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { gallery } from "@/content/gallery";
import { homeCopy } from "@/content/home";

export const metadata: Metadata = {
  title: "Galeri",
  description:
    "Galeri dokumentasi kegiatan lapangan CV Al-Fatih Pratama: pengeboran, survey, reklamasi, dan kegiatan tim di lapangan.",
};

export default function GaleriPage() {
  return (
    <PageContainer>
      <PageIntro eyebrow="GALERI" title="Galeri Kegiatan Lapangan">
        <p>
          Dokumentasi kegiatan lapangan CV Al-Fatih Pratama — pengeboran, survey, pengolahan,
          dan kebersamaan tim di lapangan.
        </p>
      </PageIntro>

      <Section theme="white">
        <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4">
          {gallery.map((item, index) => (
            <Reveal key={item.id} delay={Math.min(index * 0.04, 0.3)}>
              <figure className="relative aspect-[4/3] overflow-hidden rounded-lg bg-stone sm:rounded-2xl">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 30vw, 32vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </figure>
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
