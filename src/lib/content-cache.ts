import { clients } from "@/content/clients";
import { company, type LegalItem } from "@/content/company";
import { experts } from "@/content/experts";
import { galleryPages } from "@/content/gallery";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

export type LegalPdfItem = LegalItem & { pdf: string };

/**
 * Content getters (async agar call site di Server Component tetap sama).
 * Semua data lokal & statis, sehingga halaman tetap prerender saat build.
 * Catatan: `'use cache'`/Cache Components sengaja tidak dipakai karena belum
 * didukung penuh di runtime Cloudflare Workers.
 */

export async function getLegalityContent() {
  return {
    textItems: company.legality.filter((item) => !item.pdf),
    pdfItems: company.legality.filter((item): item is LegalPdfItem =>
      Boolean(item.pdf),
    ),
  };
}

export async function getGalleryContent() {
  return galleryPages;
}

export async function getServicesContent() {
  return services;
}

export async function getExpertsContent() {
  return experts;
}

export async function getProjectsContent() {
  return projects;
}

export async function getClientsContent() {
  return clients;
}
