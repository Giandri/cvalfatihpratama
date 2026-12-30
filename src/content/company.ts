export type LegalItem = {
  id: string;
  label: string;
  value: string;
  note?: string;
  /** Teks kartu beranda sesuai desain (Lampiran B.7). */
  cardText: string;
  /** URL root-relative foto latar kartu legalitas. */
  image: string;
  /** URL root-relative PDF dokumen perizinan (opsional). */
  pdf?: string;
};

export type Company = {
  name: string;
  shortName: string;
  tagline: string;
  founded: string;
  about: string[];
  vision: string;
  missions: { number: string; text: string }[];
  legality: LegalItem[];
  coverQuote: string;
  closing: { title: string; quote: string };
  contact: {
    address: string;
    phone: string;
    phoneHref: string;
    whatsapp: string;
    email: string;
    linkedin: string;
    pdf: string | null;
  };
};

export const company: Company = {
  name: "CV Al-Fatih Pratama",
  shortName: "Al-Fatih Pratama",
  tagline: "Bring Smart Solutions",
  founded: "2018-02-27",
  about: [
    "Didirikan pada tanggal 27 Februari 2018, CV Al-Fatih Pratama adalah perusahaan yang bergerak di bidang Jasa Pertambangan dengan spesialisasi pengeboran (eksplorasi dan geoteknik), serta penyusunan dokumen-dokumen studi di bidang pertambangan (Eksplorasi, Studi Kelayakan, Rencana Reklamasi, dll).",
    "CV Al-Fatih Pratama sangat mendukung program pemerintah dalam penerapan kaidah pertambangan yang baik dan benar sebagaimana diamanatkan dalam KEPMEN ESDM No. 182 K/30/MEM/2018 serta penerapan Sistem Manajemen Keselamatan Pertambangan.",
    "Dengan landasan itu CV Al-Fatih Pratama hadir dengan didukung tenaga ahli yang kompeten dan bersertifikasi guna membantu para pelaku usaha pertambangan dalam pemenuhan kewajiban dokumentasi pertambangan maupun keteknikan.",
  ],
  vision:
    "Menjadi penyedia jasa pertambangan yang terpercaya dan terkemuka dengan menerapkan keselamatan pertambangan pada seluruh kegiatannya.",
  missions: [
    { number: "01", text: "Membangun sumber daya manusia yang tangguh, unggul, dan bermartabat." },
    { number: "02", text: "Mengoptimalkan produk dan jasa dengan keunggulan operasional." },
    { number: "03", text: "Menghasilkan keuntungan yang berkelanjutan bagi para pemegang saham." },
    { number: "04", text: "Memberikan nilai tambah pelayanan kepada pelanggan." },
    { number: "05", text: "Membangun karakter dan kompetensi sumber daya manusia." },
  ],
  legality: [
    {
      id: "akta-pendirian",
      label: "AKTA PENDIRIAN",
      value: "No. 36, Tanggal 27 Februari 2018",
      note: "Notaris: Ari Wibawa, S.H., M.Kn",
      cardText: "No. 36, 27 Februari 2018 - Notaris Ari Wibawa, S.H., M.Kn",
      image: "/assets/photos/legalitas.jpg",
    },
    {
      id: "akta-perubahan",
      label: "AKTA PERUBAHAN",
      value: "No. 01, Tanggal 04 Desember 2025",
      note: "Notaris: Hoiril Masuli, S.H., M.Kn",
      cardText: "No. 01, 04 Desember 2025 - Notaris Hoiril Masuli, S.H., M.Kn",
      image: "/assets/photos/hero.jpg",
    },
    {
      id: "nib",
      label: "NIB",
      value: "2809210050307",
      cardText: "Nomor Induk Berusaha 2809210050307",
      image: "/assets/photos/about.jpg",
      pdf: "/assets/docs/nib.pdf",
    },
    {
      id: "npwp",
      label: "NPWP",
      value: "85.840.025.2-304.000",
      cardText: "85.840.025.2-304.000",
      image: "/assets/photos/layanan-dokumen.jpg",
    },
    {
      id: "siujp",
      label: "SIUJP",
      value: "No. 28092100503070001",
      note: "5 Oktober 2022",
      cardText: "No. 28092100503070001 - 5 Oktober 2022",
      image: "/assets/photos/layanan-keteknikan.jpg",
      pdf: "/assets/docs/siujp.pdf",
    },
  ],
  coverQuote:
    "Solusi Cerdas untuk Masa Depan Pertambangan: Konsultasi Handal, Efisiensi Maksimal, dan Keberlanjutan Optimal bagi Pertumbuhan Bisnis dan Lingkungan Anda.",
  closing: {
    title: "SIAP MENJAWAB TANTANGAN",
    quote:
      "Percayakan kebutuhan Anda pada kami, mitra profesional tepercaya yang berkomitmen memberikan solusi terbaik untuk kesuksesan Anda.",
  },
  contact: {
    address: "Greenland, Ruko Emeral Square E.S. 23, Selindung, Pangkalpinang",
    phone: "+62 822-7800-8080",
    phoneHref: "tel:+6282278008080",
    whatsapp: "https://wa.me/6282278008080",
    email: "cvalfatihpratama19@gmail.com",
    linkedin: "https://www.linkedin.com/company/cv-al-fatih-pratama",
    pdf: null,
  },
};
