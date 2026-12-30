export type ProjectItem = {
  id: string;
  category: "Dokumen Pertambangan" | "Kegiatan Keteknikan";
  title: string;
  description: string;
};

export const projects: ProjectItem[] = [
  {
    id: "dokumen-eksplorasi-studi-kelayakan",
    category: "Dokumen Pertambangan",
    title: "Dokumen Eksplorasi & Studi Kelayakan",
    description:
      "Penyusunan dokumen eksplorasi, pelaporan hasil eksplorasi, dan dokumen studi kelayakan sesuai kaidah pertambangan yang baik dan benar.",
  },
  {
    id: "estimasi-sumberdaya-cadangan",
    category: "Dokumen Pertambangan",
    title: "Estimasi Sumberdaya & Cadangan Mineral",
    description:
      "Laporan estimasi sumberdaya dan cadangan mineral yang didukung tenaga ahli bersertifikasi CP-ASM dan CP-ACM.",
  },
  {
    id: "reklamasi-pascatambang",
    category: "Dokumen Pertambangan",
    title: "Rencana Reklamasi & Pasca Tambang",
    description:
      "Penyusunan dokumen rencana reklamasi, rencana pasca tambang, serta laporan pelaksanaan RKL-RPL.",
  },
  {
    id: "audit-smkp-lingkungan",
    category: "Dokumen Pertambangan",
    title: "Audit SMKP & Dokumen Lingkungan",
    description:
      "Audit Sistem Manajemen Keselamatan Pertambangan serta penyusunan dokumen lingkungan (AMDAL/UKL-UPL).",
  },
  {
    id: "pengeboran-eksplorasi-geoteknik",
    category: "Kegiatan Keteknikan",
    title: "Pengeboran Eksplorasi & Geoteknik",
    description:
      "Pengeboran eksplorasi dan geoteknik beserta penyusunan laporan keteknikan yang akurat.",
  },
  {
    id: "survey-pemetaan-reklamasi",
    category: "Kegiatan Keteknikan",
    title: "Survey, Pemetaan & Reklamasi",
    description:
      "Survey topografi, batimetri, geofisika (geomagnet dan geolistrik), pemasangan tanda batas IUP, serta reklamasi darat dan laut.",
  },
];
