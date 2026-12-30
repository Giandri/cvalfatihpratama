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
import { usePathname, useRouter } from "next/navigation";
import { motion, type Variants } from "framer-motion";

type Phase = "idle" | "covering" | "covered" | "revealing";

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
const SAFETY_REVEAL_MS = 3000;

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
  const awaitingPathname = useRef(false);
  const prevPathname = useRef(pathname);

  const updatePhase = useCallback((next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const start = useCallback(
    (href: string) => {
      if (phaseRef.current !== "idle") return false;
      if (typeof window === "undefined" || prefersReducedMotion()) return false;
      pendingHref.current = href;
      updatePhase("covering");
      return true;
    },
    [updatePhase],
  );

  // Navigasi selesai (pathname berubah)
  useEffect(() => {
    if (prevPathname.current === pathname) return;
    prevPathname.current = pathname;

    if (phaseRef.current === "covered") {
      awaitingPathname.current = false;
      const raf = requestAnimationFrame(() => {
        if (phaseRef.current === "covered") updatePhase("revealing");
      });
      return () => cancelAnimationFrame(raf);
    }

    // Navigasi di luar TransitionLink (mis. tombol back/forward browser)
    if (phaseRef.current === "idle" && typeof window !== "undefined" && !prefersReducedMotion()) {
      pendingHref.current = null;
      awaitingPathname.current = false;
      updatePhase("covering");
    }
  }, [pathname, updatePhase]);

  // Saat tertutup penuh: tunggu navigasi selesai, atau buka kembali (back/forward / fallback)
  useEffect(() => {
    if (phase !== "covered") return;

    let raf1 = 0;
    let raf2 = 0;

    if (!awaitingPathname.current) {
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          if (phaseRef.current === "covered") updatePhase("revealing");
        });
      });
    }

    const safety = window.setTimeout(() => {
      if (phaseRef.current === "covered") {
        awaitingPathname.current = false;
        updatePhase("revealing");
      }
    }, SAFETY_REVEAL_MS);

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      window.clearTimeout(safety);
    };
  }, [phase, updatePhase]);

  const handleAnimationComplete = useCallback(
    (definition: string) => {
      if (definition === "on" && phaseRef.current === "covering") {
        const href = pendingHref.current;
        pendingHref.current = null;

        if (href) {
          awaitingPathname.current = true;
          updatePhase("covered");
          router.push(href);
        } else {
          awaitingPathname.current = false;
          updatePhase("covered");
        }
        return;
      }

      if (definition === "off" && phaseRef.current === "revealing") {
        awaitingPathname.current = false;
        updatePhase("idle");
      }
    },
    [router, updatePhase],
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
          <motion.div initial="off" animate={closed ? "on" : "off"} className="h-full w-full">
            <motion.div
              data-panel="left"
              variants={leftVariants}
              onAnimationComplete={handleAnimationComplete}
              className="absolute inset-y-0 left-0 w-1/2 bg-ink will-change-transform"
            />
            <motion.div
              data-panel="right"
              variants={rightVariants}
              className="absolute inset-y-0 right-0 w-1/2 bg-mint will-change-transform"
            />
          </motion.div>
        </div>
      ) : null}
    </PageTransitionContext.Provider>
  );
}
