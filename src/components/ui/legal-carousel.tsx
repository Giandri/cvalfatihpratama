"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
} from "@/components/ui/carousel";
import { SectionHeading } from "@/components/ui/section-heading";
import { LegalCard } from "@/components/ui/legal-card";
import type { LegalItem } from "@/content/company";
import { homeCopy } from "@/content/home";

function CarouselControls() {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } = useCarousel();

  return (
    <div className="flex items-center gap-2">
      <Button
        type="button"
        size="icon"
        aria-label="Sebelumnya"
        onClick={scrollPrev}
        disabled={!canScrollPrev}
        className="size-10 rounded-[10px] bg-mint text-ink hover:bg-mint/80 disabled:bg-mint-light disabled:text-ink/45 disabled:opacity-100"
      >
        <ChevronLeft className="size-4" />
      </Button>
      <Button
        type="button"
        size="icon"
        aria-label="Berikutnya"
        onClick={scrollNext}
        disabled={!canScrollNext}
        className="size-10 rounded-[10px] bg-mint text-ink hover:bg-mint/80 disabled:bg-mint-light disabled:text-ink/45 disabled:opacity-100"
      >
        <ChevronRight className="size-4" />
      </Button>
    </div>
  );
}

export function LegalCarousel({ items }: { items: LegalItem[] }) {
  return (
    <Carousel opts={{ align: "start", dragFree: true }} className="w-full">
      <div className="flex items-end justify-between gap-6">
        <SectionHeading
          eyebrow={homeCopy.legality.eyebrow}
          title={homeCopy.legality.title}
        />
        <CarouselControls />
      </div>

      <CarouselContent className="-ml-4 mt-10 md:mt-14">
        {items.map((item) => (
          <CarouselItem
            key={item.id}
            className="basis-[86%] pl-4 sm:basis-[58%] md:basis-[44%] lg:basis-[33.3%]"
          >
            <LegalCard item={item} />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
