import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-[1440px] flex-col gap-3 px-2 pt-3 sm:px-3 md:gap-4 md:px-4 md:pt-4",
        className,
      )}
    >
      {children}
    </div>
  );
}
