# docs/images — Ekspor Desain Figma

Letakkan ekspor desain Figma pemilik di sini. Ini **acuan visual tertinggi** — mengalahkan PRD §7 bila berbeda.

## Isi saat ini
- `Al fatih pratama- Desktop.png` — desain awal beranda desktop (2991×12162), 30 Des 2026. Masih berisi placeholder descycle (logo "DEscycle", foto stok) dan belum memuat halaman detail/mobile.

## Cara ekspor berikutnya
- Satu file per halaman/frame: PNG/JPG/PDF, 1x atau 2x.
- Penamaan yang disarankan:
  - `beranda-01-hero.png`, `beranda-02-tentang.png`, … (atau satu file panjang seperti sekarang)
  - `tentang.png`, `visi-misi.png`, `layanan.png`, `tenaga-ahli.png`, `klien.png`, `legalitas.png`, `kontak.png`
  - `mobile-*.png` untuk tampilan mobile
  - `tokens.png` / `komponen.png` untuk style guide, warna, tipografi, nama font
- Aset mentah (logo SVG/PNG, foto) jangan di sini — aset final web diletakkan di `public/assets/`.

## Aturan
- Jangan menyalin gambar referensi langsung ke `public/`.
- Bila desain baru berbeda dari `PRD.md` §7 / Lampiran B, perbarui PRD & `docs/design-notes.md`.
