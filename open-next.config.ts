import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// The site has no ISR or revalidation, so no R2 cache is needed.
export default defineCloudflareConfig({});
