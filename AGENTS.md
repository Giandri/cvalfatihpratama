<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

# Aturan Proyek — Website Company Profile CV Al-Fatih Pratama

Aturan proyek di bagian ini wajib diikuti agen dan **tidak boleh dihapus tanpa izin pemilik**. Blok `nextjs-*` di atas dikelola `next dev` — jangan diedit manual.

## 1. Sumber kebenaran & urutan membaca

- `PRD.md` — kebutuhan produk, konten kanonik (Lampiran A = data PDF; Lampiran B = copy beranda dari desain awal), token warna, aturan gerak.
- `TASKS.md` — urutan pengerjaan; kerjakan task pertama yang belum dicentang.
- `docs/images/` — ekspor desain Figma (acuan visual tertinggi). Saat ini baru beranda desktop (`Al fatih pratama- Desktop.png`).
- `docs/reference/` — PDF sumber + ekstrak teks (tidak di-serve).
- `docs/design-notes.md` — token & keputusan visual yang sudah dicatat.
- Bila bentrok: `docs/images/` > `PRD.md` > teks PDF. Halaman detail & mobile belum didesain: ikuti pola komponen beranda (Section, SectionHeading, ArrowLink, PageIntro).
- Link internal wajib `TransitionLink` (`@/components/layout/transition-link`), bukan `next/link` langsung — agar transisi tirai `PageTransition` berjalan: dua panel **sama-sama `ink`** (64% lebar, overlap di tengah) dengan filter liquid `#liquid-curtain` (goo: blur + colorMatrix threshold, displacement halus, gelembung bulat menonjol di tepi dalam tiap panel via `@keyframes liquid-bubble`), tutup 0.8s → logo `public/assets/brand/logo-icon.png` di tengah (tahan min. 420ms) → buka 0.9s, easing `[0.76,0,0.24,1]`. Layout membungkus semuanya dengan `MotionProvider` → `PageTransition`. Jangan hapus `PageTransition`/`TransitionLink`; rute sama (hash/query), link eksternal, dan reduced motion tidak ditirai.

## 2. Alur kerja wajib

1. Baca PRD + task tujuan + cek `docs/images/` sebelum menulis kode.
2. Kerjakan satu task per commit; jangan melompati fase tanpa alasan.
3. Sebelum centang task: `npm run typecheck` dan `npm run build` lulus; untuk perubahan visual cek juga halaman di browser.
4. Centang kotak di Peta Progres `TASKS.md`; catat keputusan di `docs/design-notes.md`.
5. Temuan data yang meragukan → jangan diperbaiki sendiri; catat di PRD §10 (default aman sudah tersedia).
6. Jangan commit bila build gagal; jangan ubah riwayat git / force push.

## 3. Batasan teknis

- Next.js 16.5.3 (App Router) + React 19.3.1 + TypeScript strict + Tailwind v4. Baca `node_modules/next/dist/docs/` sebelum memakai API Next yang belum dipahami.
- `next.config.ts` memakai `experimental.agentFeedback: true` dan loader `@tailwindcss/turbopack`: jangan diubah/dihapus. `cacheComponents`/`partialPrefetching` **sengaja nonaktif** karena Cache Components belum didukung penuh di Cloudflare Workers (request bisa hang / error 1101); halaman tetap prerender statis. Jangan tambahkan `'use cache'`/`cacheLife`/`cacheTag` di `src/lib/content-cache.ts`.
- Jangan pakai `export const runtime`, `dynamic = "force-dynamic"`, atau API server (cookies/headers/searchParams) — semua halaman statis. Data hanya dari modul `src/content/`.
- Server Component secara default. `"use client"` hanya untuk komponen yang butuh state/efek/animasi (header, provider gerak, primitif motion, drawer, carousel, section beranimasi). `page.tsx` dan `layout.tsx` tetap Server Component.
- TypeScript strict: tanpa `any`, tanpa `@ts-ignore`; tipe konten di `src/content/` sesuai PRD §12. Path alias `@/*` → `src/*`.
- Path aset di `src/content/*.ts` = URL root-relative `/assets/...` (bukan `public/assets/...`).
- Dependensi UI/animasi proyek (dipilih pemilik): `framer-motion`, `lenis`, shadcn/ui (radix-ui, lucide-react, class-variance-authority, embla-carousel-react, tw-animate-css, paket `cn`, paket `shadcn`), terpasang lewat `components.json` (`style: radix-nova`). Dev-only: `agentation` (`devDependencies`) — toolbar `<Agentation endpoint="http://localhost:4747" appName="CV Al-Fatih Pratama" />` dirender di `layout.tsx` hanya saat `NODE_ENV === "development"`; endpoint bisa dioverride lewat `NEXT_PUBLIC_AGENTATION_ENDPOINT`. Jangan tampilkan di produksi. Jangan menambah library lain tanpa izin pemilik (tanpa GSAP, AOS, framer lama, UI kit lain, CMS client, form library).
- Komponen shadcn hasil CLI di `src/components/ui/` (`button.tsx`, `card.tsx`, `sheet.tsx`, `carousel.tsx`, `dotted-glow-background.tsx`) adalah milik proyek; boleh di-style ulang lewat `className`, jangan dihapus. Import `cn` dari `@/lib/utils`.
- Hero memakai `DottedGlowBackground` (registry `@aceternity`, file `src/components/ui/dotted-glow-background.tsx`) hanya di bagian bawah kartu hero (±52% tinggi, mask fade ke atas, `motion-reduce:hidden`). Jangan tampilkan penuh di seluruh hero.
- Scroll: `lenis/dist/lenis.css` wajib diimpor di layout; `MotionProvider` menyimpan instance Lenis di `src/lib/lenis.ts`; `PageTransition` memanggil `syncScroll` (reset ke atas untuk navigasi push tanpa hash + `lenis.resize()`) setiap pathname berubah. Jangan hapus — tanpa ini scroll macet setelah pindah halaman.
- Ikon = `lucide-react` (atau inline SVG bila perlu). Gambar = `next/image` dengan `width/height` atau `fill` + `sizes`; file di `public/assets/` (SVG placeholder pakai `unoptimized`). Font = `next/font/google`; tidak ada `<link>` eksternal.
- Tailwind v4: token di blok `@theme` `src/app/globals.css` (+ variabel shadcn di `:root`). Dilarang hex/ukuran ad-hoc di JSX bila token tersedia; dilarang membuat `tailwind.config.js` gaya v3.
- Tanpa backend, API route, database, form handler, auth, CMS. Kontak hanya tautan `tel:`, `https://wa.me/...`, `mailto:`, LinkedIn.
- Jangan upgrade/turunkan versi `next`, `react`, `react-dom`, `tailwindcss`; jangan sentuh `package-lock.json` selain lewat `npm install` paket yang diizinkan.
- Jangan menyalin aset, logo, teks, atau warna milik descycle; hanya pola tata letak & gerak.

## 4. Batasan konten & privasi

- **Dilarang** menampilkan isi 8 halaman lampiran legal PDF (halaman fisik PDF 15–22): NIB + lampiran KBLI, IUJP + lampiran, data teknis izin, susunan pengurus & pemegang saham, NPWP pengurus, klasifikasi bidang usaha, tanda tangan elektronik. Hanya ringkasan Legalitas 5 baris (PRD A.4).
- PDF lengkap 22 halaman hanya di `docs/reference/`; **jangan menyalinnya ke `public/`**. Tombol unduh PDF hanya dirender bila `company.contact.pdf` berisi PDF publik tanpa lampiran (default `null` → tombol tidak dirender).
- Dilarang memakai placeholder desain & template: logo "DEscycle", foto stok descycle (e-waste, pekerja pabrik, gulungan logam, server, panel surya), `www.reallygreatsite.com`, "CV ALF-FATIH PRATAMA", "Strictly Confidential, For Recipient Only".
- Dilarang menyalin aset, logo, atau teks milik descycle; warna diambil dari token desain Figma pemilik (PRD §7.1).
- Copy beranda = PRD Lampiran B; data halaman detail = PRD Lampiran A. Dilarang mengarang: angka/statistik, testimoni, klaim, logo klien, caption foto, portofolio.
- Email yang benar: `cvalfatihpratama19@gmail.com` (desain awal salah ketik `cvalfathipratama19@gmail.com` — jangan diikuti).
- Nama klien dan tenaga ahli ditulis persis PRD Lampiran A (termasuk ejaan yang menunggu konfirmasi). Jangan mengoreksi ejaan tanpa jawaban pemilik.
- Alamat & kontak hanya dari PRD §6 (alamat cover, bukan alamat NIB).
- Teks UI berbahasa Indonesia; "Bring Smart Solutions" dan istilah/sertifikasi teknis tetap apa adanya.
- Semua gambar bermakna wajib `alt` deskriptif bahasa Indonesia; dekoratif `alt=""`.
- Rute v1: `/`, `/tentang` (termasuk Visi & Misi `#visi-misi` dan Tim Ahli `#tim-ahli`), `/layanan`, `/klien`, `/project`, `/galeri`, `/legalitas`, `/kontak`, `not-found`; `/visi-misi` → redirect `/tentang#visi-misi`, `/tenaga-ahli` → redirect `/tentang#tim-ahli`. `/dokumentasi` digantikan `/galeri`.

## 5. Batasan desain & gerak

- Acuan visual: desain awal Figma di `docs/images/`; token PRD §7.1 (diselaraskan dengan logo `src/app/icon.jpeg`): `mint #90CB35` (lime logo), `mint-light #E3F2CC`, `blue #112530` (navy logo), `ink #112530`, `paper #EFEEE9`, `white`, `stone #E1E0DB`, `muted #5F5F5F`.
- Patuhi kontras: putih di atas `mint` dilarang (hanya teks `ink` di atas mint); `mint` bukan warna teks di atas putih/paper; `muted` ≥ 4.5:1; teks di atas foto wajib overlay gelap.
- Peta tema beranda: Hero = foto dalam bingkai paper; Tentang = white; Visi & Misi = mint; Bidang Keahlian = ink; Layanan Kami = white; Tenaga Ahli = white; Legalitas = white; Footer = paper.
- Header pill `ink` melayang; tombol aksi = label kotak sudut bulat + kotak panah terpisah (`ArrowLink`: `on-light` mint+ink, `on-dark` putih+mint); kartu `stone` untuk Bidang Keahlian & Legalitas; radius kartu 24px.
- Font utama `Outfit` + font sekunder `IBM Plex Mono` via `next/font/google` (variabel `--font-outfit`, `--font-plex-mono`). Label kecil/eyebrow/tombol/nav/meta memakai `font-mono`; heading/body memakai `font-sans` (Outfit).
- `prefers-reduced-motion: reduce` = semua animasi mati: `MotionProvider` tidak membuat Lenis, `MotionConfig reducedMotion="user"` aktif, `StatCounter` langsung final. Wajib diuji.
- Konten harus terbaca tanpa JS: jangan set `opacity: 0` di CSS awal; sembunyikan hanya lewat `initial` framer-motion; `<noscript>` di layout memaksa `[data-reveal]` dan turunannya `opacity:1; transform:none`.
- Tanpa scroll-jacking: jangan `preventDefault` wheel/touch, jangan kunci scroll, pin maksimum 1 layar, scroll selalu bisa mencapai footer.
- Animasi framer-motion memakai `whileInView` `once: true` (komponen `Reveal`) atau `useInView`; jangan bikin animasi yang bergantung pada GSAP/ScrollTrigger (tidak dipakai di proyek ini). Hindari cabang `useReducedMotion()` yang mengubah markup awal (risiko hydration mismatch) — andalkan `MotionConfig reducedMotion="user"`; `useReducedMotion` hanya untuk efek setelah mount.
- Carousel legalitas: tombol `‹` `›` bisa dioperasikan keyboard, nonaktif saat di ujung (warna `mint-light`), swipe tetap jalan; tanpa JS tetap bisa digulir horizontal.
- Hover bukan satu-satunya pembawa informasi. Teks harus bisa diseleksi. Animasi tidak boleh menutupi tombol/tautan.
- Z-index: header di atas konten; tidak ada elemen animasi yang menangkap klik.
- Tanpa overflow horizontal pada 360px.

## 6. Struktur file (jangan menyimpang tanpa alasan)

- Rute: `src/app/<rute>/page.tsx`; beranda `src/app/page.tsx`; 404 `src/app/not-found.tsx`; `sitemap.ts`, `robots.ts` di `src/app/`.
- Komponen: `src/components/layout/`, `motion/`, `ui/`, `home/` (nama file sesuai PRD §12).
- Konten: `src/content/*.ts` (satu-satunya sumber teks; komponen tidak menyimpan teks konten).
- Util: `src/lib/`.
- Aset publik: `public/assets/{brand,photos,experts,docs}/`.
- Referensi (tidak di-serve): `docs/images/`, `docs/reference/`.
- Jangan menghapus/menimpa file di `docs/` milik pemilik.

## 7. Definisi selesai (sebelum lapor selesai)

- `npm run typecheck` lulus, `npm run build` lulus.
- Rute yang diubah bisa dibuka tanpa error console; tanpa overflow horizontal 360px.
- Reduced motion & no-JS dicek bila menyentuh animasi.
- `TASKS.md` dicentang + catatan keputusan ditulis.
- Klaim selesai harus menyebut bukti (perintah yang dijalankan + hasil).
