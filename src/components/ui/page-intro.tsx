"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
  image?: { src: string; alt: string };
};

export function PageIntro({ eyebrow, title, children, image }: PageIntroProps) {
  return (
    <div className="relative isolate overflow-hidden rounded-[var(--radius-card)] bg-white px-5 pb-14 pt-28 text-ink sm:px-8 md:px-12 md:pb-20 md:pt-36">
      {image ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[var(--radius-card)]"
        >
          <DottedGlowBackground
            className="[mask-image:radial-gradient(ellipse_at_80%_35%,black_10%,transparent_72%)] motion-reduce:hidden"
            opacity={0.85}
            gap={14}
            radius={1.5}
            color="rgba(144,203,53,0.55)"
            glowColor="rgba(144,203,53,0.95)"
            backgroundOpacity={0}
            speedMin={0.3}
            speedMax={1.5}
            speedScale={1}
          />
        </div>
      ) : null}

      <div className="mx-auto w-full max-w-[1320px]">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
          <div>
            <p className="font-mono text-eyebrow uppercase opacity-80">{eyebrow}</p>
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
              <div className="mt-6 max-w-2xl text-base leading-relaxed text-ink/75">
                {children}
              </div>
            ) : null}
          </div>

          {image ? (
            <motion.figure
              data-reveal
              className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone md:aspect-[16/10] lg:aspect-[4/3]"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            </motion.figure>
          ) : null}
        </div>
      </div>
    </div>
  );
}
