"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { TransitionLink as Link } from "@/components/layout/transition-link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ServiceGroup } from "@/content/services";
import { cn } from "@/lib/utils";

type ServiceDrawerProps = {
  groups: ServiceGroup[];
  links: { label: string; href: string }[];
};

export function ServiceDrawer({ groups, links }: ServiceDrawerProps) {
  const reduce = useReducedMotion();
  const [activeId, setActiveId] = useState(groups[0]?.id ?? "");
  const activeIndex = Math.max(
    0,
    groups.findIndex((group) => group.id === activeId),
  );
  const activeGroup = groups[activeIndex] ?? groups[0];

  if (!activeGroup) return null;

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next = groups[(index + direction + groups.length) % groups.length];
    setActiveId(next.id);
    document.getElementById(`layanan-tab-${next.id}`)?.focus();
  };

  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
        {/* Foto kategori aktif */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-stone lg:aspect-auto lg:min-h-[440px]">
          {groups.map((group) => (
            <motion.div
              key={group.id}
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: group.id === activeGroup.id ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.5, ease: "easeOut" }}
            >
              <Image
                src={group.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          ))}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent p-5 pt-20 md:p-6 md:pt-24"
          >
            <p className="font-mono text-eyebrow uppercase text-mint">
              Layanan {String(activeIndex + 1).padStart(2, "0")}
            </p>
            <p className="mt-1.5 text-xl text-white md:text-2xl">{activeGroup.title}</p>
          </div>
        </div>

        <div className="flex flex-col">
          {/* Pilihan kategori layanan */}
          <div
            role="tablist"
            aria-label="Kategori layanan"
            className="grid grid-cols-2 gap-2"
          >
            {groups.map((group, index) => {
              const isActive = group.id === activeGroup.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  id={`layanan-tab-${group.id}`}
                  aria-selected={isActive}
                  aria-controls="layanan-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveId(group.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={cn(
                    "flex h-full flex-col items-start gap-2 rounded-2xl px-3 py-3 text-left outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-5 sm:py-4",
                    isActive
                      ? "bg-ink text-white"
                      : "bg-stone/70 text-ink/65 hover:bg-stone hover:text-ink",
                  )}
                >
                  <span className="flex items-start gap-2 sm:items-baseline sm:gap-2.5">
                    <span
                      className={cn(
                        "pt-0.5 font-mono text-xs tabular-nums sm:pt-0",
                        isActive ? "text-mint" : "text-ink/40",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm leading-snug font-medium sm:text-base md:text-lg">
                      {group.title}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] whitespace-nowrap sm:px-2.5 sm:py-1 sm:text-[11px]",
                      isActive ? "bg-white/10 text-white/80" : "bg-white text-ink/55",
                    )}
                  >
                    {group.items.length} layanan
                  </span>
                </button>
              );
            })}
          </div>

          {/* Daftar layanan kategori aktif */}
          <div
            role="tabpanel"
            id="layanan-panel"
            aria-labelledby={`layanan-tab-${activeGroup.id}`}
            className="mt-3 flex-1 rounded-[var(--radius-card)] bg-stone/55 p-4 md:p-5"
          >
            <ol className="grid gap-2 sm:grid-cols-2">
              {activeGroup.items.map((item, index) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl bg-white px-3.5 py-3 text-sm leading-snug text-ink/85"
                >
                  <span className="mt-px font-mono text-xs tabular-nums text-ink/40">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Tautan terkait */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-white px-5 py-4 text-ink transition-colors hover:border-ink/25 hover:bg-stone/50"
          >
            <span className="text-base font-medium md:text-lg">{link.label}</span>
            <span
              aria-hidden="true"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:translate-x-0.5"
            >
              <ArrowUpRight className="size-4" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
