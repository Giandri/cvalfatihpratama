export type FeaturedClient = {
  name: string;
  /** URL root-relative logo (kosong = tampil sebagai wordmark teks). */
  logo?: string;
  /** Logo sudah memuat wordmark; nama tidak ditampilkan lagi di tile. */
  logoOnly?: boolean;
  /** Tile gelap (untuk logo yang teksnya terang). */
  logoOnDark?: boolean;
};

/** 10 klien dengan logo resmi yang ditemukan (lihat docs/design-notes.md). */
export const featuredClients: FeaturedClient[] = [
  {
    name: "PT Timah (Persero) Tbk (Mitra Reklamasi)",
    logo: "/assets/clients/timah.png",
    logoOnly: true,
  },
  {
    name: "PT Timah Investasi Mineral",
    logo: "/assets/clients/timah-investasi-mineral.png",
    logoOnly: true,
  },
  { name: "PT PP Presisi", logo: "/assets/clients/pp-presisi.png" },
  { name: "PT Alter Abadi", logo: "/assets/clients/alter-abadi.png", logoOnly: true },
  {
    name: "PT Aneka Kaoline Utama",
    logo: "/assets/clients/aneka-kaoline.png",
    logoOnly: true,
    logoOnDark: true,
  },
  {
    name: "PT Kaolindo Sakti Perkasa",
    logo: "/assets/clients/kaolindo-sakti-perkasa.png",
    logoOnly: true,
  },
  {
    name: "PT Kaolin Belitung Utama",
    logo: "/assets/clients/kaolin-belitung-utama.png",
    logoOnly: true,
  },
  {
    name: "PT Nippindo Kaolin Abadi",
    logo: "/assets/clients/nippindo-kaolin-abadi.png",
    logoOnly: true,
  },
  { name: "PT Trimitra Bangka Utama", logo: "/assets/clients/trimitra-bangka-utama.png" },
  { name: "PT Putera Sarana Shakti", logo: "/assets/clients/putera-sarana-shakti.png" },
];

export const clients: string[] = [
  // Halaman fisik 7 (28)
  "PT Timah (Persero) Tbk (Mitra Reklamasi)",
  "CV Harapan Muda Perkasa",
  "CV Harapan Muda",
  "PT Sejahtera Logindo Alam",
  "PT Babel Surya Alam Lestari",
  "PT Sarana Marindo",
  "PT Wijaya Mandiri Teknik Kreasi",
  "PT Putera Sarana Shakti",
  "CV Bangka Timah Makmur",
  "PT Sumber Alam Timah Jaya",
  "PT Hasil Alam Sukses Pratama",
  "PT Putra Maju Kamex",
  "PT Sumber Alam Antarnusa",
  "PT Sriyudi Alam Perkasa",
  "PT Xinrun Sukses Internasiona",
  "PT Kaolindo Sakti Perkasa",
  "PT Kaolin Belitung Utama",
  "PT Mitra Persada Resources",
  "PT Walie Tampas Citratama",
  "PT Mitra Sukses Globalindo",
  "PT Cipta Persada Mulia",
  "PT Timah Investasi Mineral",
  "PT Arya Prima Sentosa",
  "PT Asiapasifik Aristama Entebe",
  "PT Nippindo Kaolin Abadi",
  "PT Alter Abadi",
  "CV Harapan Rejeki Bungsu",
  "PT Synergy Maju Bersama",
  // Halaman fisik 8 (27)
  "CV Dua Satu",
  "PT Aneka Kaoline Utama",
  "CV Karya Mulya",
  "PT Tambang Jaya Indah",
  "PT Sukma Cipta Rejeki",
  "CV Sarana Suka Prima",
  "PT Parit Mujur Sejahtera",
  "CV Agung Sangun Jaya",
  "CV Ikhwah",
  "PT Menara Cipta Mulia",
  "PT Anugrah Mitra Graha",
  "PT AlamKarya Sejahtera",
  "PT Perkasa Parama Biliton",
  "PT Perkasa Parama Borneo",
  "PT Alfa Bintang Ikan",
  "PT Bukit Hijau Pangkalan Baru",
  "PT Mitra Alam Resources",
  "PT Mulia Sukses Makmur",
  "PT Puncak Makur Lestari",
  "CV Puncak Lestari",
  "CV Venus Inti Permata",
  "PT Mutiara Prima Sejahtera",
  "PT Fortuna Tunas Mulya",
  "PT Bumi Hero Perkasa 7",
  "PT Bumi Hero Perkasa 3",
  "PT Bumi Hero Perkasa 1",
  "PT Bumi Hero Perkasa",
  // Halaman fisik 9 (9)
  "PT Trimitra Bangka Utama",
  "PT Bangka Tin Industry",
  "PT Lautan Sarana Mandiri",
  "PT Rajawali Nindya Persada",
  "PT Jelajah Marindo Persada",
  "PT Silika Utama Sejahtera",
  "PT PP Presisi",
  "PT Prima Zircon Mineral",
  "PT Dragon Fly Mineral Industry",
];
