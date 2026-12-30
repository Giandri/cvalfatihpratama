# TASKS — Website Company Profile CV Al-Fatih Pratama

> **Untuk pelaksana (agen):** kerjakan berurutan, satu task per commit. Sebelum mulai baca `PRD.md` dan `AGENTS.md`. Centang task di **Peta Progres** hanya setelah langkah **Selesai jika** terbukti.

**Goal:** Website company profile CV Al-Fatih Pratama — beranda satu halaman gulir beranimasi sesuai desain Figma awal (`docs/images/Al fatih pratama- Desktop.png`) + halaman detail — memakai data kanonik PDF, Next.js 16 statis.

**Arsitektur:** Next.js App Router statis (semua rute SSG). Konten di `src/content/*.ts` (Lampiran A = data, Lampiran B = copy beranda); komponen presentasional di `src/components/`; UI memakai shadcn/ui (Radix) + lucide-react; animasi framer-motion + Lenis hanya di komponen klien lewat `MotionProvider`, `Reveal`, dan section beranimasi.

**Tech stack:** Next.js 16.5.3, React 19.3.1, TypeScript strict, Tailwind CSS v4 (`@tailwindcss/turbopack`), shadcn/ui (preset `radix-nova`: radix-ui, lucide-react, class-variance-authority, embla-carousel-react, tw-animate-css, `cn`, `shadcn`), `framer-motion`, `lenis`, `next/font/google` (Inter), `next/image`.

**Spec:** `PRD.md` (konten kanonik Lampiran A & B; token & gerak §7–§8; batasan legal §9; konfirmasi pemilik §10).

## Global Constraints

- Versi terkunci: `next@16.5.3`, `react@19.3.1`, `react-dom@19.3.1`, `tailwindcss@4.3.3`. Jangan upgrade/turunkan.
- Baca `node_modules/next/dist/docs/` sebelum memakai API Next yang belum familiar. `next.config.ts` sudah berisi `cacheComponents: true`, `partialPrefetching: true`, `experimental.agentFeedback: true`, aturan loader CSS turbopack — **jangan diubah**.
- Dependensi hanya stack yang sudah terpasang: `framer-motion`, `lenis`, shadcn/ui (`radix-ui`, `lucide-react`, `class-variance-authority`, `embla-carousel-react`, `tw-animate-css`, `cn`, `shadcn`). Tanpa GSAP, AOS, framer lama, UI kit lain, form library.
- Komponen shadcn (`src/components/ui/button.tsx`, `card.tsx`, `sheet.tsx`, `carousel.tsx`) jangan dihapus; `cn` diimpor dari `@/lib/utils`.
- Tanpa backend/API route/form/CMS/auth. Kontak = tautan `tel:`, `wa.me`, `mailto:`, LinkedIn.
- Wajib `next/font/google` dan `next/image`; tidak ada `<link>` font eksternal atau `<img>` mentah.
- Token warna/font/radius/teks di `@theme` `src/app/globals.css`; komponen memakai kelas token, bukan hex ad-hoc.
- Palet desain (diselaraskan dengan logo): `mint #90CB35` (lime logo), `mint-light #E3F2CC`, `blue #112530` (navy logo), `ink #112530`, `paper #EFEEE9`, `white #FFFFFF`, `stone #E1E0DB`, `muted #5F5F5F`. Kontras PRD §7.1 wajib (putih di atas mint dilarang).
- Konten: beranda = copy Lampiran B; detail = data Lampiran A. Dilarang mengarang. Dilarang memakai aset/logo/teks descycle (logo "DEscycle", foto stok). Dilarang menampilkan 8 halaman lampiran legal (halaman fisik PDF 15–22) dan **PDF 22 halaman lengkap dilarang masuk `public/`**.
- Path aset di data = URL root-relative `/assets/...` (bukan `public/assets/...`).
- Gerak: `prefers-reduced-motion: reduce` mematikan animasi (`MotionConfig reducedMotion="user"`, Lenis tidak dibuat, counter langsung final); konten terlihat tanpa JS (`<noscript>` memaksa `[data-reveal]` terlihat); tanpa scroll-jacking; tanpa pin > 1 layar; animasi memakai `whileInView` `once: true` / `useInView` dan bersih otomatis saat unmount.
- Bahasa UI Indonesia. Slogan "Bring Smart Solutions" dan istilah teknis tetap Inggris.
- Rute v1: `/`, `/tentang`, `/visi-misi`, `/layanan`, `/tenaga-ahli`, `/klien`, `/legalitas`, `/kontak`, `not-found`. `/dokumentasi` ditunda (PRD §10 #5).
- Definisi selesai tiap task: `npm run typecheck` lulus + `npm run build` lulus (kecuali task yang menyatakan lain).

## Review Focus (kegagalan yang paling mungkin terjadi)

1. **Placeholder descycle terbawa** — desain awal masih memakai logo "DEscycle" & foto stok (e-waste, pekerja pabrik, gulungan logam, server, panel surya). Pastikan diganti wordmark/placeholder netral; jangan pernah tampil di build.
2. **Data pribadi bocor** — PDF 22 halaman (lampiran legal hal. fisik 15–22) tidak boleh disalin ke `public/`; tombol unduh hanya bila `company.contact.pdf` berisi PDF publik tanpa lampiran.
3. **Navigasi bolak-balik antar rute** — `cacheComponents` memakai `<Activity>` + StrictMode efek ganda; ScrollTrigger ganda/yatim membuat konten hilang atau animasi berulang. T5, T6, T26.
4. **Reduced motion / JS gagal** — `opacity: 0` di CSS awal membuat konten tak terlihat.
5. **Layar 360px** — judul besar, header pill, carousel legalitas, nama klien panjang → overflow horizontal.
6. **Desain yang ada hanya beranda desktop** — jangan mengarang komponen yang bertentangan dengan desain; halaman detail & mobile memakai pola komponen yang sama (Section, SectionHeading, ArrowLink, PageIntro).

---
## Peta Progres

**Fase 0 — Persiapan & data**
- [x] T1 — Inventaris desain & aset (`docs/design-notes.md`, `public/assets/`)
- [x] T2 — Isi konten kanonik (`src/content/*.ts`)
- [x] T3 — Pasang dependensi UI & gerak (shadcn/ui, `framer-motion`, `lenis`), skrip `typecheck`

**Fase 1 — Fondasi**
- [x] T4 — Token & base style (`src/app/globals.css`)
- [x] T5 — Lapisan gerak: `MotionProvider` (Lenis + `MotionConfig`)
- [x] T6 — Primitif gerak: `Reveal`, `StatCounter`
- [x] T7 — Primitif UI: `Section`, `SectionHeading`, `ArrowLink`, `PageIntro`
- [x] T8 — `SiteHeader` (pill nav + menu mobile) & `SiteFooter`
- [x] T9 — Root layout: font, `lang="id"`, metadata, skip-link, provider, shell
- [x] T10 — `ServiceDrawer` (Layanan Kami)

**Fase 2 — Beranda**
- [x] T11 — Hero + `src/app/page.tsx`
- [x] T12 — Tentang Kami
- [x] T13 — Visi & Misi + statistik
- [x] T14 — Bidang Keahlian (4 kartu)
- [x] T15 — Layanan Kami (drawer + gambar)
- [x] T16 — Tenaga Ahli (3 kartu)
- [x] T17 — Legalitas Usaha (carousel kartu)
- [x] T18 — Rakit & verifikasi beranda

**Fase 3 — Halaman detail**
- [x] T19 — `/tentang`
- [x] T20 — `/visi-misi`
- [x] T21 — `/layanan`
- [x] T22 — `/tenaga-ahli`
- [x] T23 — `/klien`
- [x] T24 — `/legalitas`
- [x] T25 — `/kontak` + `not-found.tsx`

**Fase 4 — QA & penyelesaian**
- [ ] T26 — QA gerak & reduced motion
- [ ] T27 — QA responsif & tipografi 360/768/1024/1440
- [ ] T28 — QA aksesibilitas
- [x] T29 — SEO: metadata, sitemap 8 rute, robots, JSON-LD
- [ ] T30 — Verifikasi akhir & pemutakhiran dokumen
- [x] T31 — Transisi antar halaman: `PageTransition` + `TransitionLink` (tirai dua panel, ease-in-out)
- [x] T32 — Perbaikan scroll macet setelah navigasi (lenis CSS + `syncScroll` + `lenis.resize()`)
- [x] T33 — Hero: `DottedGlowBackground` (@aceternity) hanya di bagian bawah kartu hero
- [x] T34 — Font: `Outfit` (primer) + `IBM Plex Mono` (sekunder)
- [x] T35 — Pasang & pasang `agentation` (dev-only toolbar di layout)

---

## Fase 0 — Persiapan & Data

### T1 — Inventaris desain & aset
**Files:** baca `docs/images/Al fatih pratama- Desktop.png`; perbarui `docs/design-notes.md`; buat folder `public/assets/{brand,photos,experts,docs}/`.
**Depends on:** —

1. Verifikasi token di `docs/design-notes.md` terhadap gambar desain (sudah disampel: `mint #08DEAA`, `mint-light #B5F5E6`, `blue #013098`, `ink #000000`, `paper #EFEEE9`, `white #FFFFFF`, `stone #E1E0DB`, `muted #5F5F5F`). Catat bahwa desain awal hanya beranda desktop; halaman detail & mobile belum ada.
2. Buat placeholder netral berlabel di `public/assets/` untuk aset yang belum ada (mis. `photos/hero-placeholder.svg` bertuliskan "Foto hero belum tersedia", `experts/placeholder.svg`). **Jangan** memakai gambar stok descycle dan **jangan** memperbesar gambar PDF (±150 ppi) untuk area besar.
3. **Jangan** menyalin PDF 22 halaman ke `public/`. File `public/assets/docs/company-profile-cv-al-fatih.pdf` hanya dibuat bila pemilik menyediakan PDF publik tanpa lampiran legal; `contact.pdf` di data tetap `null` sampai itu ada.
4. Lengkapi checklist aset di `docs/design-notes.md`: logo (sementara wordmark teks "CV Al-Fatih Pratama"), hero, about, layanan ×2 (`layanan-dokumen`, `layanan-keteknikan`), 5 foto tenaga ahli.

**Selesai jika:** `docs/design-notes.md` memuat status desain, token, checklist aset; folder `public/assets/*` ada; tidak ada PDF lengkap di `public/`; tidak ada aset descycle.

### T2 — Isi konten kanonik
**Files:** buat `src/content/company.ts`, `services.ts`, `experts.ts`, `clients.ts`, `home.ts`, `nav.ts` sesuai tipe PRD §12.
**Depends on:** —

1. `company.ts`: A.1, A.2 (3 paragraf), A.3 (visi + 5 misi bernomor "01"–"05"), A.4 (5 legalitas dengan `id`: `akta-pendirian`, `akta-perubahan`, `nib`, `npwp`, `siujp`), A.8, kontak PRD §6 (email benar `cvalfatihpratama19@gmail.com`, `pdf: null`), `founded: "2018-02-27"`.
2. `services.ts`: 2 grup — `{ id: "dokumen-pertambangan", title: "Dokumen Pertambangan", image: "", items: [11 item A.5] }`, `{ id: "kegiatan-keteknikan", title: "Kegiatan Keteknikan", image: "", items: [9 item A.5] }`.
3. `experts.ts`: 5 objek `{ name, description, shortDescription, photo }` — `name` + `description` persis A.6; `shortDescription` = copy kartu beranda B.6 untuk 3 orang pertama (untuk 2 lainnya `""` → kartu memakai `description`); `photo: ""` (fallback komponen).
4. `clients.ts`: array 64 string persis A.7 (urutan PDF).
5. `home.ts`: objek `homeCopy` berisi seluruh string Lampiran B (B.1–B.8) — judul, paragraf, eyebrow, label tombol, teks kartu, label baris drawer, teks footer. Email footer memakai versi benar.
6. `nav.ts`: `navItems` label persis B.1 (`TENTANG`, `VISI & MISI`, `LAYANAN`, `TIM AHLI`, `KLIEN`, `LEGALITAS`) + href PRD §5; `navCta = { label: "HUBUNGI KAMI", href: "/kontak" }`.

**Selesai jika:** `npx tsc --noEmit` lulus; hitungan benar (2 grup 11+9, 5 tenaga ahli, 64 klien, 5 misi, 5 legalitas); tidak ada string "DEscycle" / "reallygreatsite".

### T3 — Pasang dependensi UI & gerak (ruling: shadcn/ui + framer-motion)
**Files:** `package.json`, `package-lock.json`, `components.json`, `src/lib/utils.ts`, `src/components/ui/*`.
**Depends on:** —

1. `npx shadcn@latest init -y -b radix -p nova --no-monorepo` (membuat `components.json`, `src/lib/utils.ts`, variabel CSS di `globals.css`; menambah paket shadcn/ui).
2. `npx shadcn@latest add button card sheet carousel -y`.
3. `npm install framer-motion lenis`.
4. Tambah skrip `"typecheck": "tsc --noEmit"` di `package.json`.

**Selesai jika:** `npm run typecheck` lulus; `components.json` + 4 komponen shadcn ada; dependencies hanya bertambah paket stack di atas (tanpa GSAP).

---

## Fase 1 — Fondasi

### T4 — Token & base style
**Files:** `src/app/globals.css`.
**Depends on:** T1, T3.

1. Hapus gaya create-next-app (dark-mode otomatis, Arial body); pertahankan `@import "tailwindcss";`.
2. `@theme`: warna PRD §7.1 (`mint`, `mint-light`, `blue`, `ink`, `paper`, `white`, `stone`, `muted`); radius (`--radius-card: 24px`, `--radius-control: 10px`); token tipografi `clamp()` — `--text-hero` (±56–64px desktop), `--text-h2` (±40–48px), `--text-body: 1rem` (16px), `--text-eyebrow` (±12px); `--font-sans` dari variabel font layout (T9).
3. Base: `body` latar `paper`, teks `ink`, font sans; `html { scroll-behavior: auto }` (smooth hanya lewat Lenis); `::selection`; `:focus-visible` outline 2px kontras; heading memakai font sans weight 400–500.
4. `@media (prefers-reduced-motion: reduce)`: matikan `animation`, `transition`, `scroll-behavior` (tanpa menyembunyikan konten).

**Selesai jika:** tidak ada hex hard-coded di luar `@theme`; `npm run build` lulus.

### T5 — Lapisan gerak (MotionProvider)
**Files:** buat `src/components/layout/motion-provider.tsx`.
**Depends on:** T3.

1. `MotionProvider` (`"use client"`, props `{ children: React.ReactNode }`, dibungkus `<MotionConfig reducedMotion="user">`).
2. Di `useEffect`: jika `window.matchMedia("(prefers-reduced-motion: reduce)").matches` → jangan buat Lenis.
3. Selain itu: `new Lenis({ autoRaf: true })`; cleanup `lenis.destroy()`.
4. Jangan `preventDefault` scroll; jangan matikan scrollbar.

**Selesai jika:** dengan reduced motion tidak ada Lenis (`<html>` tanpa kelas `lenis`); navigasi bolak-balik tidak menumpuk instance Lenis.

### T6 — Primitif gerak
**Files:** buat `src/components/motion/reveal.tsx`, `stat-counter.tsx`.
**Depends on:** T5.

1. `Reveal({ children, className, delay = 0, y = 24 })` (`"use client"`): `motion.div` dengan `data-reveal`, `initial={{ opacity: 0, y }}`, `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, amount: 0.2, margin: "0px 0px -8% 0px" }}`, 0.7s ease `[0.22,1,0.36,1]`; konten terbaca tanpa JS lewat `<noscript>` di layout.
2. `StatCounter({ value, label?, suffix = "" })`: angka final tampil di markup; jika bukan reduced motion → `animate(0, value, { duration: 1.2, onUpdate })` saat `useInView` (`once: true`) pertama kali; `aria-label` berisi teks final (mis. "64+"); `useReducedMotion()` dari framer-motion.

**Selesai jika:** tanpa JS kedua komponen menampilkan konten; reduced motion langsung final.

### T7 — Primitif UI
**Files:** buat `src/components/ui/section.tsx`, `section-heading.tsx`, `arrow-link.tsx`, `page-intro.tsx`.
**Depends on:** T4, T6.

1. `Section({ theme = "white", id, className, children })`: `<section>` kartu lebar `rounded-[var(--radius-card)]`, tema `white | mint | ink | paper` (PRD §7.3), celah antar-section 8–16px, padding dalam `px-5 md:px-10 lg:px-12`, `py-16 md:py-20 lg:py-24`, isi `max-w-[1320px] mx-auto`.
2. `SectionHeading({ eyebrow, title, tone = "dark" })`: eyebrow uppercase kecil dengan letter-spacing; `<h2>` besar (token `--text-h2`), sentence case, weight 400–500; `tone` `dark` (teks ink, untuk latar terang) / `light` (teks putih, untuk latar ink; di atas mint wajib `dark`).
3. `ArrowLink({ href, children, variant = "on-light", external })`: label uppercase kotak sudut bulat + kotak panah 44×44 terpisah. `on-light` = label `mint` teks `ink` + panah kotak `ink` panah putih; `on-dark` = label `white` teks `ink` + panah kotak `mint` panah `ink`. Internal pakai `next/link`, eksternal `<a rel="noopener noreferrer">`. Hover: panah bergeser (CSS, hormati reduced motion).
4. `PageIntro({ eyebrow, title, children? })` (`"use client"`): `<h1>` halaman detail dalam kartu/section atas + animasi masuk judul (fade + slide-up, hormati reduced motion; konten terlihat tanpa JS).

**Selesai jika:** keempat komponen dipakai ulang; build lulus.

### T8 — Header & Footer
**Files:** buat `src/components/layout/site-header.tsx`, `site-footer.tsx`.
**Depends on:** T2, T7.

1. `SiteHeader` (`"use client"`): pill fixed atas (`top-4`, `z-50`), latar `ink`, teks putih, radius penuh, lebar maks ±1360px. Kiri: logo → `/` (pakai file `public/assets/brand/` bila ada; **sebelum ada: wordmark teks "CV Al-Fatih Pratama"**, bukan logo descycle). Tengah (`≥lg`): 6 `navItems` dengan `aria-current="page"` dari `usePathname()`. Kanan: `ArrowLink` `HUBUNGI KAMI` → `/kontak` varian `on-dark` + tombol menu (`lg:hidden`, `aria-expanded`, `aria-controls`).
2. Menu mobile (`< 1024px`): overlay layar penuh berisi 6 tautan + `HUBUNGI KAMI`; `Esc` menutup & mengembalikan fokus ke tombol menu; klik tautan menutup; fokus terlihat; latar belakang `inert`/tidak bisa di-tab (pakai `<dialog>` native atau `inert`).
3. Animasi slide-down pill saat load (hormati reduced motion).
4. `SiteFooter`: latar `paper`; tagline besar; 4 kolom `LAYANAN`, `PERUSAHAAN`, `INFORMASI`, `KONTAK` dengan tautan sesuai tabel PRD §5; baris bawah: alamat · tautan `LinkedIn: CV Al-Fatih Pratama` · `Bring Smart Solutions` · `© 2026 CV Al-Fatih Pratama`. Tanpa logo/teks descycle, tanpa "Strictly Confidential". Teks sekunder memakai `muted` atau lebih gelap (≥4.5:1).

**Selesai jika:** navigasi aktif benar di tiap rute; menu mobile bisa dioperasikan keyboard penuh; tidak ada logo "DEscycle"; build lulus.

### T9 — Root layout
**Files:** `src/app/layout.tsx`, `src/lib/site.ts`.
**Depends on:** T4, T5, T8.

1. Font via `next/font/google`: default `Inter` (weights 400/500) sesuai design-notes; ganti bila pemilik menyebut font Figma. Ekspos variabel untuk `@theme`.
2. `src/lib/site.ts`: `siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"`; `absoluteUrl(path: string)`.
3. `layout.tsx`: `<html lang="id">` + variabel font; `metadata` default (`title.template: "%s — CV Al-Fatih Pratama"`, `title.default`, `description`, `metadataBase`, `openGraph`, `icons`); `<body>`: skip-link "Lewati ke konten", `MotionProvider`, `SiteHeader`, `<main id="konten">{children}</main>`, `SiteFooter`. Pertahankan tipe `LayoutProps<"/">`.

**Selesai jika:** `npm run build` lulus; font termuat via next/font; skip-link berfungsi.

### T10 — ServiceDrawer
**Files:** buat `src/components/ui/service-drawer.tsx`.
**Depends on:** T2, T7.

1. Props `{ groups: ServiceGroup[]; links: { label: string; href: string }[] }` (`"use client"`).
2. Layout: kiri gambar aktif (rasio potret/lanskap tetap, `next/image`; bila `group.image === ""` → blok `stone` berlabel netral, tanpa gambar karangan); kanan daftar 4 baris: 2 grup layanan + 2 tautan (`Tenaga Ahli` → `/tenaga-ahli`, `Klien Kami` → `/klien`).
3. Baris grup = `<button aria-expanded aria-controls>`; hanya satu grup aktif (default grup pertama). Baris aktif: teks `ink` + garis bawah `blue` (animasi `scaleX` 0→1); baris non-aktif teks abu. Panel berisi daftar item bernomor (11 / 9) dari `group.items`; gambar kiri crossfade saat grup berganti; item stagger masuk (hormati reduced motion).
4. Baris tautan = `next/link` biasa (tanpa panel). Keyboard: Enter/Space membuka grup; Tab menjangkau semua baris.
5. Tanpa JS: baris tetap tampil; daftar lengkap selalu tersedia di `/layanan` (jangan andalkan drawer sebagai satu-satunya akses).

**Selesai jika:** bisa dioperasikan keyboard, `aria-expanded` benar, gambar berganti, tanpa animasi saat reduced motion, tanpa gambar karangan.

---

## Fase 2 — Beranda

Urutan section di `src/app/page.tsx`: Hero → Tentang → Visi & Misi → Bidang Keahlian → Layanan Kami → Tenaga Ahli → Legalitas Usaha (Footer di layout).

### T11 — Hero
**Files:** buat `src/components/home/hero.tsx`; ubah `src/app/page.tsx`.
**Depends on:** T6, T7, T9.

1. Section hero layar penuh (±90–100svh) dalam bingkai `paper` bersudut kartu: latar gambar `/assets/photos/hero.*` (`fill`, `priority`, `sizes="100vw"`) atau placeholder hero; overlay gradien gelap (≥50% di area teks); tanpa video.
2. Isi (copy B.1): `<h1>` "Solusi Cerdas untuk Masa Depan Pertambangan" (token `--text-hero`, putih); `ArrowLink` "JELAJAHI LAYANAN" → `/layanan` varian `on-dark`.
3. Gerak (`"use client"` atau komponen klien daun): latar scale 1.08→1 (1.6s) + parallax `yPercent` scrub ringan **hanya ≥ `md`**; judul reveal per baris (span per baris, stagger 0.07s); tombol fade setelah judul. Reduced motion: semua statis.
4. `page.tsx`: metadata beranda; render `<Hero />`.

**Selesai jika:** teks hero terbaca di atas gambar (overlay ada), LCP memakai gambar priority, tanpa overflow 360px, reduced motion statis.

### T12 — Tentang Kami
**Files:** buat `src/components/home/about-section.tsx`; ubah `src/app/page.tsx`.
**Depends on:** T6, T7, T11.

1. `Section` tema `white`: eyebrow `TENTANG KAMI`; heading B.2 (kiri, lebar ±55%); foto kanan (aset `photos/about.*` / placeholder netral, sudut bulat); paragraf B.2 di kiri bawah.
2. Reveal: heading & paragraf fade-up; foto clip/scale reveal (scale 1.06→1 + clip-path/opacity) saat masuk viewport; reduced motion statis.
3. Tambahkan ke `page.tsx` setelah Hero.

**Selesai jika:** copy persis B.2; layout 2 kolom desktop & menumpuk di mobile; tidak ada gambar descycle.

### T13 — Visi & Misi + statistik
**Files:** buat `src/components/home/vision-mission-section.tsx`; ubah `src/app/page.tsx`.
**Depends on:** T6, T7.

1. `Section` tema `mint`: teks semua `ink`; eyebrow `VISI & MISI`; heading B.3 kiri; paragraf B.3 kanan; dua baris statistik dengan garis pemisah atas–bawah.
2. Statistik: `2018` + label `Berdiri sejak 27 Februari 2018 di Pangkalpinang`; `64+` + label `Dipercaya oleh 64+ perusahaan pertambangan dan mitra industri` — nilai `64` diambil dari `clients.length`, `suffix="+"`, `2018` dari `company.founded`; pakai `StatCounter`.
3. Gerak: judul/paragraf reveal; garis pemisah `scaleX` 0→1; counter berjalan; reduced motion statis.
4. Tambahkan ke `page.tsx`.

**Selesai jika:** angka = `clients.length` (64) + "+"; teks hitam di atas mint (kontras ≥ 12:1); tidak ada putih di atas mint.

### T14 — Bidang Keahlian
**Files:** buat `src/components/home/expertise-section.tsx`; ubah `src/app/page.tsx`.
**Depends on:** T6, T7.

1. `Section` tema `ink`: eyebrow `BIDANG KEAHLIAN`; heading B.4 (putih); paragraf B.4 (putih); `ArrowLink` `LIHAT BIDANG KEAHLIAN` → `/layanan` varian `on-dark`.
2. 4 kartu `stone` (teks `ink`) berikon inline SVG + judul + deskripsi persis B.4: Dokumen Pertambangan, Pengeboran Eksplorasi, Pengeboran Geoteknik, Survey & Pemetaan.
3. Reveal judul/paragraf/tombol; kartu stagger masuk; hover kartu terangkat halus (CSS). Reduced motion statis.
4. Tambahkan ke `page.tsx`.

**Selesai jika:** 4 kartu & teks persis B.4; ikon inline SVG (tanpa library); build lulus.

### T15 — Layanan Kami
**Files:** buat `src/components/home/services-section.tsx`; ubah `src/app/page.tsx`.
**Depends on:** T10.

1. `Section` tema `white`: eyebrow `LAYANAN KAMI`; heading B.5 kiri; kanan: paragraf B.5 + `ArrowLink` `KONSULTASIKAN KEBUTUHAN ANDA` → `/kontak` varian `on-light`.
2. Bawah: gambar kiri (aset `photos/layanan-dokumen.*` / `layanan-keteknikan.*`, atau placeholder netral) + `ServiceDrawer` kanan dengan `groups = services` dan `links = [{ label: "Tenaga Ahli", href: "/tenaga-ahli" }, { label: "Klien Kami", href: "/klien" }]`.
3. Reveal judul; drawer animasi sesuai T10 (garis biru aktif memanjang, gambar crossfade, item stagger).
4. Tambahkan ke `page.tsx`.

**Selesai jika:** copy persis B.5; 2 grup drawer membuka 11 & 9 item; baris Tenaga Ahli/Klien Kami menaut ke rute benar.

### T16 — Tenaga Ahli
**Files:** buat `src/components/home/experts-section.tsx`, `src/components/ui/expert-card.tsx`; ubah `src/app/page.tsx`.
**Depends on:** T6, T7.

1. `ExpertCard({ expert, variant = "compact" | "full" })`: foto (`next/image`, rasio potret tetap, `sizes` benar; fallback blok inisial bila `photo === ""`), nama, deskripsi (`compact` pakai `shortDescription || description`; `full` pakai `description`); sudut bulat.
2. `experts-section`: `Section` `white`: eyebrow `TENAGA AHLI`; heading B.6 kiri; `ArrowLink` `KENALI TIM KAMI` → `/tenaga-ahli` varian `on-light` kanan; grid 3 kartu = `experts.slice(0, 3)` varian `compact` (copy B.6); reveal stagger; hover foto zoom 1.05 (CSS).
3. Tambahkan ke `page.tsx`.

**Selesai jika:** 3 kartu sesuai B.6; kartu ke-4 & ke-5 tidak tampil di beranda; fallback foto bekerja; tanpa overflow 360px.

### T17 — Legalitas Usaha
**Files:** buat `src/components/home/legality-section.tsx`, `src/components/ui/legal-card.tsx`, `src/components/ui/legal-carousel.tsx`; ubah `src/app/page.tsx`.
**Depends on:** T6, T7.

1. `LegalCard({ item })`: kartu `stone` (teks `ink`), radius kartu, eyebrow label (`AKTA PENDIRIAN`, …), isi utama (B.7: `No. 36, 27 Februari 2018 - Notaris Ari Wibawa, S.H., M.Kn` dst), garis bawah tipis, baris `LIHAT DETAIL` + kotak panah hitam → `/legalitas#<item.id>`. Seluruh kartu bisa diklik (satu tautan, bukan tautan ganda).
2. `LegalCarousel({ items })` (`"use client"`): daftar horizontal `overflow-x-auto snap-x` (sembunyikan scrollbar via CSS), tombol `‹` `›` (`aria-label` "Sebelumnya"/"Berikutnya") menggeser satu kartu (`scrollBy`); tombol nonaktif `mint-light` saat di ujung; `‹` nonaktif di awal. Keyboard & swipe jalan.
3. `legality-section`: `Section` `white`: eyebrow `LEGALITAS USAHA`; heading `Legalitas & Perizinan`; `LegalCarousel` dengan 5 item dari `company.legality`; reveal kartu stagger; hover panah kartu bergeser.
4. Tambahkan ke `page.tsx`.

**Selesai jika:** 5 kartu tampil; panah menggeser carousel dan status nonaktif benar; `LIHAT DETAIL` mengarah ke `/legalitas#<id>`; tidak ada data pengurus/pemegang saham.

### T18 — Rakit & verifikasi beranda
**Files:** `src/app/page.tsx` (final), metadata beranda.
**Depends on:** T11–T17.

1. Urutan section persis: Hero → Tentang → Visi & Misi → Bidang Keahlian → Layanan Kami → Tenaga Ahli → Legalitas Usaha.
2. `export const metadata` beranda (title, description).
3. `npm run typecheck && npm run build`; buka `/` di dev server, gulir penuh, cek console bersih; cek tidak ada teks "DEscycle", "reallygreatsite", atau gambar stok descycle.

**Selesai jika:** 7 section tampil berurutan, semua tautan sesuai tabel PRD §5, build lulus.

---

## Fase 3 — Halaman Detail

Semua halaman detail: Server Component, `PageIntro` di atas, section memakai `Section`/`SectionHeading` pola beranda, `export const metadata` masing-masing.

### T19 — `/tentang`
**Files:** buat `src/app/tentang/page.tsx`.
**Depends on:** T7, T9.

1. Metadata "Tentang Kami".
2. `PageIntro` (eyebrow `TENTANG KAMI`, judul B.2) → 3 paragraf A.2 (sorot "CV Al-Fatih Pratama") → tautan ke `/visi-misi` dan `/legalitas` (kartu/tautan).
3. Reveal konten; tanpa data legal lampiran.

**Selesai jika:** 3 paragraf A.2 utuh; tautan ke visi-misi & legalitas benar; build lulus.

### T20 — `/visi-misi`
**Files:** buat `src/app/visi-misi/page.tsx`.
**Depends on:** T6, T7.

1. Metadata "Visi & Misi".
2. `PageIntro` (eyebrow `VISI & MISI`, judul B.3) → kutipan Visi A.3 (`Section` mint) → 5 Misi bernomor 01–05 A.3 (stagger reveal) → statistik `2018` & `64+` (pakai `StatCounter`, data sama dengan beranda) → tautan `/kontak`.

**Selesai jika:** teks A.3 utuh (visi + 5 misi); angka konsisten dengan beranda.

### T21 — `/layanan`
**Files:** buat `src/app/layanan/page.tsx`.
**Depends on:** T7, T14.

1. Metadata "Layanan".
2. `PageIntro` (eyebrow `BIDANG KEAHLIAN`, judul B.4) → paragraf B.4 → 4 kartu pilar B.4 (reuse pola T14) → `id="dokumen-pertambangan"`: daftar bernomor 1–11 A.5 → `id="kegiatan-keteknikan"`: daftar bernomor 1–9 A.5 → `ArrowLink` ke `/kontak`.
3. Reveal per daftar; anchor bisa dituju dari footer (`/layanan#dokumen-pertambangan`, `/layanan#kegiatan-keteknikan`) — beri `scroll-mt` agar tidak tertutup header.

**Selesai jika:** 20 item tampil persis A.5; anchor dari footer mendarat di posisi benar.

### T22 — `/tenaga-ahli`
**Files:** buat `src/app/tenaga-ahli/page.tsx`.
**Depends on:** T16.

1. Metadata "Tenaga Ahli".
2. `PageIntro` (eyebrow `TENAGA AHLI`, judul B.6) → 5 blok profil dari `experts` memakai `ExpertCard` varian `full` (deskripsi A.6 lengkap, termasuk Mukram Belto Pratama & Evi Kristantina Utari) → `ArrowLink` ke `/kontak`.
3. Reveal stagger; fallback foto bekerja.

**Selesai jika:** 5 tenaga ahli lengkap persis A.6; tidak ada data karangan.

### T23 — `/klien`
**Files:** buat `src/app/klien/page.tsx`.
**Depends on:** T2.

1. Metadata "Klien".
2. `PageIntro` (eyebrow `KLIEN`, judul `Klien Kami` / `Dipercaya oleh 64+ perusahaan pertambangan dan mitra industri`) → grid 64 nama dari `clients` (rapi, `break-words`, tanpa logo karangan) → `ArrowLink` ke `/kontak`.
3. Reveal bertahap per kelompok (jangan 64 trigger terpisah).

**Selesai jika:** 64 nama tampil tanpa terpotong; tidak ada nama hilang.

### T24 — `/legalitas`
**Files:** buat `src/app/legalitas/page.tsx`.
**Depends on:** T17.

1. Metadata "Legalitas".
2. `PageIntro` (eyebrow `LEGALITAS USAHA`, judul `Legalitas & Perizinan`) → 5 blok legalitas (A.4 + B.7, pola kartu sama dengan beranda tetapi tanpa tautan `LIHAT DETAIL`) masing-masing dengan `id` (`akta-pendirian`, `akta-perubahan`, `nib`, `npwp`, `siujp`) agar anchor `#id` bekerja (`scroll-mt`) → `ArrowLink` ke `/kontak`.
3. **Dilarang** menampilkan lampiran NIB/IUJP/pengurus/pemegang saham.

**Selesai jika:** 5 kartu + anchor id benar; tidak ada data lampiran legal.

### T25 — `/kontak` + 404
**Files:** buat `src/app/kontak/page.tsx`, `src/app/not-found.tsx`.
**Depends on:** T7, T2.

1. `/kontak`: metadata "Kontak"; `PageIntro` (eyebrow `KONTAK`, judul `Siap Menjawab Tantangan`) → quote A.8 → kartu kontak (alamat, telepon, WhatsApp, email, LinkedIn) dengan tautan benar (`tel:+6282278008080`, `https://wa.me/6282278008080`, `mailto:cvalfatihpratama19@gmail.com`, LinkedIn) → tombol `Unduh Company Profile (PDF)` **hanya dirender bila `company.contact.pdf` tidak null** (`href={company.contact.pdf}`), selain itu tidak ada elemen/link apa pun.
2. `not-found.tsx`: judul 404, pesan singkat bahasa Indonesia, `ArrowLink` kembali ke `/`.

**Selesai jika:** tautan kontak benar; tombol PDF tidak dirender saat `pdf = null`; 404 tampil untuk rute tak dikenal.

---

## Fase 4 — QA & Penyelesaian

### T26 — QA gerak & reduced motion
**Files:** perbaikan pada komponen terkait; catatan di `docs/design-notes.md`.
**Depends on:** T11–T25.

1. Emulasi `prefers-reduced-motion: reduce` di DevTools, jelajahi semua rute: tidak ada Lenis/transform/counter berjalan; semua konten tampil; carousel legalitas tetap bisa digeser.
2. Nonaktifkan JS (blokir bundle): semua teks konten tetap terbaca (tidak ada `opacity: 0` permanen).
3. Navigasi bolak-balik beranda ↔ detail 5×: tidak ada error console, tidak ada elemen `[data-reveal]` yang tertinggal `opacity: 0` di viewport.
4. Gulir cepat sampai footer selalu mulus; tidak ada scroll-jacking; tidak ada pin > 1 layar.
5. Emulasi sentuh/mobile: parallax/scrub berat mati.

**Selesai jika:** kelima poin lolos; perbaikan & keputusan dicatat di `docs/design-notes.md`.

### T27 — QA responsif & tipografi
**Files:** perbaikan styling.
**Depends on:** T18, T25.

1. Uji lebar 360, 768, 1024, 1440 pada semua rute: `document.documentElement.scrollWidth <= window.innerWidth` (tanpa overflow horizontal).
2. Cek judul panjang, nama klien panjang, header pill (menu mobile < 1024px), drawer, statistik, carousel legalitas di 360px.
3. Tipografi: body ≥ 16px di desktop (≥ 16px juga di mobile; minimum 14px hanya eyebrow/meta), heading memakai token clamp, tidak ada teks terpotong.
4. Target sentuh tombol ≥ 44px.

**Selesai jika:** keempat lebar lolos di semua rute; tidak ada teks body < 16px.

### T28 — QA aksesibilitas
**Files:** perbaikan markup/komponen.
**Depends on:** T26, T27.

1. Keyboard: Tab dari atas → skip-link → header → konten → footer; fokus selalu terlihat; menu mobile `Esc` menutup; drawer Enter/Space; carousel panah bisa di-Tab.
2. Heading: satu `<h1>` per halaman, urutan heading logis; landmark lengkap (`header/nav/main/footer`).
3. Kontras sesuai PRD §7.1: tidak ada putih di atas mint; orange/lime tidak ada (palet lama sudah tidak dipakai); teks sekunder `muted` ≥ 4.5:1; teks di atas foto memakai overlay.
4. Alt: gambar bermakna punya alt deskriptif Indonesia; dekoratif `alt=""`; tombol ikon (menu, panah carousel) punya `aria-label`.
5. Tidak ada `aria-hidden` pada konten terlihat/fokusable.

**Selesai jika:** kelima poin lolos.

### T29 — SEO
**Files:** `src/app/sitemap.ts`, `src/app/robots.ts`, metadata tiap `page.tsx`, JSON-LD di `src/app/page.tsx` atau layout.
**Depends on:** T18–T25, `src/lib/site.ts`.

1. Metadata unik tiap rute (title via template + description 120–160 karakter).
2. `sitemap.ts`: 8 rute (`/`, `/tentang`, `/visi-misi`, `/layanan`, `/tenaga-ahli`, `/klien`, `/legalitas`, `/kontak`) dengan `siteUrl`; `robots.ts`: allow semua + sitemap.
3. JSON-LD `Organization` (name, url, address, telephone, email, foundingDate `2018-02-27`, sameAs LinkedIn) — sertakan `logo` **hanya bila** file logo asli ada di `public/assets/brand/`; tanpa logo, lewati field itu. Hanya data PRD.
4. OG image: lewati dan catat bila aset belum ada (jangan mengarang).

**Selesai jika:** `npm run build` lulus; `/sitemap.xml` dan `/robots.txt` memuat 8 rute dengan URL benar.

### T30 — Verifikasi akhir & dokumen
**Files:** `TASKS.md`; `docs/design-notes.md`.
**Depends on:** semua task.

1. Jalankan `npm run typecheck`, `npm run build`, `npm run start`; pastikan 8 rute + 404 merespons benar.
2. Cek cepat performa dari output build: first-load JS per rute wajar; tidak ada `<img>` mentah; hero `priority`; font via next/font. Uji browser matrix semampunya (Chrome; catat bila Safari/Firefox tidak teruji).
3. Cocokkan Kriteria Penerimaan PRD §13 satu per satu; catat bukti singkat.
4. Tandai semua kotak Peta Progres; tulis catatan keputusan (font, placeholder tersisa, hal yang menunggu pemilik) di `docs/design-notes.md`.
5. Commit pekerjaan (termasuk `TASKS.md` dan `AGENTS.md` bila berubah) tanpa mengubah blok terkelola Next.js.

**Selesai jika:** semua kotak PRD §13 terbukti; working tree bersih setelah commit.

---

## Catatan Pelaksanaan (30 Des 2026)

**Ruling — ganti stack gerak/UI ke shadcn/ui + framer-motion:** pemilik meminta shadcn/ui dan framer motion. GSAP dibatalkan; diganti `framer-motion` (`lenis` tetap untuk smooth scroll). Konsekuensi: `MotionProvider` = `MotionConfig reducedMotion="user"` + Lenis `autoRaf`; `Reveal`/`StatCounter`/drawer/carousel memakai framer-motion; `src/lib/gsap.ts` tidak dibuat. Biaya bila salah: kecil (belum ada kode GSAP).
**Ruling — preset shadcn `radix-nova`:** CLI menambah paket `cn` (dipakai komponen hasil generate) dan `shadcn` (import `shadcn/tailwind.css`); dipertahankan karena dipakai. `src/lib/utils.ts` = re-export `cn`.
**Ruling — halaman detail T19–T25 ikut dibuat:** dieksekusi sekaligus (bukan folder kosong) agar semua tautan berfungsi; memakai pola komponen beranda.
**Bukti verifikasi:**
- `npm run typecheck` → lulus. `npm run build` → lulus; 13 halaman statis (8 rute + 404 + robots + sitemap).
- `next start -p 3105`: semua rute 200, rute tak dikenal 404, `/sitemap.xml` & `/robots.txt` 200.
- Browser (agent-browser, 1440×900 & 390×844): tanpa overflow horizontal di 8 rute; 1 `<h1>` per halaman; drawer Layanan membuka 11/9 item; carousel legalitas bergeser & tombol nonaktif benar; menu mobile buka/tutup (`Esc`) berfungsi; reduced motion: Lenis nonaktif, konten terlihat, counter final.
**Sisa:** T26 (uji no-JS & navigasi bolak-balik 5×), T27 (uji 360/768/1024), T28 (audit aksesibilitas penuh), T30 (review & commit akhir).
**Placeholder yang menunggu pemilik:** logo, foto hero, foto tentang, foto layanan ×2, 5 foto tenaga ahli, PDF publik tanpa lampiran.

### T35 — Agentation toolbar (30 Des 2026)
- `npm install agentation -D` (v3.1.2) → `<Agentation endpoint="http://localhost:4747" appName="CV Al-Fatih Pratama" />` dirender di `src/app/layout.tsx` hanya saat `process.env.NODE_ENV === "development"` (tidak ikut tampil di build produksi). Endpoint bisa dioverride `NEXT_PUBLIC_AGENTATION_ENDPOINT` (default `http://localhost:4747`, server MCP agentation).

### T32–T34 — Perbaikan scroll, dotted glow hero, font (30 Des 2026)
- **T32 Scroll macet setelah navigasi:** Penyebab — `html` ber-`height:100%` + CSS Lenis tidak diimpor sehingga `ResizeObserver` Lenis tidak melihat perubahan tinggi konten; setelah pindah dari `/tentang` ke `/` posisi tidak di-reset (y≈400) dan wheel macet di ±594 (limit basi). Perbaikan: `import "lenis/dist/lenis.css"` di layout, singleton `src/lib/lenis.ts`, `PageTransition.syncScroll()` (reset ke atas untuk push tanpa hash + `lenis.resize()` di rAF; back/forward hanya resize). Bukti (Edge headless CDP): `/tentang` (y=382) → klik logo → `/` y=0, html height auto 6162px, wheel mencapai 5261/5262 (akhir halaman).
- **T33 Hero dotted glow:** `npx shadcn@latest add @aceternity/dotted-glow-background-demo-2` → `src/components/ui/dotted-glow-background.tsx`; demo dihapus. Hero membungkus komponen di `absolute inset-x-0 bottom-0 z-0 h-[52%]` dengan mask linear fade ke atas, warna dot/glow mint, `motion-reduce:hidden`. Bukti: `section canvas` ada, ukuran 1393×430 (52% tinggi hero 900px), terlihat hanya di bagian bawah pada screenshot.
- **T34 Font:** `Outfit` (`--font-outfit`, `--font-sans`/`--font-heading`) + `IBM Plex Mono` 400/500 (`--font-plex-mono`, `--font-mono`) via `next/font/google`; label kecil (eyebrow, tombol, nav, footer meta, nomor urut, label legalitas) diberi `font-mono`. Inter dihapus. Bukti: CSS build memuat `--font-outfit`/`--font-plex-mono`; `document.fonts.check` keduanya `true`; computed body/hero = `Outfit`, eyebrow = `IBM Plex Mono`.

### T31 — Transisi antar halaman (selesai 30 Des 2026, revisi liquid + logo)
- **Revisi 2 (pemilik: "liquid gelembung bulat menonjol reveal"):** filter `#liquid-curtain` kini goo (feGaussianBlur stdDeviation 14 → feColorMatrix alpha `22 -9` → feDisplacementMap scale 20, turbulence 0.006/0.011 anim 5s); tiap panel punya 6 `span` gelembung bulat (`rounded-full bg-ink`, menonjol ~45% dari tepi dalam) dianimasikan `@keyframes liquid-bubble` (scale 0.84↔1.16). Filter dipindah ke wrapper kedua panel agar gelembung menyatu (metaball). Bukti: screenshot reveal menampilkan bukaan berbentuk gelembung bulat.
- **Revisi 1 (pemilik: "lebih pelan, liquid jangan terlalu rame"):** durasi tirai `COVER_SECONDS 0.8`, `REVEAL_SECONDS 0.9`, `MIN_HOLD_MS 420`, `SAFETY_REVEAL_MS 4200`; logo fade-in `delay 0.42, duration 0.45`; filter ditenangkan.
- `src/components/layout/page-transition.tsx`: provider + overlay tirai 2 panel **sama-sama `ink`** (`data-panel="left"` / `"right"`, lebar 64%, `-left/-right-8%`, `-top/-bottom-8%` agar tepi tidak bocor saat didistorsi), efek **liquid** lewat SVG filter `#liquid-curtain`.
- `src/components/layout/transition-link.tsx`: wrapper `next/link` (forwardRef) yang memulai tirai untuk href internal beda path; klik termodifikasi, link eksternal, rute sama (hash/query), dan reduced motion dibiarkan ke perilaku bawaan.
- Logo transparan: `public/assets/brand/logo-icon.png` (512×512 PNG, latar putih `src/app/icon.jpeg` di-cutout via flood-fill + feather tepi) dan di-preload di layout.
- Semua link internal (`ArrowLink`, `SiteHeader`, `SiteFooter`, `LegalCard`, `ServiceDrawer`) memakai `TransitionLink`.
- Bukti (CDP Chrome headless 1440×900, sampler 60ms): klik nav `/` → `/tentang`: overlay muncul, panel berfilter `url("#liquid-curtain")`, menutup penuh (overlap ±181px) ~550ms, logo termuat (`naturalWidth>0`) dan tampil penuh ~611ms, pathname berubah saat tertutup, tirai membuka ~1206–1682ms, overlay lepas ~1682ms. Sebelum revisi juga terverifikasi: back browser, hash lintas halaman, dan reduced motion tanpa overlay.
