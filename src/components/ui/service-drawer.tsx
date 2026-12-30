"use client";

import { useState } from "react";
import Image from "next/image";
import { TransitionLink as Link } from "@/components/layout/transition-link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
  const activeGroup = groups.find((group) => group.id === activeId) ?? groups[0];

  if (!activeGroup) return null;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-12">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone">
        {groups.map((group) => (
          <motion.div
            key={group.id}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: group.id === activeGroup.id ? 1 : 0 }}
            transition={{ duration: reduce ? 0 : 0.5, ease: "easeOut" }}
          >
            <Image
              src={group.image || "/assets/photos/layanan-dokumen.svg"}
              alt=""
              fill
              unoptimized
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </motion.div>
        ))}
      </div>

      <div>
        {groups.map((group) => {
          const isActive = group.id === activeGroup.id;
          return (
            <div key={group.id} className="border-b border-black/10 first:border-t">
              <h3>
                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={`layanan-panel-${group.id}`}
                  onClick={() => setActiveId(group.id)}
                  className="group flex w-full items-center justify-between py-5 text-left"
                >
                  <span
                    className={cn(
                      "relative inline-block pb-1 text-xl tracking-tight transition-colors md:text-2xl",
                      isActive ? "text-ink" : "text-black/35 group-hover:text-black/60",
                    )}
                  >
                    {group.title}
                    <motion.span
                      aria-hidden="true"
                      className="absolute -bottom-[21px] left-0 h-[2px] w-full origin-left bg-blue"
                      initial={false}
                      animate={{ scaleX: isActive ? 1 : 0 }}
                      transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isActive ? (
                  <motion.div
                    key="panel"
                    id={`layanan-panel-${group.id}`}
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduce ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <ul className="grid gap-x-8 gap-y-1.5 pb-6 text-sm leading-relaxed text-ink/75 sm:grid-cols-2 md:text-[15px]">
                      {group.items.map((item, index) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="w-5 shrink-0 text-right font-mono tabular-nums text-ink/45">
                            {index + 1}.
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}

        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="group flex items-center justify-between border-b border-black/10 py-5 text-xl tracking-tight text-black/35 transition-colors hover:text-ink md:text-2xl"
          >
            {link.label}
            <ArrowUpRight className="size-5 opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>
        ))}
      </div>
    </div>
  );
}
