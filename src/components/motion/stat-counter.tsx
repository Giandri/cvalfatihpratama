"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type StatCounterProps = {
  value: number;
  label?: string;
  suffix?: string;
  className?: string;
  numberClassName?: string;
  labelClassName?: string;
};

export function StatCounter({
  value,
  label,
  suffix = "",
  className,
  numberClassName,
  labelClassName,
}: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || reduce || started.current) return;
    started.current = true;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <div ref={ref} className={cn(className)}>
      <div
        className={cn("leading-none tracking-[-0.03em] tabular-nums", numberClassName)}
        aria-label={`${value}${suffix}`}
      >
        <span aria-hidden="true">
          {display}
          {suffix}
        </span>
      </div>
      {label ? (
        <p className={cn("mt-2 text-sm leading-relaxed text-ink/75 md:text-[15px]", labelClassName)}>
          {label}
        </p>
      ) : null}
    </div>
  );
}
