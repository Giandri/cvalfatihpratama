"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type ClientListProps = {
  clients: string[];
  initialCount?: number;
};

export function ClientList({ clients, initialCount = 10 }: ClientListProps) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? clients : clients.slice(0, initialCount);
  const remaining = clients.length - initialCount;

  return (
    <>
      <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((client, index) => (
          <Reveal
            key={client}
            delay={Math.min((index % initialCount) * 0.03, 0.24)}
            className="flex gap-4 border-b border-ink/10 pb-3"
          >
            <span className="font-mono text-sm tabular-nums text-ink/45">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-[15px] leading-relaxed break-words">{client}</span>
          </Reveal>
        ))}
      </ul>

      {remaining > 0 ? (
        <div className="mt-8">
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
            className="group inline-flex w-fit items-center gap-1.5 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
          >
            <span className="inline-flex h-11 items-center rounded-[var(--radius-control)] bg-mint px-5 font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-ink transition-colors group-hover:bg-mint/85">
              {expanded ? "TAMPILKAN LEBIH SEDIKIT" : `LIHAT ${remaining} KLIEN LAINNYA`}
            </span>
            <span
              aria-hidden="true"
              className="inline-flex size-11 items-center justify-center rounded-[var(--radius-control)] bg-ink text-white transition-transform duration-300 group-hover:translate-x-1"
            >
              <ChevronDown
                className={cn(
                  "size-4 transition-transform duration-300",
                  expanded && "rotate-180",
                )}
              />
            </span>
          </button>
        </div>
      ) : null}
    </>
  );
}
