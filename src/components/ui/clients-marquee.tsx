import Image from "next/image";
import { featuredClients } from "@/content/clients";
import { cn } from "@/lib/utils";

function LogoRow({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <ul
      aria-hidden={ariaHidden || undefined}
      className="flex shrink-0 items-center gap-4 pr-4"
    >
      {featuredClients.map((client) => (
        <li
          key={client.name}
          className="flex h-20 items-center gap-3 px-1 text-white"
        >
          {client.logo ? (
            <Image
              src={client.logo}
              alt={ariaHidden ? "" : client.name}
              width={305}
              height={96}
              unoptimized
              className={cn("h-12 w-auto max-w-[190px] object-contain", client.logoClassName)}
            />
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export function ClientsMarquee() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#0b1b26] px-2 py-5 ring-1 ring-white/10 motion-reduce:overflow-x-auto">
      <div className="animate-marquee flex w-max hover:[animation-play-state:paused] motion-reduce:animate-none">
        <LogoRow />
        <LogoRow ariaHidden />
      </div>

      {/* Progressive blur + fade di tepi kiri & kanan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-32 backdrop-blur-md [mask-image:linear-gradient(to_right,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#0b1b26] via-[#0b1b26]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-32 backdrop-blur-md [mask-image:linear-gradient(to_left,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#0b1b26] via-[#0b1b26]/70 to-transparent"
      />
    </div>
  );
}
