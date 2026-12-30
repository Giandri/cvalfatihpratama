import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

const routes = [
  "/",
  "/tentang",
  "/visi-misi",
  "/layanan",
  "/tenaga-ahli",
  "/klien",
  "/legalitas",
  "/kontak",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-30");
  return routes.map((route) => ({
    url: absoluteUrl(route),
    lastModified,
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
