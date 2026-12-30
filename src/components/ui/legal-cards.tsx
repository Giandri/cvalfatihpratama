"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, FileText, X } from "lucide-react";
import { useOutsideClick } from "@/hooks/use-outside-click";
import type { LegalItem } from "@/content/company";
import { cn } from "@/lib/utils";

type LegalCardsProps = {
  items: LegalItem[];
};

/**
 * Kartu legalitas dengan efek expand ala Aceternity expandable-card:
 * klik kartu → modal membesar (shared layout animation).
 * Kartu ber-PDF membuka PDF reader (iframe); kartu tanpa PDF menampilkan
 * foto + judul dengan progressive blur dan detail nomor/catatan.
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
              className={cn(
                "relative my-auto w-full overflow-hidden rounded-3xl bg-white text-ink shadow-2xl",
                active.pdf ? "max-w-[960px]" : "max-w-[560px]",
              )}
            >
              {active.pdf ? (
                <>
                  <div className="flex items-start justify-between gap-4 border-b border-ink/10 p-4 sm:p-5">
                    <div className="min-w-0">
                      <motion.p
                        layoutId={`legal-label-${active.id}-${id}`}
                        className="font-mono text-eyebrow font-medium uppercase text-ink/55"
                      >
                        {active.label}
                      </motion.p>
                      <motion.h2
                        id={`legal-modal-title-${id}`}
                        layoutId={`legal-title-${active.id}-${id}`}
                        className="mt-1 text-lg leading-snug tracking-tight break-words sm:text-xl"
                      >
                        {active.cardText}
                      </motion.h2>
                    </div>
                    <button
                      type="button"
                      aria-label="Tutup pembaca PDF"
                      onClick={close}
                      className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-ink/5 text-ink transition-colors hover:bg-ink/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
                    >
                      <X className="size-4" />
                    </button>
                  </div>

                  <div className="bg-stone">
                    <iframe
                      src={`${active.pdf}#view=FitH`}
                      title={`Dokumen ${active.label}`}
                      className="block h-[62svh] min-h-[380px] w-full border-0 bg-stone"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 p-4 sm:px-5">
                    <a
                      href={active.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-mono text-eyebrow font-medium uppercase tracking-[0.08em] text-ink underline decoration-ink/40 underline-offset-4 transition-colors hover:decoration-ink"
                    >
                      <FileText aria-hidden="true" className="size-4" />
                      Buka di tab baru
                    </a>
                    <motion.button
                      layoutId={`legal-cta-${active.id}-${id}`}
                      type="button"
                      onClick={close}
                      className="inline-flex h-11 items-center rounded-full bg-mint px-5 font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-ink transition-colors hover:bg-mint/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                    >
                      Tutup
                    </motion.button>
                  </div>
                </>
              ) : (
                <>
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

                    <div className="mt-5">
                      <motion.button
                        layoutId={`legal-cta-${active.id}-${id}`}
                        type="button"
                        onClick={close}
                        className="inline-flex h-11 items-center rounded-full bg-mint px-5 font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-ink transition-colors hover:bg-mint/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                      >
                        Tutup
                      </motion.button>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <motion.li
            key={item.id}
            id={item.id}
            layoutId={`legal-card-${item.id}-${id}`}
            transition={transition}
            className="scroll-mt-28 rounded-2xl bg-ink text-white"
          >
            <button
              type="button"
              onClick={() => setActive(item)}
              aria-label={item.pdf ? `Buka PDF ${item.label}` : `Lihat detail ${item.label}`}
              className="group relative isolate flex h-full min-h-[290px] w-full flex-col justify-end overflow-hidden rounded-2xl p-5 text-left outline-none ring-1 ring-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue md:min-h-[320px] md:p-6"
            >
              <motion.span
                layoutId={item.pdf ? undefined : `legal-image-${item.id}-${id}`}
                className="absolute inset-0 block bg-ink"
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.span>

              {item.pdf ? (
                <span className="absolute top-4 right-4 z-20 inline-flex items-center gap-1 rounded-full bg-ink/70 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-white backdrop-blur-sm">
                  <FileText aria-hidden="true" className="size-3" />
                  PDF
                </span>
              ) : null}

              {/* Latar gelap + progressive blur di belakang teks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 block"
              >
                <span className="absolute inset-0 block bg-ink/25" />
                <span className="absolute inset-x-0 bottom-0 block h-[85%] bg-gradient-to-t from-ink via-ink/85 to-transparent" />
                <span className="absolute inset-0 block backdrop-blur-[2px] [mask-image:linear-gradient(to_top,black_10%,transparent_90%)]" />
                <span className="absolute inset-0 block backdrop-blur-[6px] [mask-image:linear-gradient(to_top,black_0%,transparent_55%)]" />
              </span>

              <span className="relative z-10 flex flex-col">
                <motion.span
                  layoutId={`legal-label-${item.id}-${id}`}
                  className="block font-mono text-eyebrow font-medium uppercase text-mint"
                >
                  {item.label}
                </motion.span>
                <motion.span
                  layoutId={`legal-title-${item.id}-${id}`}
                  className="mt-2.5 block text-xl leading-snug tracking-tight break-words md:text-2xl"
                >
                  {item.cardText}
                </motion.span>
                <span className="mt-5 block">
                  <motion.span
                    layoutId={`legal-cta-${item.id}-${id}`}
                    className="inline-flex w-fit items-center gap-1.5 rounded-full bg-mint px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink"
                  >
                    {item.pdf ? "Buka PDF" : "Lihat Detail"}
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </motion.span>
                </span>
              </span>
            </button>
          </motion.li>
        ))}
      </ul>
    </>
  );
}
