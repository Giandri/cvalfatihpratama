import { defineCloudflareConfig } from "@opennextjs/cloudflare";

/**
 * The site is fully static (no ISR/revalidation), so the default dummy
 * caches are enough — no R2 bucket and no WORKER_SELF_REFERENCE binding,
 * which also avoids Cloudflare error 10143 on the Worker's first deploy.
 */
export default {
  ...defineCloudflareConfig(),
  buildCommand: "npm run build:next",
};
