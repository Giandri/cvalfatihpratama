"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { TransitionLink as Link } from "@/components/layout/transition-link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import {
  Building2,
  FolderKanban,
  Images,
  Menu,
  Scale,
  Users,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArrowLink } from "@/components/ui/arrow-link";
import { company } from "@/content/company";
import { navCta, navItems } from "@/content/nav";
import { cn } from "@/lib/utils";

const navIcons: Record<string, LucideIcon> = {
  "/tentang": Building2,
  "/layanan": Wrench,
  "/klien": Users,
  "/project": FolderKanban,
  "/galeri": Images,
  "/legalitas": Scale,
};

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const lastScrollY = useRef(0);
  const openRef = useRef(open);
  openRef.current = open;
  const { scrollY } = useScroll();
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useMotionValueEvent(scrollY, "change", (y) => {
    const last = lastScrollY.current;
    if (!openRef.current) {
      if (y > 80 && y > last + 3) {
        setCompact(true);
      } else if (y < last - 3 || y <= 80) {
        setCompact(false);
      }
    }
    lastScrollY.current = y;
  });

  useEffect(() => {
    setCompact(false);
    setOpen(false);
    lastScrollY.current = 0;
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const toggleMenu = () => {
    const next = !open;
    setOpen(next);
    if (next) {
      setCompact(false);
    } else if (scrollY.get() > 80) {
      setCompact(true);
    }
  };

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-4">
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "mx-auto w-full overflow-hidden rounded-2xl border border-white/10 bg-ink/85 text-white shadow-[0_12px_40px_-12px_rgba(0,0,0,0.5)] backdrop-blur-xl backdrop-saturate-150 transition-[max-width] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] supports-[backdrop-filter]:bg-ink/65",
          compact ? "max-w-[1080px]" : "max-w-[1360px]",
        )}
      >
        <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-5 md:h-[68px]">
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
              className="size-8 shrink-0 md:size-9"
            />
            <span className="flex flex-col">
              <span className="text-[13px] leading-none font-medium tracking-tight sm:text-sm md:text-[15px]">
                CV Al-Fatih Pratama
              </span>
              <span
                aria-label={company.tagline}
                className="-mt-px flex w-full items-center justify-between font-sans text-[9px] leading-none font-medium tracking-normal whitespace-nowrap uppercase sm:text-[10px]"
              >
                {Array.from(company.tagline.toUpperCase()).map((char, index) => (
                  <span
                    key={`${char}-${index}`}
                    aria-hidden="true"
                    className={char === " " ? "w-[0.32em]" : undefined}
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </span>
            </span>
          </Link>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-full px-3 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.08em] outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint xl:px-3.5 xl:text-[13px]",
                    active
                      ? "bg-white/10 text-mint"
                      : "text-white/75 hover:bg-white/5 hover:text-white",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden origin-right scale-[0.92] sm:block">
              <ArrowLink href={navCta.href} variant="on-dark" active={isActive(navCta.href)}>
                {navCta.label}
              </ArrowLink>
            </div>

            <Button
              ref={menuButtonRef}
              type="button"
              variant="ghost"
              size="icon"
              aria-label={open ? "Tutup menu" : "Buka menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={toggleMenu}
              className="size-10 rounded-[10px] text-white hover:bg-white/10 hover:text-white lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              key="mobile-nav"
              id="mobile-nav"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden lg:hidden"
            >
              <nav
                aria-label="Navigasi mobile"
                className="space-y-1 border-t border-white/10 px-3 pb-4 pt-2 sm:px-4"
              >
                {navItems.map((item) => {
                  const active = isActive(item.href);
                  const Icon = navIcons[item.href];
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3.5 py-3 font-mono text-[13px] font-medium uppercase tracking-[0.08em] transition-colors",
                        active
                          ? "bg-white/10 text-mint"
                          : "text-white/80 hover:bg-white/5 hover:text-white",
                      )}
                    >
                      {Icon ? (
                        <Icon
                          aria-hidden="true"
                          className={cn(
                            "size-4 shrink-0",
                            active ? "text-mint" : "text-white/55",
                          )}
                        />
                      ) : null}
                      {item.label}
                    </Link>
                  );
                })}
                <Link
                  href={navCta.href}
                  aria-current={isActive(navCta.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "mt-3 flex h-11 items-center justify-center rounded-[var(--radius-control)] bg-mint px-5 font-mono text-[13px] font-medium uppercase tracking-[0.06em] text-ink",
                    isActive(navCta.href) && "ring-2 ring-white/70 ring-offset-2 ring-offset-ink",
                  )}
                >
                  {navCta.label}
                </Link>
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
