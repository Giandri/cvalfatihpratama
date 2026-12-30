import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  /* Cache Components & Partial Prefetching dinonaktifkan: belum didukung penuh
     di Cloudflare Workers (request bisa hang/500 di runtime workerd). Halaman
     tetap prerender statis saat build. */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
