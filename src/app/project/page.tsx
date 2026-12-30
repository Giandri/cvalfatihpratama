import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageContainer } from "@/components/ui/page-container";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { homeCopy } from "@/content/home";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Project",
  description:
    "Lingkup pekerjaan dokumen pertambangan dan kegiatan keteknikan yang ditangani CV Al-Fatih Pratama untuk perusahaan pertambangan dan mitra industri.",
};

export default function ProjectPage() {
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
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06}>
              <article className="flex h-full flex-col rounded-2xl bg-stone p-6 text-ink md:p-8">
                <p className="font-mono text-eyebrow uppercase text-ink/55">
                  {project.category}
                </p>
                <h2 className="mt-4 text-xl leading-snug tracking-tight md:text-2xl">
                  {project.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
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
