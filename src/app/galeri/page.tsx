import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageContainer } from "@/components/ui/page-container";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { galleryPages } from "@/content/gallery";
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
        <div className="space-y-6 sm:space-y-8">
          {galleryPages.map((page) => (
            <div key={page.id} className="space-y-2 sm:space-y-3 md:space-y-4">
              {page.rows.map((row, rowIndex) => (
                <div
                  key={row.map((item) => item.id).join("-")}
                  className="grid gap-2 sm:gap-3 md:gap-4"
                  style={{
                    gridTemplateColumns: row
                      .map((item) => `${item.width}fr`)
                      .join(" "),
                  }}
                >
                  {row.map((item, itemIndex) => (
                    <Reveal
                      key={item.id}
                      delay={Math.min((rowIndex * 3 + itemIndex) * 0.04, 0.24)}
                    >
                      <figure
                        className="relative overflow-hidden rounded-lg bg-stone sm:rounded-2xl"
                        style={{
                          aspectRatio: `${item.width} / ${item.height}`,
                        }}
                      >
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          sizes="(min-width: 1400px) 610px, (min-width: 768px) 45vw, 48vw"
                          className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                        />
                      </figure>
                    </Reveal>
                  ))}
                </div>
              ))}
            </div>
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
