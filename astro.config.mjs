import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

import cloudflare from "@astrojs/cloudflare";

// Replace with your production URL before deploy (used for sitemap + canonical URLs).
export default defineConfig({
  site: "https://your-domain.pages.dev",
  integrations: [tailwind(), sitemap()],
  adapter: cloudflare()
});