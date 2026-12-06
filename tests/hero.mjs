import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

mkdirSync("test-results/hero", { recursive: true });
const sizes = (process.argv[2] ?? "1920x1080,1440x900,1280x800,1024x768").split(",");
const browser = await chromium.launch({ channel: "chrome", args: ["--enable-unsafe-swiftshader"] });
for (const size of sizes) {
  const [width, height] = size.split("x").map(Number);
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto("http://127.0.0.1:4322/", { waitUntil: "networkidle" });
  await page.waitForTimeout(3000);
  await page.screenshot({ path: `test-results/hero/${size}.png` });
  await page.close();
}
await browser.close();
