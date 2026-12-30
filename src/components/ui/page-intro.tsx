"use client";

import { motion } from "framer-motion";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
};

export function PageIntro({ eyebrow, title, children }: PageIntroProps) {
  return (
    <div className="rounded-[var(--radius-card)] bg-white px-5 pb-14 pt-28 text-ink sm:px-8 md:px-12 md:pb-20 md:pt-36">
      <div className="mx-auto w-full max-w-[1320px]">
        <p className="font-mono text-eyebrow uppercase opacity-80">{eyebrow}</p>
        <motion.h1
          data-reveal
          className="mt-4 max-w-4xl text-h2 text-balance"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h1>
        {children ? (
          <div className="mt-6 max-w-2xl text-base leading-relaxed text-ink/75">{children}</div>
        ) : null}
      </div>
    </div>
  );
}
