import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/ui/contact-form";
import { PageContainer } from "@/components/ui/page-container";
import { PageIntro } from "@/components/ui/page-intro";
import { Section } from "@/components/ui/section";
import { company } from "@/content/company";
import { contactCopy } from "@/content/contact";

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
      <PageIntro
        eyebrow={contactCopy.intro.eyebrow}
        title={contactCopy.intro.title}
        backgroundImage={{
          src: "/assets/photos/hero.jpg",
          alt: "Instalasi pengolahan di lokasi tambang",
        }}
      >
        <p>{contactCopy.intro.body}</p>
      </PageIntro>

      <Section theme="white">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <Reveal>
              <p className="font-mono text-eyebrow uppercase text-ink/55">
                {contactCopy.eyebrow}
              </p>
              <h2 className="mt-3 text-h2">{contactCopy.title}</h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-ink/75 md:text-[17px]">
                {contactCopy.body}
              </p>
            </Reveal>

            <div className="mt-8">
              {items.map((item, index) => (
                <Reveal
                  key={item.label}
                  delay={Math.min(index * 0.04, 0.2)}
                  className="border-t border-ink/15 py-3.5"
                >
                  <p className="font-mono text-eyebrow uppercase text-ink/55">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="mt-2 block text-base leading-snug tracking-tight underline-offset-4 hover:underline md:text-lg"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-2 text-base leading-snug tracking-tight md:text-lg">
                      {item.value}
                    </p>
                  )}
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1} className="h-full">
            <ContactForm />
          </Reveal>
        </div>
      </Section>
    </PageContainer>
  );
}
