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
const COVER_SECONDS = 0.8;
const REVEAL_SECONDS = 0.9;
const MIN_HOLD_MS = 420; // logo tetap terlihat di tengah sebelum tirai membuka
const SAFETY_REVEAL_MS = 4200;

const LIQUID_FILTER = "url(#liquid-curtain)";

type Bubble = {
  id: number;
  top: string;
  size: number;
  duration: number;
  delay: number;
};

// Gelembung bulat yang menonjol dari tepi panel (di-merge oleh filter goo)
const BUBBLES_LEFT: Bubble[] = [
  { id: 1, top: "7%", size: 74, duration: 3.4, delay: 0 },
  { id: 2, top: "21%", size: 118, duration: 4.1, delay: 0.6 },
  { id: 3, top: "38%", size: 58, duration: 3.1, delay: 1.1 },
  { id: 4, top: "52%", size: 96, duration: 3.8, delay: 0.3 },
  { id: 5, top: "68%", size: 66, duration: 3.3, delay: 1.4 },
  { id: 6, top: "82%", size: 110, duration: 4.3, delay: 0.8 },
];

const BUBBLES_RIGHT: Bubble[] = [
  { id: 1, top: "10%", size: 88, duration: 3.9, delay: 0.4 },
  { id: 2, top: "26%", size: 62, duration: 3.2, delay: 1.2 },
  { id: 3, top: "41%", size: 108, duration: 4.2, delay: 0.2 },
  { id: 4, top: "57%", size: 70, duration: 3.5, delay: 0.9 },
  { id: 5, top: "72%", size: 122, duration: 4.4, delay: 0.5 },
  { id: 6, top: "90%", size: 64, duration: 3.1, delay: 1.5 },
];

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
                y="-12%"
                width="130%"
                height="124%"
                colorInterpolationFilters="sRGB"
              >
                <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="blur" />
                <feColorMatrix
                  in="blur"
                  mode="matrix"
                  values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
                  result="goo"
                />
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.006 0.011"
                  numOctaves="1"
                  seed="7"
                  result="noise"
                >
                  <animate
                    attributeName="baseFrequency"
                    dur="5s"
                    values="0.006 0.011;0.008 0.014;0.006 0.011"
                    repeatCount="indefinite"
                  />
                </feTurbulence>
                <feDisplacementMap
                  in="goo"
                  in2="noise"
                  scale="20"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            </defs>
          </svg>

          <motion.div
            initial="off"
            animate={closed ? "on" : "off"}
            style={{ filter: LIQUID_FILTER }}
            className="h-full w-full"
          >
            <motion.div
              data-panel="left"
              variants={leftVariants}
              onAnimationComplete={handleAnimationComplete}
              className="absolute -bottom-[8%] -left-[8%] -top-[8%] w-[64%] bg-ink will-change-transform"
            >
              {BUBBLES_LEFT.map((bubble) => (
                <span
                  key={bubble.id}
                  aria-hidden="true"
                  className="pointer-events-none absolute rounded-full bg-ink"
                  style={{
                    top: bubble.top,
                    right: -bubble.size * 0.45,
                    width: bubble.size,
                    height: bubble.size,
                    animation: `liquid-bubble ${bubble.duration}s ease-in-out ${bubble.delay}s infinite`,
                  }}
                />
              ))}
            </motion.div>
            <motion.div
              data-panel="right"
              variants={rightVariants}
              className="absolute -bottom-[8%] -right-[8%] -top-[8%] w-[64%] bg-ink will-change-transform"
            >
              {BUBBLES_RIGHT.map((bubble) => (
                <span
                  key={bubble.id}
                  aria-hidden="true"
                  className="pointer-events-none absolute rounded-full bg-ink"
                  style={{
                    top: bubble.top,
                    left: -bubble.size * 0.45,
                    width: bubble.size,
                    height: bubble.size,
                    animation: `liquid-bubble ${bubble.duration}s ease-in-out ${bubble.delay}s infinite`,
                  }}
                />
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.82 }}
            animate={
              closed
                ? {
                    opacity: 1,
                    scale: 1,
                    transition: { delay: 0.42, duration: 0.45, ease: EASE },
                  }
                : { opacity: 0, scale: 1.1, transition: { duration: 0.28, ease: "easeIn" } }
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
