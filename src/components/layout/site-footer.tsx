import { TransitionLink as Link } from "@/components/layout/transition-link";
import { company } from "@/content/company";
import { homeCopy } from "@/content/home";

export function SiteFooter() {
  const contact = company.contact;

  return (
    <footer className="mt-3 bg-paper px-5 pb-10 pt-16 text-ink sm:px-8 md:mt-4 md:px-12 md:pb-12 md:pt-24">
      <div className="mx-auto w-full max-w-[1320px]">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.8fr)_minmax(0,0.7fr)_minmax(0,0.75fr)_minmax(200px,1fr)] lg:gap-8">
          <p className="max-w-[300px] text-[22px] leading-[1.2] tracking-tight md:text-2xl">
            {homeCopy.footer.tagline}
          </p>

          {homeCopy.footer.groups.map((group) => (
            <div key={group.title}>
              <p className="font-mono text-eyebrow uppercase text-muted-foreground">{group.title}</p>
              <ul className="mt-5 space-y-2.5 text-sm">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="transition-colors hover:text-ink/60">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="font-mono text-eyebrow uppercase text-muted-foreground">
              {homeCopy.footer.contactTitle}
            </p>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <a href={contact.phoneHref} className="transition-colors hover:text-ink/60">
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="break-words transition-colors hover:text-ink/60"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-black/10 pt-6 font-mono text-xs text-muted-foreground md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-x-8">
          <span>{contact.address}</span>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            {homeCopy.footer.bottom.linkedin}
          </a>
          <span>{homeCopy.footer.bottom.tagline}</span>
          <span>{homeCopy.footer.bottom.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
