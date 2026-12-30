import type { Metadata } from "next";
import { ArrowLink } from "@/components/ui/arrow-link";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan",
};

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70svh] w-full max-w-[1440px] flex-col items-start justify-center gap-6 px-6 pt-28 md:px-12">
      <p className="font-mono text-eyebrow uppercase text-muted-foreground">404</p>
      <h1 className="max-w-2xl text-h2">Halaman yang Anda cari tidak ditemukan.</h1>
      <ArrowLink href="/" variant="on-light">
        KEMBALI KE BERANDA
      </ArrowLink>
    </div>
  );
}
