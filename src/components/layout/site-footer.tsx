import { TransitionLink as Link } from "@/components/layout/transition-link";
import { CookieSettingsButton } from "@/components/layout/cookie-settings-button";
import { company } from "@/content/company";
import { homeCopy } from "@/content/home";

export function SiteFooter() {
  const contact = company.contact;

  return (
    <footer className="mt-3 bg-paper px-5 pb-8 pt-12 text-ink sm:px-8 md:mt-4 md:px-12 md:pb-12 md:pt-24">
      <div className="mx-auto w-full max-w-[1320px]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 md:gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.8fr)_minmax(0,0.7fr)_minmax(0,0.75fr)_minmax(200px,1fr)] lg:gap-8">
          <p className="col-span-2 max-w-[300px] text-xl leading-[1.2] tracking-tight md:col-span-1 md:text-2xl">
            {homeCopy.footer.tagline}
          </p>

          {homeCopy.footer.groups.map((group) => (
            <div key={group.title}>
              <p className="font-mono text-eyebrow uppercase text-muted-foreground">{group.title}</p>
              <ul className="mt-3.5 space-y-2 text-sm md:mt-5 md:space-y-2.5">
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
            <ul className="mt-3.5 space-y-2 text-sm md:mt-5 md:space-y-2.5">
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

        <div className="mt-9 flex items-center justify-between gap-4 border-t border-ink/10 pt-5 font-mono text-xs text-muted-foreground md:mt-16 md:pt-6">
          <span>{homeCopy.footer.bottom.copyright}</span>
          <CookieSettingsButton />
        </div>
      </div>
    </footer>
  );
}
