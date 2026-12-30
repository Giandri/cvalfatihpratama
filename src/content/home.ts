export type ExpertiseIcon = "documents" | "exploration" | "geotech" | "survey";

export const homeCopy = {
  hero: {
    titleLines: ["Solusi Cerdas untuk", "Masa Depan Pertambangan"],
    cta: "JELAJAHI LAYANAN",
  },
  about: {
    eyebrow: "TENTANG KAMI",
    title:
      "Mitra terpercaya untuk pengeboran eksplorasi, geoteknik, dan dokumen pertambangan.",
    body: "Didirikan pada 27 Februari 2018, CV Al-Fatih Pratama adalah perusahaan jasa pertambangan yang berfokus pada pengeboran eksplorasi dan geoteknik serta penyusunan dokumen studi pertambangan. Kami mendukung penerapan kaidah pertambangan yang baik dan benar sesuai KEPMEN ESDM No. 182 K/30/MEM/2018 serta SMKP. Didukung tenaga ahli kompeten dan bersertifikasi, kami siap membantu pelaku usaha pertambangan memenuhi kewajiban dokumentasi dan keteknikan.",
  },
  visionMission: {
    eyebrow: "VISI & MISI",
    title: "Pertambangan yang baik, aman, dan berkelanjutan",
    body: "Visi kami: menjadi penyedia jasa pertambangan yang terpercaya dan terkemuka dengan menerapkan keselamatan pertambangan pada seluruh kegiatannya. Misi kami: 01 Membangun sumber daya manusia yang tangguh, unggul, dan bermartabat; 02 Mengoptimalkan produk dan jasa dengan keunggulan operasional; 03 Menghasilkan keuntungan yang berkelanjutan bagi para pemegang saham; 04 Memberikan nilai tambah pelayanan kepada pelanggan; 05 Membangun karakter dan kompetensi sumber daya manusia.",
    stats: {
      foundedLabel: "Berdiri sejak 27 Februari 2018 di Pangkalpinang",
      clientsLabel: "Dipercaya oleh 64+ perusahaan pertambangan dan mitra industri",
    },
  },
  expertise: {
    eyebrow: "BIDANG KEAHLIAN",
    title: "Dua pilar keahlian pertambangan",
    body: "CV Al-Fatih Pratama menghadirkan layanan dokumen pertambangan dan kegiatan keteknikan yang didukung tenaga ahli kompeten dan bersertifikasi.",
    cta: "LIHAT BIDANG KEAHLIAN",
    cards: [
      {
        icon: "documents" as ExpertiseIcon,
        title: "Dokumen Pertambangan",
        body: "Dokumen eksplorasi, studi kelayakan, reklamasi, dan audit SMKP.",
      },
      {
        icon: "exploration" as ExpertiseIcon,
        title: "Pengeboran Eksplorasi",
        body: "Pengeboran eksplorasi untuk data sumberdaya mineral.",
      },
      {
        icon: "geotech" as ExpertiseIcon,
        title: "Pengeboran Geoteknik",
        body: "Pengeboran geoteknik dan laporan keteknikan akurat.",
      },
      {
        icon: "survey" as ExpertiseIcon,
        title: "Survey & Pemetaan",
        body: "Survey topografi, batimetri, geofisika, dan tanda batas IUP.",
      },
    ],
  },
  services: {
    eyebrow: "LAYANAN KAMI",
    title: "Layanan Dokumen & Keteknikan",
    body: "Kami menyediakan dua kelompok layanan utama: penyusunan dokumen pertambangan serta kegiatan keteknikan di lapangan. Didukung tenaga ahli yang kompeten dan bersertifikasi, kami membantu pelaku usaha pertambangan memenuhi kewajiban dokumentasi dan keteknikan sesuai kaidah pertambangan yang baik dan benar.",
    cta: "KONSULTASIKAN KEBUTUHAN ANDA",
    links: [
      { label: "Tenaga Ahli", href: "/tenaga-ahli" },
      { label: "Klien Kami", href: "/klien" },
    ],
  },
  experts: {
    eyebrow: "TENAGA AHLI",
    title: "Didukung tenaga ahli kompeten dan bersertifikasi",
    cta: "KENALI TIM KAMI",
  },
  legality: {
    eyebrow: "LEGALITAS USAHA",
    title: "Legalitas & Perizinan",
    cta: "LIHAT DETAIL",
  },
  footer: {
    tagline: "Solusi Cerdas untuk Masa Depan Pertambangan",
    contactTitle: "KONTAK",
    groups: [
      {
        title: "LAYANAN",
        links: [
          { label: "Dokumen Pertambangan", href: "/layanan#dokumen-pertambangan" },
          { label: "Pengeboran Eksplorasi", href: "/layanan#kegiatan-keteknikan" },
          { label: "Pengeboran Geoteknik", href: "/layanan#kegiatan-keteknikan" },
          { label: "Survey & Pemetaan", href: "/layanan#kegiatan-keteknikan" },
          { label: "Kegiatan Keteknikan", href: "/layanan#kegiatan-keteknikan" },
        ],
      },
      {
        title: "PERUSAHAAN",
        links: [
          { label: "Tentang Kami", href: "/tentang" },
          { label: "Visi & Misi", href: "/visi-misi" },
        ],
      },
      {
        title: "INFORMASI",
        links: [
          { label: "Tenaga Ahli", href: "/tenaga-ahli" },
          { label: "Legalitas", href: "/legalitas" },
          { label: "Klien Kami", href: "/klien" },
          { label: "Kontak", href: "/kontak" },
        ],
      },
    ],
    bottom: {
      linkedin: "LinkedIn: CV Al-Fatih Pratama",
      tagline: "Bring Smart Solutions",
      copyright: "© 2026 CV Al-Fatih Pratama",
    },
  },
} as const;
