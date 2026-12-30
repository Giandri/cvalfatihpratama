import type { Metadata } from "next";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageContainer } from "@/components/ui/page-container";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { GallerySpreads } from "@/components/ui/gallery-spreads";
import { homeCopy } from "@/content/home";
import { getGalleryContent } from "@/lib/content-cache";

export const metadata: Metadata = {
  title: "Galeri",
  description:
    "Galeri dokumentasi kegiatan lapangan CV Al-Fatih Pratama: pengeboran, survey, reklamasi, dan kegiatan tim di lapangan.",
};

export default async function GaleriPage() {
  const galleryPages = await getGalleryContent();

  return (
    <PageContainer>
      <PageIntro
        eyebrow="GALERI"
        title="Galeri Kegiatan Lapangan"
        backgroundImage={{
          src: "/assets/photos/hero.jpg",
          alt: "Instalasi pengolahan di lokasi tambang",
        }}
      >
        <p>
          Dokumentasi kegiatan lapangan CV Al-Fatih Pratama — pengeboran, survey, pengolahan,
          dan kebersamaan tim di lapangan.
        </p>
      </PageIntro>

      <Section theme="white">
        <GallerySpreads pages={galleryPages} />

        <div className="mt-12">
          <ArrowLink href="/kontak" variant="on-light">
            {homeCopy.services.cta}
          </ArrowLink>
        </div>
      </Section>
    </PageContainer>
  );
}
