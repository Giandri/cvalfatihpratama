"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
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
  const ref = useRef<HTMLDivElement>(null);
  const hasBackground = Boolean(backgroundImage?.src);
  const backgroundSrc = backgroundImage?.src;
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

  // Latar melebar full saat load, lalu menyusut ke ukuran kartu saat di-scroll (seperti Hero).
  const shrink = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const expand = useTransform([full, shrink], ([f, s]) => Math.max(0, Math.min(1, (f as number) - (s as number))));
  const bgLeft = useTransform([expand, bleedLeft], ([e, b]) => -(b as number) * (e as number));
  const bgRight = useTransform([expand, bleedRight], ([e, b]) => -(b as number) * (e as number));
  const bgTop = useTransform([expand, bleedTop], ([e, b]) => -(b as number) * (e as number));
  const bgBottom = useTransform([expand, bleedBottom], ([e, b]) => -(b as number) * (e as number));
  const bgRadius = useTransform(expand, [0, 1], [24, 0]);

  const dottedOpacity = useTransform(expand, [0, 1], [1, 0]);
  const [dottedActive, setDottedActive] = useState(false);
  useMotionValueEvent(shrink, "change", (value) => {
    setDottedActive(value > 0.001);
  });
  useEffect(() => {
    if (shrink.get() > 0.001) setDottedActive(true);
  }, [shrink]);

  useEffect(() => {
    if (!hasBackground) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let controls: ReturnType<typeof animate> | null = null;
    const update = () => {
      setReduced(mq.matches);
      controls?.stop();
      controls = null;
      if (mq.matches) {
        full.set(0);
      } else {
        controls = animate(full, 1, { duration: 0.9, ease: [0.22, 1, 0.36, 1] });
      }
    };
    update();
    mq.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      controls?.stop();
    };
  }, [hasBackground, full]);

  useLayoutEffect(() => {
    if (!backgroundSrc) return;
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
  }, [backgroundSrc, bleedLeft, bleedRight, bleedTop, bleedBottom]);

  return (
    <div
      ref={ref}
      className={cn(
        "relative isolate rounded-[var(--radius-card)] px-5 sm:px-8 md:px-12",
        backgroundImage ? "flex min-h-[62svh] items-end bg-ink pb-14 pt-32 text-white md:min-h-[70svh] md:pb-20 md:pt-40" : "bg-white pb-14 pt-28 text-ink md:pb-20 md:pt-36",
      )}>
      {backgroundImage ?
        <motion.div
          className="pointer-events-none absolute -z-10 overflow-hidden bg-ink"
          style={{
            left: bgLeft,
            right: bgRight,
            top: bgTop,
            bottom: bgBottom,
            borderRadius: bgRadius,
          }}>
          <motion.div className="absolute inset-0" style={reduced ? undefined : { y: bgY, scale: bgScale }}>
            <Image src={backgroundImage.src} alt={backgroundImage.alt} fill priority sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
          </motion.div>

          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 z-0 h-[52%] overflow-hidden"
            style={{ height: dottedHeight ?? undefined, opacity: dottedOpacity }}>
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
              paused={!dottedActive}
            />
          </motion.div>
        </motion.div>
      : null}

      <div className="relative z-10 mx-auto w-full max-w-[1320px]">
        <p className={cn("font-mono text-eyebrow uppercase", backgroundImage ? "text-white/70" : "opacity-80")}>{eyebrow}</p>
        <motion.h1 data-reveal className="mt-4 max-w-4xl text-h2 text-balance" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          {title}
        </motion.h1>
        {children ?
          <div className={cn("mt-6 max-w-2xl text-base leading-relaxed", backgroundImage ? "text-white/80" : "text-ink/75")}>{children}</div>
        : null}
      </div>
    </div>
  );
}
