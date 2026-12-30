import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * The site is fully static (no ISR/revalidation), so prerendered pages are
 * served from the Workers static assets cache — no R2 bucket and no
 * WORKER_SELF_REFERENCE binding (which also avoids Cloudflare error 10143
 * on the Worker's first deploy).
 */
export default {
  ...defineCloudflareConfig({
    incrementalCache: staticAssetsIncrementalCache,
  }),
  buildCommand: "npm run build:next",
};
