"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { motion, type Variants } from "framer-motion";
import { getLenisInstance } from "@/lib/lenis";

type Phase = "idle" | "covering" | "covered" | "revealing";

function syncScroll(resetToTop: boolean) {
  const lenis = getLenisInstance();

  if (resetToTop && !window.location.hash) {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }

  requestAnimationFrame(() => {
    getLenisInstance()?.resize();
  });
}

type PageTransitionContextValue = {
  /** Mulai transisi tirai; false = biarkan navigasi bawaan Link berjalan. */
  start: (href: string) => boolean;
};

const PageTransitionContext = createContext<PageTransitionContextValue | null>(null);

export function usePageTransition() {
  const ctx = useContext(PageTransitionContext);
  if (!ctx) {
    throw new Error("usePageTransition harus dipakai di dalam PageTransition");
  }
  return ctx;
}

// Smooth ease-in-out (cubic-bezier easeInOutQuart)
const EASE = [0.76, 0, 0.24, 1] as const;
const COVER_SECONDS = 0.55;
const REVEAL_SECONDS = 0.65;
const MIN_HOLD_MS = 380; // logo tetap terlihat di tengah sebelum tirai membuka
const SAFETY_REVEAL_MS = 3200;

const LIQUID_FILTER = "url(#liquid-curtain)";

const leftVariants: Variants = {
  on: { x: "0%", transition: { duration: COVER_SECONDS, ease: EASE } },
  off: { x: "-100%", transition: { duration: REVEAL_SECONDS, ease: EASE } },
};

const rightVariants: Variants = {
  on: { x: "0%", transition: { duration: COVER_SECONDS, ease: EASE } },
  off: { x: "100%", transition: { duration: REVEAL_SECONDS, ease: EASE } },
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const phaseRef = useRef<Phase>("idle");
  const pendingHref = useRef<string | null>(null);
  const routeReady = useRef(false);
  const coveredAt = useRef(0);
  const revealTimer = useRef<number | null>(null);
  const prevPathname = useRef(pathname);

  const updatePhase = useCallback((next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const clearRevealTimer = useCallback(() => {
    if (revealTimer.current !== null) {
      window.clearTimeout(revealTimer.current);
      revealTimer.current = null;
    }
  }, []);

  const scheduleReveal = useCallback(() => {
    if (!routeReady.current || phaseRef.current !== "covered") return;
    clearRevealTimer();
    const wait = Math.max(0, MIN_HOLD_MS - (performance.now() - coveredAt.current));
    revealTimer.current = window.setTimeout(() => {
      revealTimer.current = null;
      if (phaseRef.current === "covered") updatePhase("revealing");
    }, wait);
  }, [clearRevealTimer, updatePhase]);

  const start = useCallback(
    (href: string) => {
      if (phaseRef.current !== "idle") return false;
      if (typeof window === "undefined" || prefersReducedMotion()) return false;
      pendingHref.current = href;
      routeReady.current = false;
      updatePhase("covering");
      return true;
    },
    [updatePhase],
  );

  // Pathname berubah → rute siap dibuka
  useEffect(() => {
    if (prevPathname.current === pathname) return;
    prevPathname.current = pathname;

    if (phaseRef.current === "covered") {
      routeReady.current = true;
      syncScroll(true);
      scheduleReveal();
      return;
    }

    // Navigasi di luar TransitionLink (mis. tombol back/forward browser)
    if (phaseRef.current === "idle" && typeof window !== "undefined" && !prefersReducedMotion()) {
      pendingHref.current = null;
      routeReady.current = true;
      syncScroll(false);
      updatePhase("covering");
    }
  }, [pathname, scheduleReveal, updatePhase]);

  // Safety saat tertutup penuh (fallback bila navigasi tidak selesai)
  useEffect(() => {
    if (phase !== "covered") return;
    const safety = window.setTimeout(() => {
      if (phaseRef.current === "covered") {
        clearRevealTimer();
        updatePhase("revealing");
      }
    }, SAFETY_REVEAL_MS);
    return () => {
      window.clearTimeout(safety);
      clearRevealTimer();
    };
  }, [phase, clearRevealTimer, updatePhase]);

  const handleAnimationComplete = useCallback(
    (definition: string) => {
      if (definition === "on" && phaseRef.current === "covering") {
        const href = pendingHref.current;
        pendingHref.current = null;
        coveredAt.current = performance.now();
        routeReady.current = !href;
        updatePhase("covered");

        if (href) {
          router.push(href);
        } else {
          scheduleReveal();
        }
        return;
      }

      if (definition === "off" && phaseRef.current === "revealing") {
        routeReady.current = false;
        updatePhase("idle");
      }
    },
    [router, scheduleReveal, updatePhase],
  );

  const closed = phase === "covering" || phase === "covered";

  return (
    <PageTransitionContext.Provider value={{ start }}>
      {children}
      {phase !== "idle" ? (
        <div
          aria-hidden="true"
          data-page-transition
          className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
        >
          <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute size-0">
            <defs>
              <filter
                id="liquid-curtain"
                x="-15%"
                y="-10%"
                width="130%"
                height="120%"
                colorInterpolationFilters="sRGB"
              >
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.008 0.016"
                  numOctaves="2"
                  seed="7"
                  result="noise"
                >
                  <animate
                    attributeName="baseFrequency"
                    dur="3s"
                    values="0.008 0.016;0.013 0.026;0.008 0.016"
                    repeatCount="indefinite"
                  />
                </feTurbulence>
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale="56"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            </defs>
          </svg>

          <motion.div initial="off" animate={closed ? "on" : "off"} className="h-full w-full">
            <motion.div
              data-panel="left"
              variants={leftVariants}
              onAnimationComplete={handleAnimationComplete}
              style={{ filter: LIQUID_FILTER }}
              className="absolute -bottom-[8%] -left-[8%] -top-[8%] w-[64%] bg-ink will-change-transform"
            />
            <motion.div
              data-panel="right"
              variants={rightVariants}
              style={{ filter: LIQUID_FILTER }}
              className="absolute -bottom-[8%] -right-[8%] -top-[8%] w-[64%] bg-ink will-change-transform"
            />
          </motion.div>

          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.82 }}
            animate={
              closed
                ? {
                    opacity: 1,
                    scale: 1,
                    transition: { delay: 0.24, duration: 0.36, ease: EASE },
                  }
                : { opacity: 0, scale: 1.12, transition: { duration: 0.2, ease: "easeIn" } }
            }
          >
            <Image
              src="/assets/brand/logo-icon.png"
              alt=""
              width={512}
              height={512}
              unoptimized
              priority
              className="size-20 drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)] sm:size-24"
            />
          </motion.div>
        </div>
      ) : null}
    </PageTransitionContext.Provider>
  );
}
