"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLink } from "@/components/ui/arrow-link";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { homeCopy } from "@/content/home";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [reduced, setReduced] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[86svh] items-end overflow-hidden rounded-[var(--radius-card)] bg-[#073a2e] text-white md:min-h-[92svh]"
    >
      <motion.div
        className="absolute inset-0 -z-10"
        style={reduced ? undefined : { y: bgY, scale: bgScale }}
      >
        <Image
          src="/assets/photos/hero.svg"
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[52%] overflow-hidden"
      >
        <DottedGlowBackground
          className="[mask-image:linear-gradient(to_top,black_18%,transparent_100%)] motion-reduce:hidden"
          opacity={0.9}
          gap={16}
          radius={1.5}
          color="rgba(8,222,170,0.55)"
          glowColor="rgba(8,222,170,0.95)"
          backgroundOpacity={0}
          speedMin={0.3}
          speedMax={1.5}
          speedScale={1}
        />
      </div>

      <div className="relative z-10 w-full px-5 pb-12 pt-32 sm:px-8 md:px-12 md:pb-16">
        <h1 className="max-w-4xl text-hero" data-reveal>
          {homeCopy.hero.titleLines.map((line, index) => (
            <span key={line} className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.85,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.15 + index * 0.09,
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
        >
          <ArrowLink href="/layanan" variant="on-dark">
            {homeCopy.hero.cta}
          </ArrowLink>
        </motion.div>
      </div>
    </section>
  );
}
