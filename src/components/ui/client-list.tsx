"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/reveal";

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
      <ul className="grid grid-cols-2 gap-x-5 gap-y-3 sm:gap-x-10 lg:grid-cols-3">
        {visible.map((client, index) => (
          <Reveal
            key={client}
            delay={Math.min((index % initialCount) * 0.03, 0.24)}
            className="flex gap-2.5 border-b border-ink/10 pb-3 sm:gap-4"
          >
            <span className="font-mono text-xs tabular-nums text-ink/45 sm:text-sm">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-sm leading-relaxed break-words sm:text-[15px]">
              {client}
            </span>
          </Reveal>
        ))}
      </ul>

      {remaining > 0 ? (
        <div className="mt-8">
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
            className="font-mono text-sm font-medium uppercase tracking-[0.06em] text-ink underline decoration-ink/40 underline-offset-[6px] transition-colors hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
          >
            {expanded ? "TAMPILKAN LEBIH SEDIKIT" : `LIHAT ${remaining} KLIEN LAINNYA`}
          </button>
        </div>
      ) : null}
    </>
  );
}
