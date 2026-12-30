# docs/

Folder referensi proyek — **tidak ikut di-serve** oleh Next.js (hanya `public/` yang di-serve).

| Folder | Isi |
|---|---|
| `docs/images/` | Ekspor desain Figma pemilik (acuan visual tertinggi). Saat ini: `Al fatih pratama- Desktop.png` (beranda desktop awal). Penamaan lihat `docs/images/README.md`. |
| `docs/reference/` | PDF sumber `company-profile-cv-al-fatih-2026.pdf` + ekstrak teksnya `company-profile-text.txt`. |
| `docs/design-notes.md` | Token visual, status aset, dan catatan keputusan. |

## Urutan prioritas acuan
1. `docs/images/` — desain Figma (warna, font, layout, komponen).
2. `PRD.md` — kebutuhan produk, konten kanonik (Lampiran A), aturan gerak.
3. `docs/reference/` — teks PDF sumber.

Jangan menyalin gambar referensi langsung ke `public/` tanpa diproses jadi aset final.
