import { defineConfig } from "@playwright/test";

const base = (process.env.BASE_PATH || "/freeui").replace(/\/$/, "");
const url = "http://127.0.0.1:4397" + base + "/";
export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  use: { baseURL: url, browserName: "firefox" },
  webServer: {
    command: "npm run preview -w @freeui/docs -- --host 127.0.0.1 --port 4397 --ignore-lock",
    url,
    reuseExistingServer: false,
  },
});
