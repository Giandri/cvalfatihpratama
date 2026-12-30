export type Expert = {
  name: string;
  /** Nama tampilan kartu beranda sesuai desain (Lampiran B.6); kosong = pakai name. */
  cardName?: string;
  description: string;
  /** Copy kartu beranda (Lampiran B.6); kosong = pakai description. */
  shortDescription?: string;
  /** URL root-relative foto ("" = belum ada, komponen pakai fallback inisial). */
  photo: string;
};

export const experts: Expert[] = [
  {
    name: "Ir. ADE KELANA RISFRIADY, S.T., M.K.M., IPM.",
    cardName: "Ir. Ade Kelana Risfriady",
    description:
      "Ketua Tim Penyusun Dokumen Analisis Mengenai Dampak Lingkungan (AMDAL) yang tersertifikasi Kementerian Lingkungan Hidup.",
    shortDescription:
      "S.T., M.K.M., IPM. - Ketua Tim Penyusun AMDAL tersertifikasi Kementerian Lingkungan Hidup.",
    photo: "",
  },
  {
    name: "OTHMAR YASIN, S.T., CP-ASM",
    cardName: "Othmar Yasin, S.T.",
    description:
      "Competent Person (BNSP) Kategori Ahli Permodelan & Estimasi Sumberdaya Mineral (CP ASM) pengalaman lebih dari 15 tahun.",
    shortDescription:
      "CP-ASM - Competent Person (BNSP) Ahli Permodelan & Estimasi Sumberdaya Mineral, 15+ tahun.",
    photo: "",
  },
  {
    name: "ZULKIFLI BS, S.T., IPM., CP-ACM",
    cardName: "Zulkifli BS, S.T.",
    description:
      "Competent Person (BNSP) Kategori Ahli Estimasi Cadangan Mineral (CP ACM) dengan pengalaman lebih dari 15 tahun.",
    shortDescription:
      "IPM., CP-ACM - Competent Person (BNSP) Ahli Estimasi Cadangan Mineral, 15+ tahun.",
    photo: "",
  },
  {
    name: "MUKRAM BELTO PRATAMA, S.T.",
    description:
      "Mine Engineer dengan sertifikasi POP, ISMKP, POPAL berpengalaman dalam pembuatan RKAB, pengambilan dan pengolahan data drone, manajemen keselamatan tambang selama lebih dari 5 tahun.",
    photo: "",
  },
  {
    name: "EVI KRISTANTINA UTARI, S.T., CP-ASM",
    description:
      "Competent Person (BNSP) Kategori Ahli Permodelan & Estimasi Sumberdaya Mineral (CP ASM) pengalaman lebih dari 15 tahun.",
    photo: "",
  },
];
