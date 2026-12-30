# PRD — Website Company Profile CV Al-Fatih Pratama

> Status: Draft v2 · 30 Desember 2026 (selaras dengan desain awal Figma di `docs/images/`)
> Dokumen terkait: `TASKS.md` (urutan pengerjaan), `AGENTS.md` (batasan agen), `docs/images/` (acuan visual — sudah ada 1 gambar desain awal), `docs/design-notes.md` (token & catatan), `docs/reference/` (PDF sumber + ekstrak teks).

## 1. Ringkasan

Website company profile CV Al-Fatih Pratama — perusahaan jasa pertambangan di Pangkalpinang (pengeboran eksplorasi & geoteknik serta penyusunan dokumen studi pertambangan) — sebagai pengganti PDF company profile untuk dikirim ke calon klien dan mitra.

- **Konten data** bersumber dari PDF *Company Profile CV Al-Fatih 2026* (22 halaman; salinan di `docs/reference/`).
- **Tampilan** mengacu desain Figma pemilik: `docs/images/Al fatih pratama- Desktop.png` (desain awal beranda desktop, 1 frame panjang). Desain adalah acuan visual tertinggi.
- **Pola gerak** mengikuti pola <https://www.descycle.com/> (smooth scroll Lenis, reveal saat scroll, statistik memanjang/berhitung, drawer dengan gambar berganti, kartu horizontal) — pola saja, bukan aset/logo/teks milik descycle.
- **Dua lapis:** Beranda satu halaman gulir panjang + halaman detail terpisah untuk konten lengkap.

## 2. Tujuan, Non-Goal, Anti-Goal

### Tujuan
1. Calon klien memahami layanan, legalitas, tenaga ahli, dan rekam jejak CV Al-Fatih Pratama dalam satu kali kunjungan.
2. Tampilan sesuai desain Figma pemilik (palet mint/hitam/paper, kartu sudut bulat, header pill) dengan animasi halus yang mendukung cerita.
3. Informasi lengkap tersedia di halaman detail (layanan 11+9, 5 tenaga ahli, 64 klien, 5 legalitas).
4. Situs statis cepat, responsif (mulai 360px), aksesibel (WCAG 2.2 AA), ramah SEO.
5. Konten mudah diubah lewat file data (`src/content/`), tanpa menyentuh komponen.

### Non-Goal (tidak dikerjakan di v1)
- CMS/admin, database, backend, form kontak, newsletter, auth, multi-bahasa.
- Menampilkan 8 halaman lampiran legal PDF (halaman fisik PDF 15–22) atau menyebarluaskannya ke publik.
- Blog/berita, katalog harga, dashboard klien, lightbox galeri, video hero produksi sendiri.
- Halaman `/dokumentasi` (tidak ada di desain awal; ditunda — lihat §10).

### Anti-Goal (dianggap gagal jika terjadi)
- Mengarang data: angka, testimoni, klaim, logo klien, caption foto, atau daftar proyek yang tidak ada di Lampiran A/B.
- Menampilkan data pribadi lampiran legal (NPWP pengurus, pemegang saham, tanda tangan elektronik) atau menaruh PDF 22 halaman lengkap di `public/`.
- Memakai placeholder descycle di produksi: logo "DEscycle" dan foto stok descycle (tampilan e-waste, pekerja pabrik, gulungan logam, server, panel surya).
- Animasi membuat konten tidak terbaca/tidak bisa diakses (scroll terkunci, konten tersembunyi permanen, `prefers-reduced-motion` diabaikan).
- Menyalin aset/logo/warna/teks milik descycle selain pola gerak.
- Halaman error, overflow horizontal di 360px, atau build gagal.

## 3. Audiens & Pesan Kunci

| Audiens | Kebutuhan |
|---|---|
| Pemilik IUP / perusahaan tambang (klien) | Bukti kompetensi: layanan, legalitas, tenaga ahli bersertifikat, klien yang dilayani |
| Mitra / kontraktor | Ringkasan cepat lingkup jasa dan kontak |
| Instansi / pemangku kepentingan | Legalitas dan kepatuhan (KEPMEN ESDM 182 K/30/MEM/2018, SMKP) |

Pesan kunci: **"Bring Smart Solutions"** — *"Solusi Cerdas untuk Masa Depan Pertambangan"* (judul hero di desain).

## 4. Sumber Acuan & Prioritas

1. `docs/images/` — desain Figma (acuan visual tertinggi). Saat ini: **desain awal beranda desktop** (`Al fatih pratama- Desktop.png`, 2991×12162). Belum ada: desain halaman detail, desain mobile, style guide/token terpisah.
2. `PRD.md` — kebutuhan produk, konten (Lampiran A = data PDF; Lampiran B = copy desain awal), aturan gerak & kontras.
3. `docs/reference/company-profile-cv-al-fatih-2026.pdf` + `company-profile-text.txt` — sumber data lengkap.
4. <https://www.descycle.com/> — referensi pola gerak/tata letak.

**Konvensi nomor halaman:** semua rujukan "halaman fisik PDF" memakai nomor file PDF 1–22; nomor tercetak PDF (001–013) = halaman fisik − 1. Contoh: "halaman fisik 7–9" = halaman tercetak 006–008.

## 5. Arsitektur Informasi & Navigasi

### Rute

| Rute | Isi | Status desain |
|---|---|---|
| `/` | Beranda satu halaman gulir: Hero → Tentang Kami → Visi & Misi (+ statistik) → Bidang Keahlian → Layanan Kami → Tenaga Ahli → Legalitas Usaha → Footer | Ada (desktop) |
| `/tentang` | Tentang Kami (3 paragraf A.2) + Visi & Misi (`#visi-misi`, A.3) + Tim Ahli 5 profil (`#tim-ahli`, A.6) + tautan ke Layanan & Legalitas | Belum didesain — pakai pola desain awal |
| `/visi-misi` | Redirect permanen → `/tentang#visi-misi` | Digabung ke `/tentang` |
| `/project` | Project & lingkup pekerjaan (6 kartu dari A.5) | Baru |
| `/galeri` | Galeri 20 foto dokumentasi (diekstrak dari PDF hal. fisik 10–13) | Baru |
| `/tenaga-ahli` | Redirect permanen → `/tentang#tim-ahli` | Digabung ke `/tentang` |
| `/layanan` | Bidang Keahlian lengkap: Dokumen Pertambangan (11) + Kegiatan Keteknikan (9) (A.5) | Belum didesain |
| `/tenaga-ahli` | 5 profil tenaga ahli (A.6); label nav "Tim Ahli" | Belum didesain |
| `/klien` | 64 nama klien (A.7) | Belum didesain |
| `/legalitas` | 5 kartu legalitas (A.4) — hanya ringkasan, tanpa lampiran | Belum didesain |
| `/kontak` | Alamat, telepon/WhatsApp, email, LinkedIn, unduh PDF (bila tersedia — §9) | Belum didesain |
| `not-found` | Halaman 404 dengan tautan kembali ke `/` | — |

### Navigasi (sesuai desain awal)
- **Navbar pill melayang** (fixed di atas, tetap terlihat saat scroll; latar hitam, teks putih): logo di kiri; menu tengah `TENTANG` → `/tentang`, `VISI & MISI` → `/visi-misi`, `LAYANAN` → `/layanan`, `TIM AHLI` → `/tenaga-ahli`, `KLIEN` → `/klien`, `LEGALITAS` → `/legalitas`; kanan tombol `HUBUNGI KAMI` (label putih + kotak panah mint) → `/kontak`.
- Mobile (`< 1024px`): pill berisi logo + tombol menu; overlay menu layar penuh berisi tautan yang sama + `HUBUNGI KAMI` (bisa ditutup `Esc`, fokus kembali ke tombol, `aria-expanded`).
- Item aktif ditandai (`aria-current="page"`). Logo mengarah ke `/`.
- **Footer** (latar `paper`): tagline besar + 4 kolom + baris bawah.
  - `LAYANAN`: Dokumen Pertambangan → `/layanan#dokumen-pertambangan`; Pengeboran Eksplorasi → `/layanan#kegiatan-keteknikan`; Pengeboran Geoteknik → `/layanan#kegiatan-keteknikan`; Survey & Pemetaan → `/layanan#kegiatan-keteknikan`; Kegiatan Keteknikan → `/layanan#kegiatan-keteknikan`.
  - `PERUSAHAAN`: Tentang Kami → `/tentang`; Visi & Misi → `/visi-misi`.
  - `INFORMASI`: Tenaga Ahli → `/tenaga-ahli`; Legalitas → `/legalitas`; Klien Kami → `/klien`; Kontak → `/kontak`.
  - `KONTAK`: telepon, email.
  - Baris bawah: alamat · `LinkedIn: CV Al-Fatih Pratama` (tautan) · `Bring Smart Solutions` · `© 2026 CV Al-Fatih Pratama`.

### Pemetaan tombol & tautan (desain awal)
| Elemen | Tujuan |
|---|---|
| Hero `JELAJAHI LAYANAN` | `/layanan` |
| `LIHAT BIDANG KEAHLIAN` | `/layanan` |
| `KONSULTASIKAN KEBUTUHAN ANDA` (Layanan Kami) | `/kontak` |
| `KENALI TIM KAMI` (Tenaga Ahli) | `/tenaga-ahli` |
| Kartu legalitas `LIHAT DETAIL` | `/legalitas#<id-kartu>` (mis. `#akta-pendirian`) |
| Baris drawer `Tenaga Ahli` / `Klien Kami` | `/tenaga-ahli` / `/klien` |
| Carousel legalitas `‹` `›` | menggeser daftar kartu (bukan navigasi rute) |

## 6. Kebutuhan Konten

- **Copy beranda** (eyebrow, judul, paragraf ringkas, label tombol, kartu, footer) = **Lampiran B** (disalin dari desain awal, sudah menggantikan ringkasan PDF).
- **Data lengkap halaman detail** = **Lampiran A** (dari PDF). Teks UI kecil yang belum ada di desain (mis. label halaman detail, aria-label) memakai bahasa Indonesia wajar.
- Aturan:
  - UI berbahasa Indonesia; istilah/sertifikasi (AMDAL, CP-ASM, POP, SMKP, dll.) dipertahankan; slogan "Bring Smart Solutions" tetap Inggris.
  - Footer "Strictly Confidential, For Recipient Only" dari PDF **tidak** dipakai di web.
  - Tidak ada teks karangan di luar Lampiran A/B.
  - Email di footer desain `cvalfathipratama19@gmail.com` **salah ketik** — pakai email benar `cvalfatihpratama19@gmail.com` (A.1, §10).

### Beranda — urutan section (sesuai desain awal)
1. **Hero** — latar foto tambang penuh (foto pemilik; desain masih placeholder), overlay gelap; judul "Solusi Cerdas untuk Masa Depan Pertambangan"; tombol `JELAJAHI LAYANAN` + panah; (label kecil opsional tidak ada di desain).
2. **Tentang Kami** — kartu putih: eyebrow `TENTANG KAMI`; judul kiri; foto kanan; paragraf ringkas kiri bawah.
3. **Visi & Misi** — section mint: eyebrow `VISI & MISI`; judul kiri; paragraf visi + 01–05 misi kanan; dua baris statistik dengan garis pemisah: `2018` ("Berdiri sejak 27 Februari 2018 di Pangkalpinang") dan `64+` ("Dipercaya oleh 64+ perusahaan pertambangan dan mitra industri").
4. **Bidang Keahlian** — section hitam: eyebrow `BIDANG KEAHLIAN`; judul; paragraf; tombol `LIHAT BIDANG KEAHLIAN`; 4 kartu `stone` berikon: Dokumen Pertambangan, Pengeboran Eksplorasi, Pengeboran Geoteknik, Survey & Pemetaan (teks B.4).
5. **Layanan Kami** — kartu putih: eyebrow `LAYANAN KAMI`; judul kiri; paragraf + tombol mint `KONSULTASIKAN KEBUTUHAN ANDA` kanan; di bawah: gambar kiri (berganti sesuai baris aktif) + daftar 4 baris di kanan: `Dokumen Pertambangan` (aktif, garis biru), `Kegiatan Keteknikan`, `Tenaga Ahli`, `Klien Kami`. Baris 1–2 membuka daftar item A.5 (11 / 9) + ganti gambar; baris 3–4 tautan ke `/tenaga-ahli` dan `/klien`.
6. **Tenaga Ahli** — kartu putih: eyebrow `TENAGA AHLI`; judul; tombol `KENALI TIM KAMI` kanan; 3 kartu (foto, nama, deskripsi singkat B.6) = 3 tenaga ahli pertama A.6.
7. **Legalitas Usaha** — kartu putih: eyebrow `LEGALITAS USAHA`; judul `Legalitas & Perizinan`; tombol panah `‹` `›` kanan atas; carousel horizontal 5 kartu `stone` (A.4; teks kartu B.7) dengan garis bawah + `LIHAT DETAIL` + kotak panah hitam.
8. **Footer** — lihat §5.

### Halaman detail
- **`/tentang`**: judul halaman (copy B.2) → 3 paragraf A.2 → tautan ke `/visi-misi` & `/legalitas`.
- **`/visi-misi`**: judul B.3 → Visi (A.3, kutipan) → 5 Misi bernomor 01–05 (A.3) → statistik 2018 & 64+.
- **`/layanan`**: judul B.4 → 4 kartu pilar (B.4) → `#dokumen-pertambangan` daftar 1–11 (A.5) → `#kegiatan-keteknikan` daftar 1–9 (A.5) → tombol ke `/kontak`.
- **`/tenaga-ahli`**: judul B.6 → 5 profil lengkap A.6 (foto, nama, deskripsi) → tombol ke `/kontak`.
- **`/klien`**: judul + 64 nama (A.7) dalam grid rapi → tombol ke `/kontak`.
- **`/legalitas`**: judul `Legalitas & Perizinan` → 5 kartu/blok legalitas (A.4 + B.7) dengan anchor `id` → tombol ke `/kontak`. Tanpa data pengurus/pemegang saham/lampiran.
- **`/kontak`**: judul + quote penutup A.8 → kartu kontak §6 → tombol WhatsApp, Email, LinkedIn → tombol `Unduh Company Profile (PDF)` **hanya bila** file publik tersedia (§9).

### Kontak resmi (tunggal, dari `src/content/company.ts`)
| Field | Nilai |
|---|---|
| Alamat | Greenland, Ruko Emeral Square E.S. 23, Selindung, Pangkalpinang (alamat cover; alamat NIB tidak dipakai — §10) |
| Telepon | +62 822-7800-8080 → `tel:+6282278008080` |
| WhatsApp | `https://wa.me/6282278008080` (asumsi nomor sama — §10) |
| Email | `cvalfatihpratama19@gmail.com` |
| LinkedIn | `https://www.linkedin.com/company/cv-al-fatih-pratama` (perlu konfirmasi — §10) |
| PDF unduhan | `/assets/docs/company-profile-cv-al-fatih.pdf` — **hanya versi publik tanpa lampiran legal**; bila belum ada, tombol tidak ditampilkan (§9) |

**Konvensi path aset di data:** semua path di `src/content/*.ts` adalah URL root-relative mulai `/assets/...` (bukan `public/assets/...`).

## 7. Arah Desain (dari desain awal Figma)

### 7.1 Palet (disampel dari `Al fatih pratama- Desktop.png`)
| Token | Hex | Pemakaian di desain |
|---|---|---|
| `mint` | `#90CB35` | Lime dari logo: Section Visi & Misi, tombol aksen, kotak panah, nav aktif |
| `mint-light` | `#E3F2CC` | Tombol panah nonaktif carousel |
| `blue` | `#112530` | Navy dari logo: garis bawah baris aktif drawer Layanan, focus ring |
| `ink` | `#112530` | Navy dari logo: teks utama, navbar, section Bidang Keahlian, kotak panah hitam |
| `paper` | `#EFEEE9` | Kanvas halaman & latar footer |
| `white` | `#FFFFFF` | Kartu section |
| `stone` | `#E1E0DB` | Kartu Bidang Keahlian & kartu Legalitas |
| `muted` | `#5F5F5F` | Teks sekunder (baris bawah footer); pengganti abu desain agar lolos kontras |

**Aturan kontras (wajib):**
- Di atas `mint`: hanya teks `ink` (≈8:1). **Putih di atas mint dilarang** (≈1.95:1).
- `mint` jangan untuk teks di atas putih/paper (≈1.95:1); `mint` hanya latar/tombol dengan teks `ink`.
- `blue` di atas putih boleh untuk teks (≈11:1) dan garis aksen.
- `stone`/`white`/`paper`: teks `ink`; teks sekunder pakai `muted` atau lebih gelap (≥4.5:1).
- `mint-light` dekoratif/tombol nonaktif saja, bukan teks.
- Di atas foto: wajib overlay gelap (gradien hitam ≥ 50% di area teks) agar teks putih ≥ 4.5:1.
- Semua teks normal ≥ 4.5:1; teks besar (≥24px) & komponen UI ≥ 3:1.

### 7.2 Tipografi
- **Font utama (primary): `Outfit`** (Fontshare/Google Fonts via `next/font/google`, variable `--font-outfit`) — heading, paragraf, body, nama, judul kartu.
- **Font sekunder (secondary): `IBM Plex Mono`** (weight 400/500, variable `--font-plex-mono`) — eyebrow/label kecil, label tombol (`ArrowLink`), nav desktop, judul kolom & baris bawah footer, label kartu legalitas + `LIHAT DETAIL`, nomor urut daftar (misi/layanan/klien/drawer), label 404.
- Mapping Tailwind (`@theme inline`): `--font-sans: var(--font-outfit)`, `--font-heading: var(--font-outfit)`, `--font-mono: var(--font-plex-mono)`.
- Heading weight 400–500 (bukan bold). Ukuran: judul hero ±56–64px; judul section ±40–48px; body 16px; eyebrow ±12px uppercase tracking 0.1em; tombol ±13px uppercase.
- Skala cair `clamp()` di token tipografi (`@theme`): `--text-hero`, `--text-h2`, `--text-body`, `--text-eyebrow`. Body tidak boleh < 16px pada desktop; minimum 14px hanya untuk eyebrow/meta.
- `next/font/google` saja (tanpa `<link>` eksternal).

### 7.3 Bentuk, tata letak, tema section
- Kanvas `paper`; tiap section = kartu lebar bersudut bulat (`radius 24px`), celah antar-section ±16px; padding dalam ±48px desktop / 20–24px mobile; konten maks ±1280–1360px.
- **Peta tema beranda:** Hero = foto penuh dalam bingkai `paper`; Tentang = `white`; Visi & Misi = `mint`; Bidang Keahlian = `ink`; Layanan Kami = `white`; Tenaga Ahli = `white`; Legalitas = `white`; Footer = `paper`.
- Header: pill `ink` (radius penuh), fixed atas, lebar maks ±1360px.
- Tombol aksi = kotak sudut bulat kecil (≈8–10px) berisi label uppercase + kotak panah terpisah (≈44×44px, radius ≈8–10px): varian `on-dark` (label putih + panah mint), `on-light` (label mint + panah ink). Bukan pil.
- Kartu: `stone` untuk kartu Bidang Keahlian & Legalitas; `white` untuk kartu section; foto bersudut bulat ≈12–16px.
- Baris drawer Layanan: teks besar; baris aktif `ink` + garis bawah `blue`; baris non-aktif abu; gambar kiri berganti.

### 7.4 Komponen bersama
`SiteHeader`, `SiteFooter`, `Section`, `SectionHeading` (eyebrow + judul), `ArrowLink` (tombol label + panah), `PageIntro` (judul halaman detail + reveal), `Reveal`, `StatCounter`, `ServiceDrawer`, `ExpertCard`, `LegalCarousel`, `LegalCard`.

## 8. Spesifikasi Gerak (Motion)

Prinsip: animasi **menjelaskan urutan**, tidak mengunci scroll dan tidak menunda bacaan. Semua animasi berjalan di klien setelah hidrasi.

### 8.1 Teknologi
- `framer-motion` untuk reveal (`whileInView`), stagger, counter (`animate`/`useInView`), transisi drawer/panel, dan parallax ringan (`useScroll`/`useTransform`); `MotionConfig reducedMotion="user"`.
- `lenis` (`autoRaf: true`) untuk smooth scroll; tidak dibuat saat `prefers-reduced-motion: reduce`.
- Komponen UI: **shadcn/ui** (Radix + Tailwind, preset Nova/Radix) — Button, Card, Sheet, Carousel (Embla) — di `src/components/ui/` + ikon `lucide-react`. Komponen hasil generate shadcn jangan dihapus.
- Tidak ada library animasi lain.

### 8.2 Tabel animasi
| Section | Animasi | Mobile / reduced-motion |
|---|---|---|
| Global | Smooth scroll Lenis; navbar pill slide-down saat load; judul halaman detail masuk (`PageIntro`): fade + slide-up; **transisi antar halaman**: tirai terbelah dua — **kedua panel sama-sama `ink`** dengan efek **liquid gelembung** (SVG filter: `feGaussianBlur` + `feColorMatrix` goo threshold, + `feTurbulence`/`feDisplacementMap` halus scale 20; 6 gelembung bulat per panel di tepi dalam yang membesar-mengecil `liquid-bubble`) menutup layar 0.8s → logo `/assets/brand/logo-icon.png` (PNG transparan) muncul di tengah (tahan min. 420ms) → membuka 0.9s, easing `[0.76, 0, 0.24, 1]` (ease-in-out). Berlaku untuk link internal (`TransitionLink`), tombol back/forward browser, safety 4.2s | Reduced motion: navigasi instan tanpa tirai; overlay `pointer-events-none` `aria-hidden` |
| Hero | Latar zoom-out pelan (scale 1.08→1) + parallax `yPercent` ringan saat scroll; judul reveal per baris (slide-up + fade, stagger 0.07s); tombol muncul setelah judul | Tanpa parallax; konten langsung tampil |
| Tentang Kami | Judul & paragraf reveal fade-up; foto reveal clip/scale (scale 1.06→1 + clip-path/opacity) | Tampil langsung |
| Visi & Misi | Judul & paragraf reveal; garis pemisah statistik memanjang (`scaleX` 0→1); angka `2018` dan `64+` hitung naik (1.2s, sekali) | Angka langsung final, garis penuh |
| Bidang Keahlian | Judul, paragraf, tombol reveal; 4 kartu stagger saat masuk; hover kartu terangkat halus (CSS) | Tanpa hover-dependent info |
| Layanan Kami | Baris drawer stagger masuk; garis biru baris aktif memanjang (`scaleX`); gambar kiri crossfade saat baris berganti; isi daftar item stagger | Ganti gambar instan; tanpa animasi |
| Tenaga Ahli | 3 kartu stagger reveal; hover foto zoom 1.05 (CSS) | Tampil langsung |
| Legalitas | Kartu stagger reveal saat masuk; carousel digeser tombol `‹` `›` / swipe (scroll-snap); panah nonaktif `mint-light`; hover panah kartu bergeser | Tanpa animasi; carousel tetap bisa digulir |
| Footer | Tagline & kolom fade-up halus saat masuk viewport | Tampil langsung |

### 8.3 Aturan wajib gerak
1. **Konten terlihat tanpa JS.** Jangan set `opacity: 0` di CSS awal. Sembunyikan sementara hanya oleh JS setelah hidrasi lalu animasikan; bila JS gagal konten tetap terbaca.
2. **`prefers-reduced-motion: reduce`**: matikan Lenis, tween, scroll-linked, counter (langsung final), dan transform; carousel tetap fungsional. Wajib diuji.
3. **Tanpa scroll-jacking**: jangan `preventDefault` wheel/touch, jangan kunci scroll, jangan pin > 1 layar; scroll selalu maju normal sampai footer.
4. **Bersih-bersih**: animasi framer-motion memakai `whileInView` `once: true` + `data-reveal`; tidak ada listener/observer yatim saat unmount/route change (`cacheComponents` memakai `<Activity>` + StrictMode efek ganda). Tanpa JS, `<noscript>` memaksa `[data-reveal]` terlihat (`opacity:1; transform:none`).
5. **Mobile**: matikan scrub/parallax berat (`gsap.matchMedia`); hanya reveal ringan.
6. **Hover bukan satu-satunya pembawa informasi**; teks bisa diseleksi; animasi tidak menutupi tombol/tautan.
7. Durasi acuan: reveal 0.6–0.9s `power2.out`; stagger 0.06–0.08s; counter 1.2s.

## 9. Privasi & Batas Konten Legal

- **Dilarang** menampilkan, menyalin, atau melampirkan isi 8 halaman lampiran legal PDF (halaman fisik 15–22): NIB + lampiran KBLI, IUJP + lampiran persyaratan, data teknis izin, susunan pengurus & pemegang saham (NPWP pengurus, persentase saham), klasifikasi bidang usaha, tanda tangan elektronik.
- PDF lengkap 22 halaman **hanya** berada di `docs/reference/` (tidak di-serve). **Jangan menyalinnya ke `public/`.**
- Tombol unduh PDF di web hanya muncul bila pemilik menyediakan **PDF publik tanpa lampiran** (halaman profil saja) di `public/assets/docs/company-profile-cv-al-fatih.pdf`. Sampai file itu ada, tombol tidak ditampilkan (link tidak dirender).
- Yang boleh tampil: ringkasan Legalitas 5 baris (A.4) dalam bentuk kartu/tabel.
- Tanpa form/backend; tidak ada data pengunjung yang dikumpulkan.

## 10. Perlu Konfirmasi Pemilik (default aman dipakai sementara)

| # | Hal | Default bila belum dijawab |
|---|---|---|
| 1 | Desain Figma masih **tahap awal**: hanya beranda desktop. Halaman detail & mobile belum ada | Halaman detail mengikuti pola beranda (Section/SectionHeading/ArrowLink); mobile memakai penyesuaian wajar |
| 2 | Placeholder di desain: logo "DEscycle" (navbar & footer) dan semua foto stok descycle (e-waste, pekerja pabrik, gulungan logam, server, panel surya) | Ganti dengan aset pemilik; sementara wordmark teks "CV Al-Fatih Pratama" + placeholder berlabel. **Jangan pakai aset descycle.** |
| 3 | Aset resolusi tinggi: logo (SVG/PNG ≥512px), foto hero, foto Tentang, foto Layanan (2), 5 foto tenaga ahli. Gambar di PDF hanya ±150 ppi (±400px) | Placeholder netral berlabel; jangan perbesar gambar PDF untuk area besar |
| 4 | Nama font desain (Figma) | `Inter` (Google Fonts); ganti bila disebut |
| 5 | Nav desain tidak memuat **Dokumentasi** & **Kontak** di daftar menu (Kontak lewat tombol `HUBUNGI KAMI`). `/dokumentasi` belum ada desainnya | Ikuti desain: `/dokumentasi` ditunda (tidak dibuat di v1). Bila ingin, tambahkan section/halaman + foto |
| 6 | Email footer desain salah ketik `cvalfathipratama19@gmail.com` | Pakai email benar `cvalfatihpratama19@gmail.com` |
| 7 | Angka "64+" (PDF mendaftar 64 nama klien) & `15+ tahun` (dari PDF) | Pertahankan copy desain ("64+"); angka dihitung dari `clients.length` (64) + suffix `+` |
| 8 | Turunan legalitas kartu 4–5 (NPWP, SIUJP) tidak terlihat penuh di desain | NPWP: `85.840.025.2-304.000`; SIUJP: `No. 28092100503070001 — 5 Oktober 2022` |
| 9 | Email di PDF vs desain, URL LinkedIn (desain footer hanya "LinkedIn: CV Al-Fatih Pratama") | `https://www.linkedin.com/company/cv-al-fatih-pratama` |
| 10 | Alamat: cover "Greenland, Ruko Emeral Square E.S. 23, Selindung, Pangkalpinang" vs NIB "Jl. Tanjung Bunga No. 06, Sinar Bulan, Bukitintan" | Alamat cover |
| 11 | Ejaan nama yang patut dicek: "PT Xinrun Sukses Internasiona", "PT Walie Tampas Citratama", "PT Puncak Makur Lestari", "CV Agung Sangun Jaya", "PT Perkasa Parama Biliton" | Tulis persis Lampiran A |
| 12 | Tombol unduh PDF: PDF 22 halaman memuat lampiran legal | Hanya tampil bila ada PDF publik tanpa lampiran di `public/assets/docs/`; selain itu tombol disembunyikan |
| 13 | Nomor WhatsApp = +62 822-7800-8080? | `wa.me/6282278008080` |
| 14 | Baris drawer `Tenaga Ahli` & `Klien Kami` (di desain seragam dengan baris layanan) | Diperlakukan sebagai tautan ke `/tenaga-ahli` & `/klien` |
| 15 | Domain produksi untuk sitemap/metadata | `NEXT_PUBLIC_SITE_URL`, fallback `http://localhost:3000` |

## 11. Kebutuhan Non-Fungsional

### Performa
- Semua rute statis (SSG); tanpa data fetch runtime.
- `next/image` untuk semua gambar (hero `priority`, sisanya lazy); `next/font` untuk font.
- Animasi hanya di komponen klien yang membutuhkannya (`MotionProvider`, `Reveal`, section beranimasi, drawer, carousel); `page.tsx` tetap Server Component.
- Target: CLS < 0.1, LCP < 2.5s di 4G, JS awal rute beranda wajar (framer-motion + Lenis + Embla).

### Aksesibilitas (WCAG 2.2 AA)
- Skip-link; landmark `<header> <nav> <main> <footer>`; satu `<h1>` per halaman; urutan heading benar.
- Fokus keyboard terlihat; menu mobile & drawer bisa dioperasikan keyboard; `Esc` menutup menu.
- Alt text deskriptif bahasa Indonesia; dekoratif `alt=""`.
- Kontras §7.1; status aktif `aria-current="page"`.

### SEO
- Metadata unik per halaman (`title`, `description`, Open Graph, `lang="id"`).
- `app/sitemap.ts` (8 rute), `app/robots.ts`, JSON-LD `Organization` (tanpa field `logo` bila aset logo belum ada).
- Heading semantik; gambar ber-alt.

### Responsif & Kompatibilitas
- Mobile-first; uji 360px, 768px, 1024px, 1440px. Tanpa overflow horizontal di 360px.
- Browser: 2 versi terakhir Chrome, Safari (iOS), Firefox, Edge.

### Maintainability
- Konten di `src/content/*.ts`; komponen tanpa teks konten.
- Token di `@theme` `src/app/globals.css`; tanpa hex ad-hoc di komponen.

## 12. Struktur Kode & Model Data

```text
src/
  app/
    layout.tsx            # font, lang="id", metadata, skip-link, header, footer, MotionProvider
    page.tsx              # Beranda (Hero → Tentang → Visi & Misi → Bidang Keahlian → Layanan → Tenaga Ahli → Legalitas)
    tentang/page.tsx
    visi-misi/page.tsx
    layanan/page.tsx
    tenaga-ahli/page.tsx
    klien/page.tsx
    legalitas/page.tsx
    kontak/page.tsx
    not-found.tsx
    sitemap.ts
    robots.ts
    globals.css           # @theme token + base
  components/
    layout/site-header.tsx, site-footer.tsx, motion-provider.tsx
    motion/reveal.tsx, stat-counter.tsx
    ui/  # shadcn: button.tsx, card.tsx, sheet.tsx, carousel.tsx (generate CLI)
         # proyek: section.tsx, section-heading.tsx, arrow-link.tsx, page-intro.tsx,
         #         page-container.tsx, service-drawer.tsx, expert-card.tsx,
         #         legal-card.tsx, legal-carousel.tsx
    home/hero.tsx, about-section.tsx, vision-mission-section.tsx, expertise-section.tsx, services-section.tsx, experts-section.tsx, legality-section.tsx
  content/
    company.ts, services.ts, experts.ts, clients.ts, home.ts, nav.ts
  lib/
    utils.ts (cn dari paket "cn"), site.ts
components.json           # konfigurasi shadcn/ui (radix-nova)
public/assets/
  brand/, photos/, experts/, docs/
docs/
  images/                 # desain Figma (acuan visual, tidak di-serve)
  reference/              # PDF sumber + ekstrak teks (tidak di-serve)
```

Tipe data:
```ts
// company.ts
export type LegalItem = { id: string; label: string; value: string; note?: string; cardText: string };
export type Company = {
  name: string; shortName: string; tagline: string; founded: string; // "2018-02-27"
  about: string[]; vision: string; missions: { number: string; text: string }[];
  legality: LegalItem[]; coverQuote: string;
  closing: { title: string; quote: string };
  contact: { address: string; phone: string; phoneHref: string; whatsapp: string; email: string; linkedin: string; pdf: string | null };
};
// services.ts
export type ServiceGroup = { id: string; title: string; image: string; items: string[] }; // image: URL "/assets/..." atau ""
// experts.ts
export type Expert = { name: string; cardName?: string; description: string; shortDescription?: string; photo: string };
// home.ts
export const homeCopy: Record<string, string>; // seluruh string Lampiran B
// clients.ts
export const clients: string[];
// nav.ts
export type NavItem = { href: string; label: string };
```
ID legalitas: `akta-pendirian`, `akta-perubahan`, `nib`, `npwp`, `siujp`. `contact.pdf = null` sampai PDF publik tersedia.

## 13. Kriteria Penerimaan (Definition of Done v1)

- [ ] `npm run typecheck` dan `npm run build` lulus tanpa error.
- [ ] Semua 8 rute §5 + 404 dapat dibuka; navbar & footer sesuai desain; item aktif benar; `/dokumentasi` tidak dibuat (ditunda).
- [ ] Beranda memuat 7 section sesuai urutan §6 + footer; semua tautan/tombol sesuai tabel §5.
- [ ] Copy beranda sesuai Lampiran B; data halaman detail sesuai Lampiran A (11+9 layanan, 5 tenaga ahli, 64 klien, 5 legalitas, 5 misi); email benar `cvalfatihpratama19@gmail.com`.
- [ ] Tidak ada aset/logo/foto descycle, tidak ada teks "DEscycle", tidak ada `www.reallygreatsite.com`, tidak ada isi lampiran legal, tidak ada PDF 22 halaman di `public/`.
- [ ] Setiap section beranda beranimasi sesuai §8 dan mati total saat `prefers-reduced-motion: reduce`; konten terbaca tanpa JS; carousel legalitas berfungsi.
- [ ] Token & komponen mengikuti §7 (mint/hitam/paper, kartu sudut bulat, header pill, tombol label + kotak panah); kontras teks sesuai §7.1.
- [ ] Uji 360/768/1024/1440 tanpa overflow horizontal; menu mobile bisa ditutup `Esc`; body ≥16px desktop.
- [ ] Aksesibilitas: skip-link, fokus terlihat, heading benar, alt lengkap.
- [ ] SEO: metadata unik 8 halaman, sitemap 8 rute, robots, JSON-LD.
- [ ] `TASKS.md` dicentang dan keputusan dicatat di `docs/design-notes.md`.

---

## Lampiran A — Data Konten Kanonik (PDF)

### A.1 Identitas
- Nama: **CV Al-Fatih Pratama** (bukan "CV ALF-FATIH PRATAMA")
- Berdiri: 27 Februari 2018
- Slogan: **Bring Smart Solutions**
- Quote cover: *"Solusi Cerdas untuk Masa Depan Pertambangan: Konsultasi Handal, Efisiensi Maksimal, dan Keberlanjutan Optimal bagi Pertumbuhan Bisnis dan Lingkungan Anda."*
- Alamat: Greenland, Ruko Emeral Square E.S. 23, Selindung, Pangkalpinang
- Telepon: +62 822-7800-8080 · Email: cvalfatihpratama19@gmail.com

### A.2 Tentang Kami (3 paragraf, halaman fisik PDF 2)
1. Didirikan pada tanggal 27 Februari 2018, **CV Al-Fatih Pratama** adalah perusahaan yang bergerak di bidang Jasa Pertambangan dengan spesialisasi pengeboran (eksplorasi dan geoteknik), serta penyusunan dokumen-dokumen studi di bidang pertambangan (Eksplorasi, Studi Kelayakan, Rencana Reklamasi, dll).
2. CV Al-Fatih Pratama sangat mendukung program pemerintah dalam penerapan kaidah pertambangan yang baik dan benar sebagaimana diamanatkan dalam KEPMEN ESDM No. 182 K/30/MEM/2018 serta penerapan Sistem Manajemen Keselamatan Pertambangan.
3. Dengan landasan itu CV Al-Fatih Pratama hadir dengan didukung tenaga ahli yang kompeten dan bersertifikasi guna membantu para pelaku usaha pertambangan dalam pemenuhan kewajiban dokumentasi pertambangan maupun keteknikan.

### A.3 Visi & Misi (halaman fisik PDF 3)
**Visi:** "Menjadi penyedia jasa pertambangan yang terpercaya dan terkemuka dengan menerapkan keselamatan pertambangan pada seluruh kegiatannya."

**Misi:**
- 01 — Membangun sumber daya manusia yang tangguh, unggul, dan bermartabat.
- 02 — Mengoptimalkan produk dan jasa dengan keunggulan operasional.
- 03 — Menghasilkan keuntungan yang berkelanjutan bagi para pemegang saham.
- 04 — Memberikan nilai tambah pelayanan kepada pelanggan.
- 05 — Membangun karakter dan kompetensi sumber daya manusia.

### A.4 Legalitas (halaman fisik PDF 4)
| id | Label | Nilai | Catatan |
|---|---|---|---|
| `akta-pendirian` | AKTA PENDIRIAN | No. 36, Tanggal 27 Februari 2018 | Notaris: Ari Wibawa, S.H., M.Kn |
| `akta-perubahan` | AKTA PERUBAHAN | No. 01, Tanggal 04 Desember 2025 | Notaris: Hoiril Masuli, S.H., M.Kn |
| `nib` | NIB | 2809210050307 | |
| `npwp` | NPWP | 85.840.025.2-304.000 | |
| `siujp` | SIUJP | No. 28092100503070001 | 5 Oktober 2022 |

### A.5 Bidang Keahlian (halaman fisik PDF 5)
**Dokumen Pertambangan (`dokumen-pertambangan`, 11):**
1. Dokumen Eksplorasi
2. Pelaporan Hasil Eksplorasi
3. Dokumen Rencana Reklamasi
4. Dokumen Rencana Pasca Tambang
5. Dokumen Studi Kelayakan
6. Laporan Estimasi Sumberdaya dan Cadangan Mineral
7. Audit Sistem Manajemen Keselamatan Pertambangan
8. Penyusunan Dokumen Lingkungan (AMDAL/ UKL-UPL)
9. Penyusunan Laporan Pelaksanaan RKL-RPL
10. Internal Reports Management
11. Management of Reports to the Government

**Kegiatan Keteknikan (`kegiatan-keteknikan`, 9):**
1. Pengeboran Eksplorasi
2. Pengeboran Geoteknik dan Penyusunan Laporan
3. Pemasangan Tanda Batas IUP dan Pelaporan
4. Survey Topografi dan Batimetri
5. Survey dan Pemetaan
6. Survey Geofisika (Geomagnet dan Geolistrik)
7. Pengeboran Air Tanah dan Perizinannya
8. Reklamasi darat (Penataan Lahan, Penanaman, Perawatan)
9. Reklamasi laut (Pembuatan media, penenggelaman, pemantauan, pemeliharaan)

### A.6 Tenaga Ahli (halaman fisik PDF 6, 5 orang)
1. **Ir. ADE KELANA RISFRIADY, S.T., M.K.M., IPM.** — Ketua Tim Penyusun Dokumen Analisis Mengenai Dampak Lingkungan (AMDAL) yang tersertifikasi Kementerian Lingkungan Hidup.
2. **OTHMAR YASIN, S.T., CP-ASM** — Competent Person (BNSP) Kategori Ahli Permodelan & Estimasi Sumberdaya Mineral (CP ASM) pengalaman lebih dari 15 tahun.
3. **ZULKIFLI BS, S.T., IPM., CP-ACM** — Competent Person (BNSP) Kategori Ahli Estimasi Cadangan Mineral (CP ACM) dengan pengalaman lebih dari 15 tahun.
4. **MUKRAM BELTO PRATAMA, S.T.** — Mine Engineer dengan sertifikasi POP, ISMKP, POPAL berpengalaman dalam pembuatan RKAB, pengambilan dan pengolahan data drone, manajemen keselamatan tambang selama lebih dari 5 tahun.
5. **EVI KRISTANTINA UTARI, S.T., CP-ASM** — Competent Person (BNSP) Kategori Ahli Permodelan & Estimasi Sumberdaya Mineral (CP ASM) pengalaman lebih dari 15 tahun.

### A.7 Klien (halaman fisik PDF 7–9; tercetak 006–008; 64 nama)
**Halaman fisik 7 (28):** PT Timah (Persero) Tbk (Mitra Reklamasi); CV Harapan Muda Perkasa; CV Harapan Muda; PT Sejahtera Logindo Alam; PT Babel Surya Alam Lestari; PT Sarana Marindo; PT Wijaya Mandiri Teknik Kreasi; PT Putera Sarana Shakti; CV Bangka Timah Makmur; PT Sumber Alam Timah Jaya; PT Hasil Alam Sukses Pratama; PT Putra Maju Kamex; PT Sumber Alam Antarnusa; PT Sriyudi Alam Perkasa; PT Xinrun Sukses Internasiona; PT Kaolindo Sakti Perkasa; PT Kaolin Belitung Utama; PT Mitra Persada Resources; PT Walie Tampas Citratama; PT Mitra Sukses Globalindo; PT Cipta Persada Mulia; PT Timah Investasi Mineral; PT Arya Prima Sentosa; PT Asiapasifik Aristama Entebe; PT Nippindo Kaolin Abadi; PT Alter Abadi; CV Harapan Rejeki Bungsu; PT Synergy Maju Bersama.

**Halaman fisik 8 (27):** CV Dua Satu; PT Aneka Kaoline Utama; CV Karya Mulya; PT Tambang Jaya Indah; PT Sukma Cipta Rejeki; CV Sarana Suka Prima; PT Parit Mujur Sejahtera; CV Agung Sangun Jaya; CV Ikhwah; PT Menara Cipta Mulia; PT Anugrah Mitra Graha; PT AlamKarya Sejahtera; PT Perkasa Parama Biliton; PT Perkasa Parama Borneo; PT Alfa Bintang Ikan; PT Bukit Hijau Pangkalan Baru; PT Mitra Alam Resources; PT Mulia Sukses Makmur; PT Puncak Makur Lestari; CV Puncak Lestari; CV Venus Inti Permata; PT Mutiara Prima Sejahtera; PT Fortuna Tunas Mulya; PT Bumi Hero Perkasa 7; PT Bumi Hero Perkasa 3; PT Bumi Hero Perkasa 1; PT Bumi Hero Perkasa.

**Halaman fisik 9 (9):** PT Trimitra Bangka Utama; PT Bangka Tin Industry; PT Lautan Sarana Mandiri; PT Rajawali Nindya Persada; PT Jelajah Marindo Persada; PT Silika Utama Sejahtera; PT PP Presisi; PT Prima Zircon Mineral; PT Dragon Fly Mineral Industry.

### A.8 Penutup (halaman fisik PDF 14)
- Judul: **SIAP MENJAWAB TANTANGAN**
- Quote: *"Percayakan kebutuhan Anda pada kami, mitra profesional tepercaya yang berkomitmen memberikan solusi terbaik untuk kesuksesan Anda."*

### A.9 Catatan pembersihan teks dari PDF (lengkap)
- "dokumen dokumen" → "dokumen-dokumen"; "studi-studi" → "studi"; "serta serta" → "serta".
- "Rekalamasi" → "Reklamasi"; "bersertifikatsi" → "bersertifikasi"; "CV. Al-Fatih Pratama" → "CV Al-Fatih Pratama".
- "CV ALF-FATIH PRATAMA" (cover) → "CV Al-Fatih Pratama".
- Placeholder "www.reallygreatsite.com" tidak dipakai.
- Nama klien & tenaga ahli **tidak** diubah (lihat §10 untuk yang perlu dikonfirmasi).

---

## Lampiran B — Copy Desain Awal (Figma, 30 Des 2026)

Disalin persis dari `docs/images/Al fatih pratama- Desktop.png`. Teks ini dipakai untuk beranda; judul yang sama dipakai di halaman detail terkait. Kesalahan ketik yang disengaja dipertahankan di sini sebagai catatan desain; yang dipakai di web adalah koreksi yang disebut di §6/§10 (email).

### B.1 Navigasi & Hero
- Menu: `TENTANG` · `VISI & MISI` · `LAYANAN` · `TIM AHLI` · `KLIEN` · `LEGALITAS`
- Tombol navbar: `HUBUNGI KAMI`
- Judul hero: `Solusi Cerdas untuk Masa Depan Pertambangan`
- Tombol hero: `JELAJAHI LAYANAN`

### B.2 Tentang Kami
- Eyebrow: `TENTANG KAMI`
- Judul: `Mitra terpercaya untuk pengeboran eksplorasi, geoteknik, dan dokumen pertambangan.`
- Paragraf: `Didirikan pada 27 Februari 2018, CV Al-Fatih Pratama adalah perusahaan jasa pertambangan yang berfokus pada pengeboran eksplorasi dan geoteknik serta penyusunan dokumen studi pertambangan. Kami mendukung penerapan kaidah pertambangan yang baik dan benar sesuai KEPMEN ESDM No. 182 K/30/MEM/2018 serta SMKP. Didukung tenaga ahli kompeten dan bersertifikasi, kami siap membantu pelaku usaha pertambangan memenuhi kewajiban dokumentasi dan keteknikan.`

### B.3 Visi & Misi
- Eyebrow: `VISI & MISI`
- Judul: `Pertambangan yang baik, aman, dan berkelanjutan`
- Paragraf: `Visi kami: menjadi penyedia jasa pertambangan yang terpercaya dan terkemuka dengan menerapkan keselamatan pertambangan pada seluruh kegiatannya. Misi kami: 01 Membangun sumber daya manusia yang tangguh, unggul, dan bermartabat; 02 Mengoptimalkan produk dan jasa dengan keunggulan operasional; 03 Menghasilkan keuntungan yang berkelanjutan bagi para pemegang saham; 04 Memberikan nilai tambah pelayanan kepada pelanggan; 05 Membangun karakter dan kompetensi sumber daya manusia.`
- Stat 1: label `Berdiri sejak 27 Februari 2018 di Pangkalpinang` — angka `2018`
- Stat 2: label `Dipercaya oleh 64+ perusahaan pertambangan dan mitra industri` — angka `64+`

### B.4 Bidang Keahlian
- Eyebrow: `BIDANG KEAHLIAN`
- Judul: `Dua pilar keahlian pertambangan`
- Paragraf: `CV Al-Fatih Pratama menghadirkan layanan dokumen pertambangan dan kegiatan keteknikan yang didukung tenaga ahli kompeten dan bersertifikasi.`
- Tombol: `LIHAT BIDANG KEAHLIAN`
- Kartu:
  1. `Dokumen Pertambangan` — `Dokumen eksplorasi, studi kelayakan, reklamasi, dan audit SMKP.`
  2. `Pengeboran Eksplorasi` — `Pengeboran eksplorasi untuk data sumberdaya mineral.`
  3. `Pengeboran Geoteknik` — `Pengeboran geoteknik dan laporan keteknikan akurat.`
  4. `Survey & Pemetaan` — `Survey topografi, batimetri, geofisika, dan tanda batas IUP.`

### B.5 Layanan Kami
- Eyebrow: `LAYANAN KAMI`
- Judul: `Layanan Dokumen & Keteknikan`
- Paragraf: `Kami menyediakan dua kelompok layanan utama: penyusunan dokumen pertambangan serta kegiatan keteknikan di lapangan. Didukung tenaga ahli yang kompeten dan bersertifikasi, kami membantu pelaku usaha pertambangan memenuhi kewajiban dokumentasi dan keteknikan sesuai kaidah pertambangan yang baik dan benar.`
- Tombol: `KONSULTASIKAN KEBUTUHAN ANDA`
- Baris drawer: `Dokumen Pertambangan` · `Kegiatan Keteknikan` · `Tenaga Ahli` · `Klien Kami`

### B.6 Tenaga Ahli
- Eyebrow: `TENAGA AHLI`
- Judul: `Didukung tenaga ahli kompeten dan bersertifikasi`
- Tombol: `KENALI TIM KAMI`
- Kartu (3 pertama, urut A.6):
  1. `Ir. Ade Kelana Risfriady` — `S.T., M.K.M., IPM. - Ketua Tim Penyusun AMDAL tersertifikasi Kementerian Lingkungan Hidup.`
  2. `Othmar Yasin, S.T.` — `CP-ASM - Competent Person (BNSP) Ahli Permodelan & Estimasi Sumberdaya Mineral, 15+ tahun.`
  3. `Zulkifli BS, S.T.` — `IPM., CP-ACM - Competent Person (BNSP) Ahli Estimasi Cadangan Mineral, 15+ tahun.`

### B.7 Legalitas Usaha
- Eyebrow: `LEGALITAS USAHA`
- Judul: `Legalitas & Perizinan`
- Kartu (label → isi):
  1. `AKTA PENDIRIAN` → `No. 36, 27 Februari 2018 - Notaris Ari Wibawa, S.H., M.Kn`
  2. `AKTA PERUBAHAN` → `No. 01, 04 Desember 2025 - Notaris Hoiril Masuli, S.H., M.Kn`
  3. `NIB` → `Nomor Induk Berusaha 2809210050307`
  4. `NPWP` → `85.840.025.2-304.000` (tidak terlihat di frame; disusun dari A.4)
  5. `SIUJP` → `No. 28092100503070001 - 5 Oktober 2022` (tidak terlihat di frame; disusun dari A.4)
- Aksi kartu: `LIHAT DETAIL` + panah

### B.8 Footer
- Tagline besar: `Solusi Cerdas untuk Masa Depan Pertambangan`
- Kolom `LAYANAN`: `Dokumen Pertambangan`, `Pengeboran Eksplorasi`, `Pengeboran Geoteknik`, `Survey & Pemetaan`, `Kegiatan Keteknikan`
- Kolom `PERUSAHAAN`: `Tentang Kami`, `Visi & Misi`
- Kolom `INFORMASI`: `Tenaga Ahli`, `Legalitas`, `Klien Kami`, `Kontak`
- Kolom `KONTAK`: `+62 822-7800-8080`, `cvalfathipratama19@gmail.com` (salah ketik; web memakai `cvalfatihpratama19@gmail.com`)
- Baris bawah: `Greenland, Ruko Emeral Square E.S. 23, Selindung, Pangkalpinang` · `LinkedIn: CV Al-Fatih Pratama` · `Bring Smart Solutions` · `© 2026 CV Al-Fatih Pratama`
- Catatan: logo di footer & navbar pada frame masih logo "DEscycle" (placeholder — wajib diganti).
