"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { cn } from "@/lib/utils";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
  /** Latar foto penuh ala hero (overlay gelap + dotted lime). */
  backgroundImage?: { src: string; alt: string };
};

export function PageIntro({ eyebrow, title, children, backgroundImage }: PageIntroProps) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-[var(--radius-card)] px-5 sm:px-8 md:px-12",
        backgroundImage
          ? "flex min-h-[62svh] items-end bg-ink pb-14 pt-32 text-white md:min-h-[70svh] md:pb-20 md:pt-40"
          : "bg-white pb-14 pt-28 text-ink md:pb-20 md:pt-36",
      )}
    >
      {backgroundImage ? (
        <>
          <div className="absolute inset-0 -z-10">
            <Image
              src={backgroundImage.src}
              alt={backgroundImage.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[52%] overflow-hidden"
          >
            <DottedGlowBackground
              className="[mask-image:linear-gradient(to_top,black_18%,transparent_100%)] motion-reduce:hidden"
              opacity={0.9}
              gap={16}
              radius={1.5}
              color="rgba(144,203,53,0.6)"
              glowColor="rgba(144,203,53,0.95)"
              backgroundOpacity={0}
              speedMin={0.3}
              speedMax={1.5}
              speedScale={1}
            />
          </div>
        </>
      ) : null}

      <div className="relative z-10 mx-auto w-full max-w-[1320px]">
        <p
          className={cn(
            "font-mono text-eyebrow uppercase",
            backgroundImage ? "text-white/70" : "opacity-80",
          )}
        >
          {eyebrow}
        </p>
        <motion.h1
          data-reveal
          className="mt-4 max-w-4xl text-h2 text-balance"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h1>
        {children ? (
          <div
            className={cn(
              "mt-6 max-w-2xl text-base leading-relaxed",
              backgroundImage ? "text-white/80" : "text-ink/75",
            )}
          >
            {children}
          </div>
        ) : null}
      </div>
    </div>
  );
}
