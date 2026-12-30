export type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type GalleryPage = {
  /** Nomor halaman cetak PDF (DOKUMENTASI). */
  id: string;
  /** Baris foto sesuai susunan di halaman PDF. */
  rows: GalleryPhoto[][];
};

const photo = (
  id: string,
  alt: string,
  width: number,
  height: number,
): GalleryPhoto => ({
  id,
  src: `/assets/gallery/${id}.jpg`,
  alt,
  width,
  height,
});

/** 19 foto dokumentasi dari PDF hal. cetak 009–012, disusun persis per halaman & baris. */
export const galleryPages: GalleryPage[] = [
  {
    id: "009",
    rows: [
      [
        photo("galeri-02", "Rig pengeboran di atas platform di perairan", 399, 297),
        photo("galeri-03", "Tim pengeboran bekerja di rig darat", 222, 297),
        photo("galeri-04", "Peralatan survey geolistrik di lapangan", 391, 297),
      ],
      [
        photo("galeri-05", "Kegiatan pengeboran dengan mesin bor di lapangan", 238, 317),
        photo("galeri-06", "Peralatan survey di lapangan", 422, 317),
        photo("galeri-07", "Tim lapangan berfoto bersama di lokasi kerja", 353, 317),
      ],
    ],
  },
  {
    id: "010",
    rows: [
      [
        photo("galeri-08", "Bor tangan untuk pengambilan sampel di sumur uji", 224, 297),
        photo("galeri-09", "Pemeriksaan sumur uji bersama tim", 397, 297),
        photo("galeri-10", "Foto bersama tim di ruang pertemuan", 394, 297),
      ],
      [
        photo("galeri-11", "Tim di dermaga dekat kapal", 563, 317),
        photo("galeri-12", "Tim lapangan berdiskusi di area kerja", 457, 317),
      ],
    ],
  },
  {
    id: "011",
    rows: [
      [
        photo("galeri-13", "Foto bersama tim lapangan di dekat kendaraan", 527, 297),
        photo("galeri-14", "Tim meninjau lokasi kerja", 493, 297),
      ],
      [
        photo("galeri-15", "Suasana ruang kerja kantor", 563, 317),
        photo("galeri-16", "Lahan berpasir di tepi perairan", 455, 317),
      ],
    ],
  },
  {
    id: "012",
    rows: [
      [
        photo("galeri-17", "Unit instalasi pengolahan di lokasi tambang", 527, 297),
        photo("galeri-20", "Tim meninjau timbunan pasir di lokasi tambang", 491, 295),
      ],
      [
        photo("galeri-18", "Lahan berpasir dengan vegetasi", 563, 317),
        photo("galeri-19", "Mesin pengolahan di lokasi tambang", 457, 317),
      ],
    ],
  },
];
