import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import { fileURLToPath } from "node:url";

const base = process.env.BASE_PATH || "/freeui";
const folders = base.replace(/\/$/, "") + "/components/folders/";

export default defineConfig({
  site: process.env.SITE_URL || "https://kaushal07wick.github.io",
  base,
  redirects: {
    "/components/glass-folder": folders,
    "/components/skynet-folders": folders,
  },
  integrations: [react()],
  devToolbar: { enabled: false },
  vite: {
    resolve: {
      alias: [{ find: /^@kaushal07wick\/freeui$/, replacement: fileURLToPath(new URL("../../packages/react/src/index.ts", import.meta.url)) }],
    },
  },
  trailingSlash: "always",
});
