export type ServiceGroup = {
  id: string;
  title: string;
  /** URL root-relative gambar ("" = belum ada). */
  image: string;
  items: string[];
};

export const services: ServiceGroup[] = [
  {
    id: "dokumen-pertambangan",
    title: "Dokumen Pertambangan",
    image: "/assets/photos/layanan-dokumen.svg",
    items: [
      "Dokumen Eksplorasi",
      "Pelaporan Hasil Eksplorasi",
      "Dokumen Rencana Reklamasi",
      "Dokumen Rencana Pasca Tambang",
      "Dokumen Studi Kelayakan",
      "Laporan Estimasi Sumberdaya dan Cadangan Mineral",
      "Audit Sistem Manajemen Keselamatan Pertambangan",
      "Penyusunan Dokumen Lingkungan (AMDAL/ UKL-UPL)",
      "Penyusunan Laporan Pelaksanaan RKL-RPL",
      "Internal Reports Management",
      "Management of Reports to the Government",
    ],
  },
  {
    id: "kegiatan-keteknikan",
    title: "Kegiatan Keteknikan",
    image: "/assets/photos/layanan-keteknikan.svg",
    items: [
      "Pengeboran Eksplorasi",
      "Pengeboran Geoteknik dan Penyusunan Laporan",
      "Pemasangan Tanda Batas IUP dan Pelaporan",
      "Survey Topografi dan Batimetri",
      "Survey dan Pemetaan",
      "Survey Geofisika (Geomagnet dan Geolistrik)",
      "Pengeboran Air Tanah dan Perizinannya",
      "Reklamasi darat (Penataan Lahan, Penanaman, Perawatan)",
      "Reklamasi laut (Pembuatan media, penenggelaman, pemantauan, pemeliharaan)",
    ],
  },
];
