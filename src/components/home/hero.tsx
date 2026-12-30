"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowLink } from "@/components/ui/arrow-link";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { homeCopy } from "@/content/home";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [reduced, setReduced] = useState(false);
  const [dottedHeight, setDottedHeight] = useState<number | null>(null);
  const full = useMotionValue(0);
  const bleedLeft = useMotionValue(0);
  const bleedRight = useMotionValue(0);
  const bleedTop = useMotionValue(0);
  const bleedBottom = useMotionValue(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  // Hero melebar full saat load, lalu menyusut ke ukuran kartu saat di-scroll.
  const shrink = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const expand = useTransform([full, shrink], ([f, s]) =>
    Math.max(0, Math.min(1, (f as number) - (s as number))),
  );
  const bgLeft = useTransform([expand, bleedLeft], ([e, b]) => -(b as number) * (e as number));
  const bgRight = useTransform([expand, bleedRight], ([e, b]) => -(b as number) * (e as number));
  const bgTop = useTransform([expand, bleedTop], ([e, b]) => -(b as number) * (e as number));
  const bgBottom = useTransform([expand, bleedBottom], ([e, b]) => -(b as number) * (e as number));
  const bgRadius = useTransform(expand, [0, 1], [24, 0]);

  // Semakin full, fokus dotted semakin bergeser ke kanan (mask kiri makin lebar).
  const maskStart = useTransform(expand, [0, 1], [22, 46]);
  const maskEnd = useTransform(expand, [0, 1], [58, 92]);
  const dottedMask = useMotionTemplate`linear-gradient(to right, transparent 0%, transparent ${maskStart}%, black ${maskEnd}%)`;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    const measure = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      const vh = document.documentElement.clientHeight;
      const top = rect.top + window.scrollY;
      const bottom = rect.bottom + window.scrollY;
      bleedLeft.set(Math.max(0, rect.left));
      bleedRight.set(Math.max(0, vw - rect.right));
      bleedTop.set(Math.max(0, top));
      bleedBottom.set(Math.max(0, vh - bottom));
      setDottedHeight(Math.round(rect.height * 0.52));
    };
    measure();
    window.addEventListener("resize", measure);
    const observer = new ResizeObserver(measure);
    if (ref.current) observer.observe(ref.current);
    return () => {
      window.removeEventListener("resize", measure);
      observer.disconnect();
    };
  }, [bleedLeft, bleedRight, bleedTop, bleedBottom]);

  useEffect(() => {
    if (reduced) return;
    const controls = animate(full, 1, { duration: 0.9, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [reduced, full]);

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[86svh] items-end text-white md:min-h-[92svh]"
    >
      <motion.div
        className="absolute -z-10 overflow-hidden bg-ink"
        style={{
          left: bgLeft,
          right: bgRight,
          top: bgTop,
          bottom: bgBottom,
          borderRadius: bgRadius,
        }}
      >
        <motion.div
          className="absolute inset-0"
          style={reduced ? undefined : { y: bgY, scale: bgScale }}
        >
          <Image
            src="/assets/photos/hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
        </motion.div>

        {/* Dotted lime: tinggi tetap 52% kartu, menempel bawah latar, fokus bergeser ke kanan saat full */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[52%] overflow-hidden"
          style={{
            height: dottedHeight ?? undefined,
            maskImage: dottedMask,
            WebkitMaskImage: dottedMask,
          }}
        >
          <DottedGlowBackground
            className="[mask-image:linear-gradient(to_top,black_18%,transparent_100%)] motion-reduce:hidden"
            opacity={0.9}
            gap={8}
            radius={2}
            color="rgba(144,203,53,0.6)"
            glowColor="rgba(144,203,53,0.95)"
            backgroundOpacity={0}
            speedMin={0.3}
            speedMax={1.5}
            speedScale={1}
          />
        </motion.div>
      </motion.div>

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
