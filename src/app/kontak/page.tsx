import type { Metadata } from "next";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageContainer } from "@/components/ui/page-container";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { company } from "@/content/company";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi CV Al-Fatih Pratama: Greenland, Ruko Emeral Square E.S. 23, Selindung, Pangkalpinang. Telepon +62 822-7800-8080, email cvalfatihpratama19@gmail.com.",
};

export default function KontakPage() {
  const contact = company.contact;
  const items = [
    { label: "ALAMAT", value: contact.address },
    { label: "TELEPON", value: contact.phone, href: contact.phoneHref },
    { label: "EMAIL", value: contact.email, href: `mailto:${contact.email}` },
    { label: "WHATSAPP", value: contact.phone, href: contact.whatsapp },
    {
      label: "LINKEDIN",
      value: "CV Al-Fatih Pratama",
      href: contact.linkedin,
    },
  ];

  return (
    <PageContainer>
      <PageIntro eyebrow="KONTAK" title="Siap Menjawab Tantangan">
        <p>{company.closing.quote}</p>
      </PageIntro>

      <Section theme="white">
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.label} className="border-t border-black/15 pt-5">
              <p className="font-mono text-eyebrow uppercase text-ink/55">{item.label}</p>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="mt-3 block text-lg leading-snug tracking-tight underline-offset-4 hover:underline md:text-xl"
                >
                  {item.value}
                </a>
              ) : (
                <p className="mt-3 text-lg leading-snug tracking-tight md:text-xl">{item.value}</p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <ArrowLink href={contact.whatsapp} variant="on-light" external>
            WHATSAPP
          </ArrowLink>
          <ArrowLink href={`mailto:${contact.email}`} variant="on-light">
            EMAIL
          </ArrowLink>
          {contact.pdf ? (
            <ArrowLink href={contact.pdf} variant="on-light" external>
              UNDUH COMPANY PROFILE (PDF)
            </ArrowLink>
          ) : null}
        </div>
      </Section>
    </PageContainer>
  );
}
