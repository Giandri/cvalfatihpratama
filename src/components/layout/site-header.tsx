"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { TransitionLink as Link } from "@/components/layout/transition-link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ArrowLink } from "@/components/ui/arrow-link";
import { navCta, navItems } from "@/content/nav";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const lastScrollY = useRef(0);
  const { scrollY } = useScroll();

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useMotionValueEvent(scrollY, "change", (y) => {
    const last = lastScrollY.current;
    if (y > 80 && y > last + 3) {
      setCompact(true);
    } else if (y < last - 3 || y <= 80) {
      setCompact(false);
    }
    lastScrollY.current = y;
  });

  useEffect(() => {
    setCompact(false);
    lastScrollY.current = 0;
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-4">
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "mx-auto flex w-full items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/80 text-white shadow-[0_12px_40px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl backdrop-saturate-150 transition-[height,max-width,padding] duration-300 ease-out supports-[backdrop-filter]:bg-black/55",
          compact
            ? "h-12 max-w-[1180px] px-3.5 sm:px-4 md:h-[52px]"
            : "h-16 max-w-[1360px] px-4 sm:px-5 md:h-[68px]",
        )}
      >
        <Link
          href="/"
          aria-label="CV Al-Fatih Pratama — Beranda"
          className="flex shrink-0 items-center gap-2.5"
        >
          <Image
            src="/assets/brand/logo-icon.png"
            alt=""
            width={512}
            height={512}
            unoptimized
            priority
            className={cn(
              "shrink-0 transition-[width,height] duration-300 ease-out",
              compact ? "size-6 md:size-7" : "size-8 md:size-9",
            )}
          />
          <span
            className={cn(
              "font-medium leading-none tracking-tight transition-[font-size] duration-300 ease-out",
              compact
                ? "text-[13px] md:text-sm"
                : "text-[14px] sm:text-[15px] md:text-base",
            )}
          >
            CV Al-Fatih Pratama
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-5 lg:flex xl:gap-8">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "font-mono text-[11px] font-medium uppercase tracking-[0.1em] transition-colors hover:text-white xl:text-xs",
                  active ? "text-mint" : "text-white/80",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className={cn(
              "hidden origin-right transition-transform duration-300 ease-out sm:block",
              compact ? "scale-[0.85]" : "scale-[0.92]",
            )}
          >
            <ArrowLink href={navCta.href} variant="on-dark">
              {navCta.label}
            </ArrowLink>
          </div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Buka menu"
                className="size-10 rounded-[10px] text-white hover:bg-white/10 hover:text-white lg:hidden"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full max-w-sm border-none bg-ink p-6 text-white data-[side=right]:sm:max-w-sm"
            >
              <SheetHeader className="p-0">
                <SheetTitle className="font-mono text-eyebrow font-normal uppercase tracking-[0.1em] text-white/60">
                  Menu
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Navigasi mobile" className="mt-4 flex flex-col">
                {navItems.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="border-b border-white/10 py-4 text-2xl tracking-tight text-white/85 transition-colors hover:text-white aria-[current=page]:text-mint"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Link
                    href={navCta.href}
                    className="mt-8 inline-flex h-12 items-center justify-center rounded-[var(--radius-control)] bg-mint px-5 font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-ink"
                  >
                    {navCta.label}
                  </Link>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </motion.div>
    </header>
  );
}
