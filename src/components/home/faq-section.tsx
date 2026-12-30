"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Faq } from "@/components/kino/faq/faq";
import { FaqContact, type FaqQuestion } from "@/lib/faq-parts";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Section } from "@/components/ui/section";
import { company } from "@/content/company";

const CYCLE_MS = 7000;

const FAQS: FaqQuestion[] = [
  {
    value: "layanan",
    question: "Layanan apa saja yang tersedia di CV Al-Fatih Pratama?",
    answer:
      "Kami menyediakan dua kelompok layanan utama: penyusunan dokumen pertambangan (11 layanan, mulai dari dokumen eksplorasi, studi kelayakan, rencana reklamasi, hingga audit SMKP) serta kegiatan keteknikan di lapangan (9 layanan, termasuk pengeboran eksplorasi dan geoteknik, survey, serta reklamasi).",
  },
  {
    value: "legalitas",
    question: "Apakah CV Al-Fatih Pratama memiliki legalitas dan perizinan resmi?",
    answer:
      "Ya. Kami memiliki Akta Pendirian No. 36 (27 Februari 2018), Akta Perubahan No. 01 (4 Desember 2025), NIB 2809210050307, NPWP 85.840.025.2-304.000, dan SIUJP No. 28092100503070001 yang diterbitkan 5 Oktober 2022.",
  },
  {
    value: "tenaga-ahli",
    question: "Siapa saja tenaga ahli yang mendukung pekerjaan proyek?",
    answer:
      "Tim kami didukung tenaga ahli kompeten dan bersertifikasi, antara lain Ketua Tim Penyusun AMDAL, Competent Person (BNSP) untuk permodelan dan estimasi sumberdaya mineral (CP-ASM) serta estimasi cadangan mineral (CP-ACM), dan Mine Engineer bersertifikasi POP, ISMKP, serta POPAL.",
  },
  {
    value: "lokasi",
    question: "Di mana kantor CV Al-Fatih Pratama berada?",
    answer: `Kantor kami berada di ${company.contact.address}. Kami berbasis di Pangkalpinang, Kepulauan Bangka Belitung.`,
  },
  {
    value: "klien",
    question: "Berapa banyak perusahaan yang sudah bekerja sama dengan kami?",
    answer:
      "Lebih dari 64 perusahaan pertambangan dan mitra industri telah mempercayakan kebutuhan dokumentasi dan keteknikan kepada CV Al-Fatih Pratama.",
  },
  {
    value: "kontak",
    question: "Bagaimana cara menghubungi tim CV Al-Fatih Pratama?",
    answer: `Hubungi kami melalui telepon atau WhatsApp ${company.contact.phone} atau email ${company.contact.email}.`,
  },
];

export function FaqSection() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<string[]>([FAQS[0].value]);
  const [paused, setPaused] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);
  const [inView, setInView] = useState(false);
  const remainingRef = useRef(CYCLE_MS);
  const sectionRef = useRef<HTMLDivElement>(null);
  const hold = paused || !inView;

  // Hanya jalan saat bagian FAQ terlihat di layar
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Timer: lanjut otomatis ke pertanyaan berikutnya, jeda saat hover/fokus/off-screen
  useEffect(() => {
    if (reduce || hold) return;

    let fired = false;
    const started = performance.now();
    const wait = remainingRef.current;
    const id = window.setTimeout(() => {
      fired = true;
      remainingRef.current = CYCLE_MS;
      setActive((current) => {
        const next = (current + 1) % FAQS.length;
        setOpen([FAQS[next].value]);
        return next;
      });
      setCycleKey((key) => key + 1);
    }, wait);

    return () => {
      window.clearTimeout(id);
      if (!fired) {
        const elapsed = performance.now() - started;
        remainingRef.current = Math.max(900, remainingRef.current - elapsed);
      }
    };
  }, [active, cycleKey, hold, reduce]);

  const handleOpenChange = (next: string[]) => {
    setOpen(next);
    const last = next[next.length - 1];
    const index = FAQS.findIndex((item) => item.value === last);
    if (index >= 0 && index !== active) {
      remainingRef.current = CYCLE_MS;
      setActive(index);
    }
    setCycleKey((key) => key + 1);
  };

  return (
    <Section theme="white">
      <div
        ref={sectionRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <div className="mb-8 flex items-center gap-4">
          <div
            aria-hidden="true"
            className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-ink/10"
          >
            <div
              key={`${active}-${cycleKey}`}
              className="faq-progress absolute inset-y-0 left-0 w-full origin-left rounded-full bg-mint"
              style={{
                animationDuration: `${CYCLE_MS}ms`,
                animationPlayState: hold ? "paused" : "running",
              }}
            />
          </div>
          <span className="font-mono text-xs tabular-nums text-ink/60">
            {String(active + 1).padStart(2, "0")} / {String(FAQS.length).padStart(2, "0")}
          </span>
        </div>

        <Faq
          className="min-h-0 bg-transparent [--page-gutter:0px] [--section-padding:0px]"
          eyebrow="FAQ"
          title="Pertanyaan yang sering diajukan"
          description="Ringkasan hal-hal yang paling sering ditanyakan tentang layanan dan legalitas CV Al-Fatih Pratama."
          questions={FAQS}
          value={open}
          onValueChange={handleOpenChange}
          contact={
            <FaqContact
              title="Masih ada pertanyaan?"
              action={
                <ArrowLink href="/kontak" variant="on-light">
                  HUBUNGI KAMI
                </ArrowLink>
              }
            >
              Tim kami siap membantu kebutuhan dokumentasi dan keteknikan pertambangan Anda.
            </FaqContact>
          }
        />
      </div>
    </Section>
  );
}
