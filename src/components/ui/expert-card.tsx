import Image from "next/image";
import type { Expert } from "@/content/experts";
import { cn } from "@/lib/utils";

function getInitials(name: string) {
  return name
    .replace(/[^A-Za-z ]/g, "")
    .trim()
    .split(/\s+/)
    .filter((word) => !/^(Ir|S|T|M|K|IPM|CP|ASM|ACM)$/i.test(word))
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

type ExpertCardProps = {
  expert: Expert;
  variant?: "compact" | "full";
  className?: string;
};

export function ExpertCard({ expert, variant = "compact", className }: ExpertCardProps) {
  const description =
    variant === "compact" ? expert.shortDescription || expert.description : expert.description;
  const displayName =
    variant === "compact" && expert.cardName ? expert.cardName : expert.name;
  const initials = getInitials(expert.name);

  return (
    <article className={cn("group flex h-full flex-col", className)}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone">
        {expert.photo ? (
          <Image
            src={expert.photo}
            alt={`Foto ${expert.name}`}
            fill
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center bg-gradient-to-br from-stone to-[#cbc9c0]"
          >
            <span className="text-4xl font-medium tracking-tight text-ink/25 md:text-5xl">
              {initials}
            </span>
          </div>
        )}
      </div>
      <h3 className="mt-5 text-xl leading-snug tracking-tight">{displayName}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/70 md:text-[15px]">{description}</p>
    </article>
  );
}
