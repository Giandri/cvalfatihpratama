"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useOutsideClick } from "@/hooks/use-outside-click";
import type { LegalItem } from "@/content/company";

type LegalCardsProps = {
  items: LegalItem[];
};

/**
 * Kartu legalitas dengan efek expand ala Aceternity expandable-card:
 * klik baris → kartu membesar jadi modal (shared layout animation),
 * foto + judul dengan progressive blur, detail nomor/catatan di bawah.
 */
export function LegalCards({ items }: LegalCardsProps) {
  const [active, setActive] = useState<LegalItem | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const reduce = useReducedMotion();

  const close = useCallback(() => setActive(null), []);
  useOutsideClick(ref, close);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  const transition = {
    duration: reduce ? 0 : 0.4,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <>
      <AnimatePresence>
        {active ? (
          <motion.div
            key="legal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[90] bg-ink/70 backdrop-blur-sm"
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {active ? (
          <div className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto p-4 py-8 sm:p-6">
            <motion.div
              ref={ref}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`legal-modal-title-${id}`}
              layoutId={`legal-card-${active.id}-${id}`}
              transition={transition}
              className="relative my-auto w-full max-w-[560px] overflow-hidden rounded-3xl bg-white text-ink shadow-2xl"
            >
              <button
                type="button"
                aria-label="Tutup detail"
                onClick={close}
                className="absolute top-3 right-3 z-20 inline-flex size-9 items-center justify-center rounded-full bg-ink/70 text-white backdrop-blur transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
              >
                <X className="size-4" />
              </button>

              {/* Foto + judul dengan progressive blur */}
              <motion.div
                layoutId={`legal-image-${active.id}-${id}`}
                className="relative h-56 w-full overflow-hidden bg-ink sm:h-64"
              >
                <Image
                  src={active.image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 560px, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[78%]"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-transparent" />
                  <div className="absolute inset-0 backdrop-blur-[2px] [mask-image:linear-gradient(to_top,black_15%,transparent_90%)]" />
                  <div className="absolute inset-0 backdrop-blur-[6px] [mask-image:linear-gradient(to_top,black_0%,transparent_55%)]" />
                </div>
                <div className="absolute inset-x-0 bottom-0 z-10 p-5 pr-14 sm:p-6">
                  <motion.p
                    layoutId={`legal-label-${active.id}-${id}`}
                    className="font-mono text-eyebrow font-medium uppercase text-mint"
                  >
                    {active.label}
                  </motion.p>
                  <motion.h2
                    id={`legal-modal-title-${id}`}
                    layoutId={`legal-title-${active.id}-${id}`}
                    className="mt-2 text-xl leading-snug tracking-tight text-white sm:text-2xl"
                  >
                    {active.cardText}
                  </motion.h2>
                </div>
              </motion.div>

              <div className="p-5 sm:p-6">
                <div className="rounded-2xl bg-stone/70 p-4 sm:p-5">
                  <dl className="space-y-3 text-sm sm:text-[15px]">
                    <div className="flex gap-4">
                      <dt className="w-20 shrink-0 font-mono text-eyebrow uppercase tracking-[0.08em] text-ink/50">
                        Nomor
                      </dt>
                      <dd className="min-w-0 break-words text-ink/85">{active.value}</dd>
                    </div>
                    {active.note ? (
                      <div className="flex gap-4 border-t border-ink/10 pt-3">
                        <dt className="w-20 shrink-0 font-mono text-eyebrow uppercase tracking-[0.08em] text-ink/50">
                          Catatan
                        </dt>
                        <dd className="min-w-0 break-words text-ink/85">{active.note}</dd>
                      </div>
                    ) : null}
                  </dl>
                </div>

                <motion.button
                  layoutId={`legal-cta-${active.id}-${id}`}
                  type="button"
                  onClick={close}
                  className="mt-5 inline-flex h-11 items-center gap-1.5 rounded-full bg-mint px-5 font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-ink transition-colors hover:bg-mint/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                >
                  Tutup
                </motion.button>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      <ul className="mx-auto flex w-full max-w-3xl flex-col gap-3">
        {items.map((item) => (
          <motion.li
            key={item.id}
            id={item.id}
            layoutId={`legal-card-${item.id}-${id}`}
            transition={transition}
            className="scroll-mt-28 rounded-2xl bg-stone text-ink"
          >
            <button
              type="button"
              onClick={() => setActive(item)}
              aria-label={`Lihat detail ${item.label}`}
              className="group flex w-full items-center gap-4 rounded-2xl p-4 text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue md:gap-5 md:p-5"
            >
              <motion.span
                layoutId={`legal-image-${item.id}-${id}`}
                className="relative block size-20 shrink-0 overflow-hidden rounded-xl bg-ink md:size-24"
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </motion.span>
              <span className="min-w-0 flex-1">
                <motion.span
                  layoutId={`legal-label-${item.id}-${id}`}
                  className="block font-mono text-eyebrow font-medium uppercase text-ink/55"
                >
                  {item.label}
                </motion.span>
                <motion.span
                  layoutId={`legal-title-${item.id}-${id}`}
                  className="mt-1 block text-base leading-snug tracking-tight break-words md:text-lg"
                >
                  {item.cardText}
                </motion.span>
              </span>
              <motion.span
                layoutId={`legal-cta-${item.id}-${id}`}
                className="hidden shrink-0 items-center gap-1.5 rounded-full bg-mint px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink sm:inline-flex"
              >
                Lihat Detail
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </motion.span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 shrink-0 text-ink/40 sm:hidden"
              />
            </button>
          </motion.li>
        ))}
      </ul>
    </>
  );
}
