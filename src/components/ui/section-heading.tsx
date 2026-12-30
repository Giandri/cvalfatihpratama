import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  titleClassName?: string;
  eyebrowClassName?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  as: Heading = "h2",
  className,
  titleClassName,
  eyebrowClassName,
}: SectionHeadingProps) {
  return (
    <div className={cn(className)}>
      {eyebrow ? (
        <p className={cn("font-mono text-eyebrow uppercase opacity-80", eyebrowClassName)}>{eyebrow}</p>
      ) : null}
      <Heading className={cn("mt-4 text-h2 text-balance", titleClassName)}>{title}</Heading>
    </div>
  );
}
