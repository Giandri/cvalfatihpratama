# Design Notes — Website CV Al-Fatih Pratama

Catatan hidup untuk token visual, status aset, dan keputusan. Perbarui setiap task yang mengubah keputusan visual.

## Status desain Figma
- **30 Des 2026:** `docs/images/Al fatih pratama- Desktop.png` (2991×12162) = **desain awal beranda desktop** (satu frame panjang dari hero sampai footer).
- Belum ada: desain halaman detail (`/tentang`, `/visi-misi`, `/layanan`, `/tenaga-ahli`, `/klien`, `/legalitas`, `/kontak`), desain mobile, style guide/token terpisah, frame `Dokumentasi`.
- Desain awal masih memakai **placeholder descycle**: logo "DEscycle" (navbar & footer) dan foto stok descycle (e-waste hijau di hero, pekerja pabrik di Tentang, gulungan logam di Layanan, e-waste/server/solar di Tenaga Ahli). Semua wajib diganti aset pemilik.
- Catatan: desain memakai "VISI & MISI" dan "LEGALITAS" sebagai item nav terpisah, tanpa "Dokumentasi"/"Kontak" di menu (Kontak lewat tombol `HUBUNGI KAMI`). Halaman `/dokumentasi` ditunda (§10 #5).

## Token (disampel dari PNG desain)

| Token | Nilai | Pemakaian di desain |
|---|---|---|
| `mint` | `#90CB35` | Lime dari logo (`icon.jpeg`): Section Visi & Misi, tombol aksen, kotak panah |
| `mint-light` | `#E3F2CC` | Tombol panah nonaktif carousel legalitas |
| `blue` | `#112530` | Navy dari logo: garis bawah baris aktif drawer Layanan, focus ring |
| `ink` | `#112530` | Navy dari logo: teks utama, navbar, section Bidang Keahlian, tombol panah |
| `paper` | `#EFEEE9` | Kanvas halaman & latar footer |
| `white` | `#FFFFFF` | Kartu section |
| `stone` | `#E1E0DB` | Kartu Bidang Keahlian & kartu Legalitas |
| `muted` | `#5F5F5F` | Teks sekunder (pengganti abu desain agar lolos kontras) |

Kontras (dihitung):
- `ink` di atas `mint` ≈ 8.1:1 ✔ · **putih di atas `mint` ≈ 1.95:1 ✘ dilarang**.
- `mint` di atas putih ≈ 1.95:1 ✘ → mint hanya latar/tombol dengan teks `ink`.
- `blue` di atas putih ≈ 11.2:1 ✔ · `ink` di atas `white`/`paper`/`stone` ✔.
- `muted #5F5F5F` di atas `paper` ≈ 5.9:1 ✔ (abu desain yang lebih terang gagal AA).
- Teks di atas foto: wajib overlay gelap (gradien hitam ≥50% di area teks).

## Tipografi
- **Primer: `Outfit`** (Fontshare/Google Fonts, `--font-outfit`) — heading, body, nama, kartu. **Sekunder: `IBM Plex Mono`** (400/500, `--font-plex-mono`) — eyebrow, label tombol, nav desktop, meta footer, nomor urut, label kartu legalitas.
- Desain Figma memakai sans grotesque; nama font Figma belum diketahui. Sebelum 30 Des 2026 sempat memakai Inter; diganti atas permintaan pemilik.
- Perkiraan ukuran di frame ±1440px: hero ±56–64px; judul section ±40–48px; body 16px; eyebrow ±12px uppercase letter-spacing 0.1em; tombol ±13px uppercase.

## Peta tema & layout beranda (dari desain)
1. **Navbar** — pill `ink` fixed atas: logo | `TENTANG` `VISI & MISI` `LAYANAN` `TIM AHLI` `KLIEN` `LEGALITAS` | `HUBUNGI KAMI` (putih) + kotak panah mint.
2. **Hero** — foto penuh (bingkai `paper`, sudut bulat), overlay gelap; judul `Solusi Cerdas untuk Masa Depan Pertambangan`; tombol putih `JELAJAHI LAYANAN` + kotak panah mint.
3. **Tentang Kami** — kartu `white`; eyebrow + judul kiri; foto kanan; paragraf kiri bawah.
4. **Visi & Misi** — kartu `mint` (teks hitam); judul kiri; paragraf visi+misi kanan; dua baris statistik bergaris: `2018`, `64+`.
5. **Bidang Keahlian** — kartu `ink`; judul/paragraf putih; tombol `LIHAT BIDANG KEAHLIAN`; 4 kartu `stone` berikon: Dokumen Pertambangan, Pengeboran Eksplorasi, Pengeboran Geoteknik, Survey & Pemetaan.
6. **Layanan Kami** — kartu `white`; judul kiri; paragraf + tombol mint `KONSULTASIKAN KEBUTUHAN ANDA` (panah hitam) kanan; bawah: gambar kiri + 4 baris drawer (`Dokumen Pertambangan` aktif bergaris biru, `Kegiatan Keteknikan`, `Tenaga Ahli`, `Klien Kami`).
7. **Tenaga Ahli** — kartu `white`; judul + tombol mint `KENALI TIM KAMI`; 3 kartu (foto, nama, deskripsi) = 3 tenaga ahli pertama.
8. **Legalitas Usaha** — kartu `white`; judul `Legalitas & Perizinan` + panah `‹` `›`; carousel kartu `stone` (5 kartu) dengan `LIHAT DETAIL` + kotak panah hitam.
9. **Footer** — `paper`; tagline besar + 4 kolom (`LAYANAN`, `PERUSAHAAN`, `INFORMASI`, `KONTAK`) + baris bawah (alamat, LinkedIn, Bring Smart Solutions, © 2026).

Tombol aksi = kotak sudut bulat label + kotak panah 44×44 terpisah; radius kartu 24px.

## Catatan referensi descycle (<https://www.descycle.com/>, dilihat 30 Des 2026)
Pola gerak yang diambil: smooth scroll Lenis, elemen/teks reveal saat scroll, angka statistik berhitung, garis memanjang, drawer dengan gambar berganti, carousel kartu horizontal, hover zoom. Bukan aset/warna/teks.

## Daftar aset

| Aset | Lokasi target | Status 30 Des 2026 |
|---|---|---|
| Logo | `public/assets/brand/logo-icon.png` | **Ada (30 Des 2026):** PNG 512×512 transparan, cutout latar putih dari `src/app/icon.jpeg`. Dipakai di transisi halaman (preload di layout). Header masih wordmark teks. |
| Foto hero | `public/assets/photos/hero.*` | Belum ada (desain: foto stok e-waste descycle). Sementara: placeholder berlabel. |
| Foto Tentang | `public/assets/photos/about.*` | Belum ada (desain: foto stok pekerja pabrik). |
| Foto Layanan ×2 | `public/assets/photos/layanan-dokumen.*`, `layanan-keteknikan.*` | Belum ada (desain: foto gulungan logam). |
| Foto 5 tenaga ahli | `public/assets/experts/` | Belum ada (desain: foto stok e-waste/server/solar; PDF ±200–280 px). |
| PDF unduhan | `public/assets/docs/company-profile-cv-al-fatih.pdf` | **Belum ada & jangan disalin dari PDF lengkap.** Hanya diisi bila pemilik memberi PDF publik tanpa lampiran legal; sampai itu `contact.pdf = null` → tombol unduh tidak dirender. |
| Foto dokumentasi | — | Tidak dipakai di v1 (halaman `/dokumentasi` ditunda; foto di PDF ±150 ppi). |

## Catatan keputusan

| Tanggal | Keputusan | Alasan |
|---|---|---|
| 30-12-2026 | Struktur: beranda one-page scroll + halaman detail | Permintaan pemilik ("kedua duanya") |
| 30-12-2026 | Animasi: GSAP + Lenis | Mengikuti pola descycle; dependensi minimal |
| 30-12-2026 | Lampiran legal halaman fisik PDF 15–22 (8 halaman) tidak ditampilkan di web; PDF lengkap tidak masuk `public/` | Data pribadi (NPWP pengurus, pemegang saham, tanda tangan elektronik) |
| 30-12-2026 | Konten kanonik: Lampiran A (PDF, 64 klien, 11+9 layanan, 5 tenaga ahli) + Lampiran B (copy beranda dari desain) | Hasil ekstraksi PDF & desain awal |
| 30-12-2026 | Token & layout mengikuti desain awal Figma (mint `#08DEAA`, ink, paper `#EFEEE9`, stone `#E1E0DB`, blue `#013098`) menggantikan palet PDF (teal/lime/orange/navy) | Desain > PRD |
| 30-12-2026 | Nav mengikuti desain: Tentang, Visi & Misi, Layanan, Tim Ahli, Klien, Legalitas + tombol Hubungi Kami | Desain awal |
| 30-12-2026 | Rute detail: `/tentang`, `/visi-misi`, `/layanan`, `/tenaga-ahli`, `/klien`, `/legalitas`, `/kontak`; `/dokumentasi` ditunda | Desain awal tidak memuat Dokumentasi |
| 30-12-2026 | Email footer desain salah ketik → pakai `cvalfatihpratama19@gmail.com` | PDF A.1 |
| 30-12-2026 | Font default `Inter` | Desain sans grotesque; nama font Figma belum diketahui |
| 30-12-2026 | Tombol unduh PDF hanya jika PDF publik tersedia (`contact.pdf` bukan null) | Menghindari menyebarkan lampiran legal |
| 30-12-2026 | Stack UI/gerak: shadcn/ui (preset `radix-nova`) + `framer-motion` + `lenis`; GSAP batal | Permintaan pemilik saat eksekusi |
| 30-12-2026 | Font web: `Inter` (weights 400/500/600) via `next/font/google` | Default sampai font Figma disebut |
| 30-12-2026 | Implementasi: beranda 7 section + 7 halaman detail + 404 + sitemap/robots; placeholder SVG di `public/assets/photos/`; foto tenaga ahli = fallback inisial | Eksekusi TASKS fase 0–3; lihat bukti di `TASKS.md` Catatan Pelaksanaan |
| 30-12-2026 | Transisi antar halaman: tirai 2 panel **sama-sama `ink`** + efek **liquid** (SVG `feTurbulence` + `feDisplacementMap` scale 56, animasi `baseFrequency`) + logo transparan `/assets/brand/logo-icon.png` di tengah (tahan min. 380ms); tutup 0.55s, buka 0.65s, ease-in-out `[0.76,0,0.24,1]`; `PageTransition` + `TransitionLink` | Permintaan pemilik (revisi warna sama, liquid, logo) |
| 30-12-2026 | Logo transparan dibuat dari `src/app/icon.jpeg` → `public/assets/brand/logo-icon.png` (flood-fill latar putih dari tepi, tepi di-feather, resize 512px) | `icon.jpeg` JPEG berlatar putih; permintaan pemilik logo transparan |
| 30-12-2026 | Font diganti: **Outfit** (primer) + **IBM Plex Mono** (sekunder) via `next/font/google`; Inter dihapus | Permintaan pemilik ("Outfit fontshare, IBM Plex Mono") |
| 30-12-2026 | Hero memakai `DottedGlowBackground` (@aceternity, shadcn registry) hanya di 52% bawah kartu hero dengan mask fade ke atas, warna mint, `motion-reduce:hidden` | Permintaan pemilik ("hanya tampil di bagian bawahnya saja") |
| 30-12-2026 | Perbaikan scroll macet setelah navigasi: `lenis/dist/lenis.css` diimpor, singleton Lenis, `syncScroll` di `PageTransition` (reset top untuk push tanpa hash + `resize()`) | Root cause: html `height:100%` + `ResizeObserver` Lenis tidak update; limit basi setelah pindah halaman |
| 30-12-2026 | `agentation` (devDependency) dipasang; `<Agentation endpoint="http://localhost:4747" appName="CV Al-Fatih Pratama" />` dirender hanya di development | Permintaan pemilik; toolbar feedback visual ke MCP agentation lokal |
| 30-12-2026 | Bagian Visi & Misi beranda direstrukturisasi: paragraf gabungan diganti blok `VISI` (kutipan) + daftar `Misi` 01–05 dua kolom dari `company.vision`/`company.missions` | Feedback pemilik: UX writing paragraf terlalu padat & susah dibaca |
| 30-12-2026 | Footer bottom bar hanya `© 2026 CV Al-Fatih Pratama` di kiri; header memakai logo transparan + teks brand | Feedback pemilik via Agentation |
| 30-12-2026 | Transisi diperlambat: cover 0.8s, hold 420ms, reveal 0.9s; liquid ditenangkan: `numOctaves 1`, `baseFrequency 0.005 0.009` (anim 5s), `scale 34` | Feedback pemilik: "lebih pelan, liquid jangan terlalu rame" |
| 30-12-2026 | Liquid jadi gelembung bulat menonjol: goo filter (blur + alpha threshold) + 6 gelembung per panel (`liquid-bubble` pulse) di tepi dalam, displacement halus scale 20 | Feedback pemilik: "agak liquid gelembung bulat menonjol reveal" |
| 30-12-2026 | Palet diselaraskan dengan logo (`icon.jpeg`): `mint` lime `#90CB35`, `mint-light #E3F2CC`, `ink`/`blue` navy `#112530`; header glass navy; dotted glow hero lime; garis `border-ink` | Permintaan pemilik: "sesuaikan warna temanya dengan logo" |
| 30-12-2026 | Cookie consent dari registry `@kino/cookie-consent-1` (komponen Kino + `@ui-sdk/*` + `src/lib/consent.tsx`) dipasang fixed kanan-bawah via `SiteCookieConsent`; teks Indonesia (Wajib/Analitik), kartu putih rounded-2xl border navy, tombol utama lime `bg-mint text-ink`, tombol sekunder outline navy; disimpan di localStorage `alfatih-cookie-consent`; demo dihapus | Permintaan pemilik: gunakan komponen & sesuaikan UI dengan tema |
| 30-12-2026 | Cookie consent dipindah ke kiri-bawah; nav mobile diganti dari Sheet samping menjadi **expand nav** (panel membuka ke bawah di dalam kartu header, AnimatePresence height, Esc/klik luar/link menutup) | Feedback pemilik via Agentation |
| 30-12-2026 | Section **FAQ** ditambahkan di akhir beranda memakai `@kino/faq-1` (`Faq` Kino + `FaqContact`), konten 6 pertanyaan dari data PRD; timer auto-advance 7s (jeda saat hover/fokus/off-screen via IntersectionObserver, reset saat klik manual, mati saat reduced motion) + **loading line** lime (`@keyframes faq-progress`, `animation-play-state` pause) dengan counter `01 / 06`; demo registry dihapus | Feedback pemilik via Agentation: "gunakan faq ini ... dan diberikan timer serta loading line" |
| 30-12-2026 | FAQ: hanya **satu pertanyaan terbuka** (buka yang baru → tutup yang lama; `Faq` dapat prop `progress`); loading line dipindah ke **garis atas nomor pertanyaan aktif** (elemen di dalam `AccordionItem`, `h-[3px]` lime), bar terpisah dihapus | Feedback pemilik via Agentation: "buka dan tutup 1 pertanyaan saja" & "loader berada pada garis atas angka saja" |
| 30-12-2026 | `/visi-misi` digabung ke `/tentang` (section Visi & Misi `#visi-misi`); `/visi-misi` redirect permanen. Tambah halaman `/project` (6 lingkup pekerjaan dari A.5) & `/galeri` (20 foto dokumentasi diekstrak dari PDF hal. fisik 10–13 via pdfimages); nav: TENTANG, LAYANAN, TIM AHLI, KLIEN, PROJECT, GALERI, LEGALITAS; sitemap 9 rute | Permintaan pemilik: "halaman tentang kami dan visi misi digabung saja ... tambahkan halaman project dan galeri saja" |
| 30-12-2026 | Halaman `/klien`: section navy "10 perusahaan terbesar dalam daftar klien kami" dengan marquee 10 klien utama (`featuredClients` di `src/content/clients.ts`); logo resmi yang ditemukan & dikompres: **PT Timah** (`timah.png` 358×96, 9.4KB — Wikimedia Commons/Timah, tile logo-only) dan **PT PP Presisi** (`pp-presisi.png` 100×97, 3.9KB — situs resmi pp-presisi.co.id); 8 klien lain belum ada logo resmi publik → tetap monogram SVG placeholder (`public/assets/clients/*.svg`); animasi `marquee-x` 42s, pause saat hover, progressive blur + fade di kedua tepi, `motion-reduce` statis | Feedback pemilik via Agentation: "tambahkan marquee progress blur logo dengan 10 perusahaan terbesar dalam klien ini", "gunakan logo ya", "carikan logonya ... masukan kedalam assets dan kompres" |
| 30-12-2026 | `/legalitas`: Akta Pendirian, Akta Perubahan, NPWP ditampilkan sebagai **teks biasa di atas** (grid 3 kolom, garis atas tipis, anchor id tetap); kartu expandable PDF kini hanya **NIB & SIUJP** (grid 2 kolom). PDF reader di mobile dibuat **hampir penuh layar** (modal `h-[calc(100svh-1rem)]`, container `p-2`, iframe `flex-1` ≈ 664px tinggi) | Permintaan pemilik: "untuk akta pendiri, akta perubahan, dan npwp dibuat jadi text saja diatas lalu card pdf tetap" & "handler pdf mobile nya kekecilan" |
| 30-12-2026 | `/legalitas`: kartu ber-PDF (**NIB** & **SIUJP**) saat di-expand membuka **PDF reader** (iframe `/assets/docs/nib.pdf#view=FitH` / `/assets/docs/siujp.pdf#view=FitH`, modal `max-w-[960px]`, tinggi iframe `62svh` min 380px, header label+judul+tombol tutup, footer `Buka di tab baru` + `Tutup`; pill kartu jadi `Buka PDF`); kartu tanpa PDF (Akta Pendirian, Akta Perubahan, NPWP) tetap modal detail foto + progressive blur | Permintaan pemilik: "ubah legalitas nya dengan file pdf split tadi, lalu ketika di expand maka buka pdf reader" |
| 30-12-2026 | PDF legalitas dipecah sesuai izin dari PDF profil (hal. 15–22) → `public/assets/docs/nib.pdf` (3 hal: NIB + lampiran KBLI + catatan ttd elektronik, hal. 15–17, 61KB) & `public/assets/docs/siujp.pdf` (5 hal: IUJP + lampiran + data teknis/pengurus, hal. 18–22, 212KB), dikompres Ghostscript `/ebook`; `LegalItem.pdf` ditambah untuk NIB & SIUJP; kartu ber-PDF diberi badge `PDF`, modal menampilkan tombol `BUKA PDF` (tab baru, `noopener`). Catatan: atas permintaan eksplisit pemilik, isi lampiran legal hal. 15–22 kini publik — mendahului larangan AGENTS §4 | Permintaan pemilik: "legalitas itu adalah surat yang ada pada bagian halaman 15 sampai selesai coba kamu split pdf ini sesuai dengan perizinan nya lalu kamu masukan pdf itu kedalam legalitas" |
| 30-12-2026 | `/legalitas` disesuaikan: posisi kartu kembali ke **grid 3 kolom** (`sm:grid-cols-2 lg:grid-cols-3`, seperti sebelumnya) dan tiap kartu memakai **foto latar penuh** + overlay ink + **progressive blur** di belakang teks (label mint, judul putih, pill `LIHAT DETAIL` mint); klik kartu tetap membuka modal expandable ala Aceternity (`layoutId` morph, tutup X/Escape/klik luar) | Permintaan pemilik: "untuk posisi nya seperti sebelumnya" & "bg gambar dengan progress blur" |
| 30-12-2026 | `/legalitas`: 5 kartu legalitas kini **expandable card** mengikuti pola Aceternity `expandable-card-demo-standard` (diadaptasi ke `LegalCards` + `src/hooks/use-outside-click.tsx`, memakai `framer-motion`): daftar baris kartu `bg-stone` berisi thumbnail foto + label + `cardText` + pill `LIHAT DETAIL`; klik membuka modal (`layoutId` morph, overlay blur, tutup via X/Escape/klik luar, tanpa scroll-lock); header modal = foto dengan **progressive blur** + gradient ink di belakang judul putih (eyebrow mint), detail `Nomor`/`Catatan` di panel `stone/70`; 5 foto: `legalitas.jpg` (diekstrak dari PDF hal. legalitas, truk), `hero.jpg`, `about.jpg`, `layanan-dokumen.jpg`, `layanan-keteknikan.jpg`; `LegalItem.image` ditambah | Feedback pemilik via Agentation (5 kartu): "tambahkan foto dan berikan progress blur untuk text dan tambahkan effext expand card" + "gunakan ini npx shadcn@latest add @aceternity/expandable-card-demo-standard dan sesuaikan" |
| 30-12-2026 | Brand di header: baris kecil **"Bring Smart Solutions"** di bawah "CV Al-Fatih Pratama" memakai **font & warna yang sama** dengan nama (Outfit, putih `text-white`, bukan mono lagi), jarak antar baris dirapatkan (tanpa rongga: `leading-none` + `-mt-px`, tanpa overlap), dan lebarnya disamakan dengan nama lewat distribusi karakter `flex justify-between w-full` (terukur 133.9px = 133.9px desktop, 116px = 116px mobile); nama utama `text-[13px] sm:text-sm md:text-[15px]` | Feedback pemilik via Agentation: "tambahkan tulisan kecil dibawahnya dan sesuaikan ukurannya" lalu "samakan jenis font nya, dempetkan, lalu samakan ukuran lebarnya dan samakan warnanya" |
| 30-12-2026 | Footer global dipadatkan di mobile: grid **2 kolom** (`grid-cols-2`), tagline `col-span-2`, gap/ spacing lebih rapat (`gap-y-7`, `mt-3.5`, `pt-12 pb-8`, `mt-9` copyright) — tinggi footer mobile turun jadi ±527px; desktop (`lg`) tetap 5 kolom | Feedback pemilik via Agentation di `/project` (394×852): "perbaiki UX footer ini terlalu panjang" |
| 30-12-2026 | `/project`: kartu lingkup pekerjaan **grid 2 kolom di mobile** (`grid-cols-2`, gap 3, padding kartu `p-4`, judul `text-base`, deskripsi `text-sm`; kembali `md:p-8`/`md:text-2xl`) | Feedback pemilik via Agentation: "buat grid 2 pada mobile" |
| 30-12-2026 | `/kontak`: section kontak diubah jadi layout **Get in Touch** — kiri eyebrow `GET IN TOUCH`, judul "Kirim Pesan", deskripsi & info kontak; kanan form pesan (`ContactForm`) berisi Nama, Email, No. WhatsApp, Pesan + tombol `KIRIM VIA WHATSAPP` (buka `wa.me/...?text=...` di tab baru) & `KIRIM VIA EMAIL` (`mailto:` dengan subject+body terisi); tanpa backend, copy di `src/content/contact.ts` | Feedback pemilik via Agentation: "ubah ini menjadi input pesan seperti get in touch" |
| 30-12-2026 | `/legalitas`: `PageIntro` memakai latar foto `legalitas.jpg` (armada truk, foto halaman legalitas PDF) ala hero + dotted lime `gap={8}` `radius={2}` | Feedback pemilik via Agentation: "tambahkan bg foto dan dotted gap8, radius2" |
| 30-12-2026 | `/galeri`: `PageIntro` memakai latar foto `hero.jpg` (instalasi pengolahan) ala hero + dotted lime `gap={8}` `radius={2}` | Feedback pemilik via Agention: "tambahkan bg foto dan dotted gap8, radius2" |
| 30-12-2026 | `/project`: `PageIntro` memakai latar foto `layanan-keteknikan.jpg` (anjungan & rig bor) ala hero + dotted lime `gap={8}` `radius={2}` | Feedback pemilik via Agentation: "tambahkan bg foto dan dotted gap8, radius2" |
| 30-12-2026 | `/klien`: `PageIntro` kini memakai latar foto `hero.jpg` ala hero + dotted lime (`gap={8}`, `radius={2}` di `PageIntro`) | Feedback pemilik via Agention: "tambahkan bg gambar dan dotted gap8, radius 2" |
| 30-12-2026 | Tombol toggle daftar klien `/klien` diganti jadi **teks underline** sederhana (mono uppercase, `underline underline-offset-[6px]`), tanpa kotak tombol/ikon panah | Feedback pemilik via Agentation: "gunakan text underline saja" |
| 30-12-2026 | `/tentang`: section teks "Tentang Kami" jadi 2 kolom (teks + tombol LAYANAN/LEGALITAS kiri, **foto bersama tim** `galeri-07.jpg` kanan `aspect-[4/3] lg:aspect-[5/4]`, mobile di bawah teks) | Feedback pemilik via Agentation: "tambahkan foto bersama disamping text ini" |
| 30-12-2026 | `PageIntro` menerima prop opsional `backgroundImage` — foto jadi **latar penuh ala Hero** (`bg-ink`, `object-cover`, gradient gelap `from-black/85 via-black/45 to-black/20`, teks putih, dotted lime 52% bawah dengan mask fade ke atas, `min-h-[62svh] md:min-h-[70svh]`); dipakai di `/tentang` dengan `about.jpg` | Feedback pemilik via Agentation di `/tentang`: "tambahkan foto dan berikan sentuhan dotted" lalu "bukan foto maksud saya, jadikan bg seperti hero section" |
| 30-12-2026 | Redesign UX `ServiceDrawer` beranda: dua **tab kategori** (Dokumen Pertambangan 11 layanan / Kegiatan Keteknikan 9 layanan, `role=tablist` + panah keyboard, aktif `bg-ink` + angka `mint`), panel daftar item kartu putih di atas `bg-stone/55`, foto kategori aktif dengan label overlay gradient `ink` + eyebrow `mint`, tautan "Tenaga Ahli" & "Klien Kami" dipisah jadi 2 kartu tautan di bawah | Feedback pemilik via Agentation: "perbaiki UX ini terlihat agak sulit dimengerti dan sesuaikan dengan tema" |
| 30-12-2026 | Section Galeri di beranda **dihapus** kembali; foto asli PDF dipasang di beranda: Hero `hero.jpg` (foto cover PDF, 1600×800), Tentang `about.jpg` (foto area pasir & menara, 1200×600), gambar ServiceDrawer `layanan-dokumen.jpg` (ruang rapat) & `layanan-keteknikan.jpg` (anjungan & rig bor), 5 foto tenaga ahli di `public/assets/experts/` (dari PDF hal. 6, dipetakan: Ade=p6-003, Othmar=p6-008, Zulkifli=p6-002, Mukram=p6-010, Evi=p6-004; `object-top`), placeholder SVG lama dihapus | Feedback pemilik via Agentation: "masukan foto" (hero, tentang, drawer, tenaga ahli) & "hapus" (section galeri beranda) |
| 30-12-2026 | `/klien`: daftar 64 klien kini menampilkan **10 pertama** + tombol `LIHAT 54 KLIEN LAINNYA` (toggle `TAMPILKAN LEBIH SEDIKIT`, `ClientList` client component, `aria-expanded`) | Feedback pemilik via Agentation: "tampilkan 10 saja, lalu ada tombol lainya" |
| 30-12-2026 | Beranda: section **GALERI** ("Galeri Kegiatan Lapangan") ditambahkan setelah Legalitas & sebelum FAQ — menampilkan spread PDF pertama (6 foto, `GallerySpreads` bersama dengan `/galeri`) + tombol `LIHAT SEMUA GALERI` ke `/galeri` | Permintaan pemilik: "di halaman home tambahkan fotonya" |
| 30-12-2026 | `/galeri` memakai **19 foto** (tanpa foto dekoratif footer kapal `galeri-01` yang berulang di tiap halaman PDF) disusun **persis seperti spread PDF hal. cetak 009–012**: per halaman & per baris, lebar kolom proporsional rasio asli foto (`gridTemplateColumns: width fr`) sehingga tinggi tiap baris sama dan tidak ada crop; urutan foto PDF 012: `galeri-17, galeri-20 / galeri-18, galeri-19`; grid 3 kolom mobile tetap berlaku untuk baris berisi 3 foto | Permintaan pemilik: "pasangkan gambar sesuai dengan yang di PDF dulu saja" |
| 30-12-2026 | Marquee `/klien` memakai **10 logo resmi** dari daftar 64 klien (semua dikompres PNG ≤ 96px tinggi di `public/assets/clients/`): PT Timah, PT Timah Investasi Mineral (Wayback pttim.co.id), PT PP Presisi, PT Alter Abadi, PT Aneka Kaoline Utama (tile gelap), PT Kaolindo Sakti Perkasa, PT Kaolin Belitung Utama, PT Nippindo Kaolin Abadi, PT Trimitra Bangka Utama & PT Putera Sarana Shakti (logo member ICDX); monogram SVG placeholder dihapus | Permintaan pemilik: "coba dari 64 pt itu cari yg ada logonya, dan jadikan 10 terbesar" |
| 30-12-2026 | Kartu/latar tile logo dihapus — logo tampil langsung di atas section navy memakai **blend mode**: `mix-blend-screen` (+ `brightness`/`saturate` untuk logo biru), dan `invert(1) hue-rotate(180deg)` + `mix-blend-screen` untuk logo berteks gelap (Alter Abadi, Kaolindo, Kaolin Belitung Utama, Nippindo, Putera Sarana Shakti); nama perusahaan (untuk emblem non-wordmark) jadi `text-white/85` | Permintaan pemilik: "jangan gunakan card/bg sesuaikan warna logo dengan blending mode" |
| 30-12-2026 | `/tenaga-ahli` digabung ke `/tentang` (`#tim-ahli`, 5 profil); `/tenaga-ahli` redirect permanen; nav jadi TENTANG, LAYANAN, KLIEN, PROJECT, GALERI, LEGALITAS (6 item); footer & CTA ahli diarahkan ke `/tentang#tim-ahli`; sitemap 8 rute | Permintaan pemilik: "masukan juga tim ahli kedalam tentang kami" |
| 30-12-2026 | Timer & loading line FAQ berjalan terus (tidak pause saat scroll/hover/off-screen), tetapi **pause saat user klik pertanyaan manual** (state `paused`; klik manual menghentikan auto-advance & garis); nonaktif saat reduced motion | Feedback pemilik via Agentation: "loadernya jalan terus walau discroll, jangan pause" lalu "jika di klik manual maka pause saja" |
| 30-12-2026 | Section Bidang Keahlian (ink) memakai `DottedGlowBackground` yang sama dengan hero (lime, gap 16, radius 1.5, mask fade ke atas) | Feedback pemilik via Agentation: "gunakan bg dotted pattern yang sama seperti hero" |
