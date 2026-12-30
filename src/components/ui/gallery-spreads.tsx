import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import type { GalleryPage } from "@/content/gallery";
import { cn } from "@/lib/utils";

type GallerySpreadsProps = {
  pages: GalleryPage[];
  className?: string;
};

/** Grid foto dokumentasi: tiap halaman PDF jadi blok, tiap baris proporsional rasio asli foto. */
export function GallerySpreads({ pages, className }: GallerySpreadsProps) {
  return (
    <div className={cn("space-y-6 sm:space-y-8", className)}>
      {pages.map((page) => (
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
  );
}
