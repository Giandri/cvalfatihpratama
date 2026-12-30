import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionTheme = "white" | "mint" | "ink" | "paper";

const themes: Record<SectionTheme, string> = {
  white: "bg-white text-ink",
  mint: "bg-mint text-ink",
  ink: "bg-ink text-white",
  paper: "bg-paper text-ink",
};

type SectionProps = {
  theme?: SectionTheme;
  id?: string;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
};

export function Section({
  theme = "white",
  id,
  className,
  containerClassName,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-28 rounded-[var(--radius-card)] px-5 py-16 sm:px-8 md:px-12 md:py-20 lg:py-24",
        themes[theme],
        className,
      )}
    >
      <div className={cn("mx-auto w-full max-w-[1320px]", containerClassName)}>{children}</div>
    </section>
  );
}
