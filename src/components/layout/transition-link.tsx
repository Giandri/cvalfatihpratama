"use client";

import { forwardRef, type ComponentProps, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePageTransition } from "@/components/layout/page-transition";

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
};

export const TransitionLink = forwardRef<HTMLAnchorElement, TransitionLinkProps>(
  function TransitionLink({ href, onClick, target, download, ...props }, ref) {
    const pathname = usePathname();
    const { start } = usePageTransition();

    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      if (!href.startsWith("/") || (target && target !== "_self") || download) return;

      const targetPath = href.split(/[?#]/)[0] || "/";
      // Rute sama (mis. beda hash/query): biarkan perilaku bawaan Link/Next.
      if (targetPath === pathname) return;

      if (start(href)) {
        event.preventDefault();
      }
    };

    return (
      <Link
        href={href}
        ref={ref}
        target={target}
        download={download}
        onClick={handleClick}
        {...props}
      />
    );
  },
);
