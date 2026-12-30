"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ExternalLink, FileText, X } from "lucide-react";
import { useOutsideClick } from "@/hooks/use-outside-click";
import type { LegalItem } from "@/content/company";

export type LegalPdfItem = LegalItem & { pdf: string };

type LegalCardsProps = {
  items: LegalPdfItem[];
};

/**
 * Kartu dokumen legalitas ber-PDF: klik kartu → modal PDF reader.
 * Modal memakai animasi fade/scale (bukan shared layoutId) agar
 * exit animation tidak tersangkut dan tidak memblokir klik di mobile.
 */
export function LegalCards({ items }: LegalCardsProps) {
  const [active, setActive] = useState<LegalPdfItem | null>(null);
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

  const duration = reduce ? 0 : 0.22;
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <>
      <AnimatePresence>
        {active ? (
          <motion.div
            key="legal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: "none" }}
            transition={{ duration }}
            onClick={close}
            className="fixed inset-0 z-[90] bg-ink/70 backdrop-blur-sm"
          />
        ) : null}
      </AnimatePresence>

      {/* Kontainer fixed selalu pointer-events-none; hanya dialog yang menangkap klik */}
      <div className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center p-2 sm:overflow-y-auto sm:p-6">
        <AnimatePresence>
          {active ? (
            <motion.div
              key={active.id}
              ref={ref}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`legal-modal-title-${id}`}
              initial={reduce ? false : { opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                reduce
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 14, pointerEvents: "none" }
              }
              transition={{ duration, ease }}
              className="pointer-events-auto relative my-auto flex h-[calc(100dvh-1rem)] w-full max-w-[960px] flex-col overflow-hidden rounded-2xl bg-white text-ink shadow-2xl sm:h-auto sm:rounded-3xl"
            >
              <div className="flex shrink-0 items-center justify-between gap-2 border-b border-ink/10 px-3 py-2 sm:items-start sm:gap-4 sm:p-5">
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-eyebrow font-medium uppercase text-ink/55">
                    {active.label}
                  </p>
                  <h2
                    id={`legal-modal-title-${id}`}
                    className="mt-0.5 truncate text-base leading-snug tracking-tight sm:mt-1 sm:text-xl sm:break-words sm:whitespace-normal"
                  >
                    {active.cardText}
                  </h2>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <a
                    href={active.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Buka PDF di tab baru"
                    className="inline-flex size-11 items-center justify-center rounded-full bg-ink/5 text-ink transition-colors hover:bg-ink/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue sm:hidden"
                  >
                    <ExternalLink className="size-4" />
                  </a>
                  <button
                    type="button"
                    aria-label="Tutup pembaca PDF"
                    onClick={close}
                    className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-ink/5 text-ink transition-colors hover:bg-ink/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </div>

              <div className="min-h-0 flex-1 bg-stone sm:flex-none">
                <iframe
                  src={`${active.pdf}#view=FitH`}
                  title={`Dokumen ${active.label}`}
                  className="block h-full w-full border-0 bg-stone sm:h-[62svh] sm:min-h-[380px]"
                />
              </div>

              <div className="hidden shrink-0 flex-wrap items-center justify-between gap-3 border-t border-ink/10 p-3 sm:flex sm:px-5 sm:py-4">
                <a
                  href={active.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/10 bg-white px-4 font-mono text-eyebrow font-medium uppercase tracking-[0.08em] text-ink transition-colors hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
                >
                  <FileText aria-hidden="true" className="size-4" />
                  Buka di tab baru
                </a>
                <button
                  type="button"
                  onClick={close}
                  className="inline-flex h-11 items-center rounded-full bg-mint px-5 font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-ink transition-colors hover:bg-mint/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <li
            key={item.id}
            id={item.id}
            className="scroll-mt-28 rounded-2xl bg-ink text-white"
          >
            <button
              type="button"
              onClick={() => setActive(item)}
              aria-label={`Buka PDF ${item.label}`}
              className="group relative isolate flex h-full min-h-[290px] w-full flex-col justify-end overflow-hidden rounded-2xl p-5 text-left outline-none ring-1 ring-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue md:min-h-[320px] md:p-6"
            >
              <span className="absolute inset-0 block bg-ink">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 45vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </span>

              <span className="absolute top-4 right-4 z-20 inline-flex items-center gap-1 rounded-full bg-ink/70 px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-white backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-[10px]">
                <FileText aria-hidden="true" className="size-3" />
                PDF
              </span>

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
                <span className="block font-mono text-eyebrow font-medium uppercase text-mint">
                  {item.label}
                </span>
                <span className="mt-2.5 block text-xl leading-snug tracking-tight break-words md:text-2xl">
                  {item.cardText}
                </span>
                <span className="mt-5 block">
                  <span className="inline-flex h-11 w-fit items-center gap-2 rounded-full bg-mint px-5 font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink sm:h-auto sm:gap-1.5 sm:px-4 sm:py-2 sm:text-[11px]">
                    Buka PDF
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
