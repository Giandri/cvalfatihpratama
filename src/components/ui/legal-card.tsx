import { TransitionLink as Link } from "@/components/layout/transition-link";
import { ArrowRight } from "lucide-react";
import type { LegalItem } from "@/content/company";
import { homeCopy } from "@/content/home";
import { cn } from "@/lib/utils";

type LegalCardProps = {
  item: LegalItem;
  withDetailLink?: boolean;
  className?: string;
  id?: string;
};

export function LegalCard({ item, withDetailLink = true, className, id }: LegalCardProps) {
  const body = (
    <>
      <p className="font-mono text-eyebrow font-medium uppercase text-ink/70">{item.label}</p>
      <p className="mt-4 text-xl leading-snug tracking-tight md:text-2xl">{item.cardText}</p>
      {withDetailLink ? (
        <div className="mt-auto flex items-center justify-between border-t border-black/15 pt-4">
          <span className="font-mono text-eyebrow font-medium uppercase">
            {homeCopy.legality.cta}
          </span>
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-[8px] bg-ink text-white transition-transform duration-300 group-hover:translate-x-0.5"
          >
            <ArrowRight className="size-4" />
          </span>
        </div>
      ) : null}
    </>
  );

  const base = cn(
    "flex min-h-[260px] flex-col rounded-2xl bg-stone p-6 text-ink md:min-h-[300px] md:p-7",
    className,
  );

  if (!withDetailLink) {
    return (
      <div id={id} className={cn(base, "scroll-mt-28")}>
        {body}
      </div>
    );
  }

  return (
    <Link id={id} href={`/legalitas#${item.id}`} className={cn(base, "group")}>
      {body}
    </Link>
  );
}
