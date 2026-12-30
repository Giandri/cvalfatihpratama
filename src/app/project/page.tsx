import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageContainer } from "@/components/ui/page-container";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { homeCopy } from "@/content/home";
import { getProjectsContent } from "@/lib/content-cache";

export const metadata: Metadata = {
  title: "Project",
  description:
    "Lingkup pekerjaan dokumen pertambangan dan kegiatan keteknikan yang ditangani CV Al-Fatih Pratama untuk perusahaan pertambangan dan mitra industri.",
};

export default async function ProjectPage() {
  const projects = await getProjectsContent();

  return (
    <PageContainer>
      <PageIntro
        eyebrow="PROJECT"
        title="Project & Lingkup Pekerjaan"
        backgroundImage={{
          src: "/assets/photos/layanan-keteknikan.jpg",
          alt: "Anjungan dan rig bor di lokasi kerja",
        }}
      >
        <p>
          Lingkup pekerjaan dokumen pertambangan dan kegiatan keteknikan yang kami tangani
          untuk perusahaan pertambangan dan mitra industri.
        </p>
      </PageIntro>

      <Section theme="white">
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06}>
              <article className="flex h-full flex-col rounded-xl bg-stone p-4 text-ink md:rounded-2xl md:p-8">
                <p className="font-mono text-eyebrow uppercase text-ink/55">
                  {project.category}
                </p>
                <h2 className="mt-3 text-base leading-snug tracking-tight md:mt-4 md:text-xl lg:text-2xl">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/70 md:mt-3 md:text-[15px]">
                  {project.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-12">
          <ArrowLink href="/kontak" variant="on-light">
            {homeCopy.services.cta}
          </ArrowLink>
        </div>
      </Section>
    </PageContainer>
  );
}
