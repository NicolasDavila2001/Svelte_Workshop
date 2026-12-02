import { spawnSync } from "node:child_process";
import path from "node:path";

const resultado = spawnSync(
  process.execPath,
  ["node_modules/playwright/cli.js", "install", "chromium"],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      PLAYWRIGHT_BROWSERS_PATH: path.resolve(".tools/browsers"),
    },
  },
);
process.exit(resultado.status ?? 1);
