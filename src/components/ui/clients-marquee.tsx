import Image from "next/image";
import { featuredClients } from "@/content/clients";

function LogoRow({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <ul
      aria-hidden={ariaHidden || undefined}
      className="flex shrink-0 items-center"
    >
      {featuredClients.map((client) => (
        <li key={client.name} className="flex h-16 items-center px-7">
          <Image
            src={client.logo}
            alt={ariaHidden ? "" : client.name}
            width={305}
            height={96}
            unoptimized
            className="h-12 w-auto max-w-[200px] object-contain"
          />
        </li>
      ))}
    </ul>
  );
}

export function ClientsMarquee() {
  return (
    <div className="relative w-full overflow-hidden bg-mint motion-reduce:overflow-x-auto">
      <div className="animate-marquee flex w-max py-7 hover:[animation-play-state:paused] motion-reduce:animate-none">
        <LogoRow />
        <LogoRow ariaHidden />
      </div>

      {/* Progressive blur + fade hijau di tepi kiri & kanan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-28 backdrop-blur-md [mask-image:linear-gradient(to_right,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-mint via-mint/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-28 backdrop-blur-md [mask-image:linear-gradient(to_left,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-mint via-mint/70 to-transparent"
      />
    </div>
  );
}
