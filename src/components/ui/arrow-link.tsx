import { TransitionLink as Link } from "@/components/layout/transition-link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ArrowLinkVariant = "on-light" | "on-dark";

const variants: Record<ArrowLinkVariant, { label: string; arrow: string }> = {
  "on-light": {
    label: "bg-mint text-ink hover:bg-mint/85",
    arrow: "bg-ink text-white",
  },
  "on-dark": {
    label: "bg-white text-ink hover:bg-white/90",
    arrow: "bg-mint text-ink",
  },
};

type ArrowLinkProps = {
  href: string;
  children: string;
  variant?: ArrowLinkVariant;
  external?: boolean;
  active?: boolean;
  fullWidth?: boolean;
  className?: string;
};

export function ArrowLink({
  href,
  children,
  variant = "on-light",
  external = false,
  active = false,
  fullWidth = false,
  className,
}: ArrowLinkProps) {
  const styles = variants[variant];
  const activeOnDark = active && variant === "on-dark";
  const content = (
    <>
      <span
        className={cn(
          "inline-flex h-11 items-center rounded-[var(--radius-control)] px-5 font-mono text-[13px] font-medium uppercase tracking-[0.06em] transition-colors",
          fullWidth && "flex-1 justify-center",
          activeOnDark ? "bg-mint text-ink hover:bg-mint/85" : styles.label,
        )}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex size-11 items-center justify-center rounded-[var(--radius-control)] transition-transform duration-300 group-hover:translate-x-1",
          activeOnDark ? "bg-white text-ink" : styles.arrow,
        )}
      >
        <ArrowUpRight className="size-4" />
      </span>
    </>
  );

  const classes = cn(
    "group items-center gap-1.5 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue",
    fullWidth ? "flex w-full" : "inline-flex w-fit",
    className,
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={classes}>
      {content}
    </Link>
  );
}
