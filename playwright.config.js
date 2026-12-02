import { defineConfig } from "@playwright/test";
import path from "node:path";

process.env.PLAYWRIGHT_BROWSERS_PATH ??= path.resolve(".tools/browsers");

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  workers: 4,
  use: {
    baseURL: "http://localhost:4173",
    browserName: "chromium",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run preview -- --host localhost --port 4173 --strictPort",
    url: "http://localhost:4173/cafeteria",
    reuseExistingServer: false,
    env: { TALLER_FIRMA: "privado-e2e-no-exportar" },
  },
});
