import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import { fileURLToPath } from "node:url";

const base = process.env.BASE_PATH || "/freeui";
const components = base.replace(/\/$/, "") + "/components/";

export default defineConfig({
  site: process.env.SITE_URL || "https://kaushal07wick.github.io",
  base,
  redirects: {
    "/dev/particle-horse": components + "particle-horse/",
    "/components/command-search": components + "search-modal/",
    "/components/glass-folder": components + "folders/",
    "/components/aviation-stamps": components + "stamps/",
    "/components/project-stamps": components + "stamps/",
  },
  integrations: [react()],
  devToolbar: { enabled: false },
  vite: {
    resolve: {
      alias: [{ find: /^@kaushal1234\/freeui$/, replacement: fileURLToPath(new URL("../../packages/react/src/index.ts", import.meta.url)) }],
    },
  },
  trailingSlash: "always",
});
