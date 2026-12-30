import { cacheLife, cacheTag } from "next/cache";
import { clients } from "@/content/clients";
import { company, type LegalItem } from "@/content/company";
import { experts } from "@/content/experts";
import { galleryPages } from "@/content/gallery";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

export type LegalPdfItem = LegalItem & { pdf: string };

/**
 * Cached content queries (Next.js 16 Cache Components).
 * Content is local and static, so 'max' lifetime is used and output is
 * prerendered into the static shell at build time.
 */

export async function getLegalityContent() {
  "use cache";
  cacheLife("max");
  cacheTag("legality");

  return {
    textItems: company.legality.filter((item) => !item.pdf),
    pdfItems: company.legality.filter((item): item is LegalPdfItem =>
      Boolean(item.pdf),
    ),
  };
}

export async function getGalleryContent() {
  "use cache";
  cacheLife("max");
  cacheTag("gallery");

  return galleryPages;
}

export async function getServicesContent() {
  "use cache";
  cacheLife("max");
  cacheTag("services");

  return services;
}

export async function getExpertsContent() {
  "use cache";
  cacheLife("max");
  cacheTag("experts");

  return experts;
}

export async function getProjectsContent() {
  "use cache";
  cacheLife("max");
  cacheTag("projects");

  return projects;
}

export async function getClientsContent() {
  "use cache";
  cacheLife("max");
  cacheTag("clients");

  return clients;
}
