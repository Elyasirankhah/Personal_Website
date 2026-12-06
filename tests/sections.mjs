import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

const [path = "/", width = "1440", height = "900", prefix = "s"] = process.argv.slice(2);
mkdirSync("test-results/sections", { recursive: true });
const browser = await chromium.launch({ channel: "chrome", args: ["--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width: Number(width), height: Number(height) } });
await page.goto(`http://127.0.0.1:4322${path}`, { waitUntil: "networkidle" });
await page.waitForTimeout(2600);
const total = await page.evaluate(() => document.documentElement.scrollHeight);
let i = 0;
for (let y = 0; y < total; y += Number(height)) {
  await page.evaluate((top) => window.scrollTo(0, top), y);
  await page.waitForTimeout(1300);
  await page.screenshot({ path: `test-results/sections/${prefix}-${i++}.png` });
}
console.log(`${i} frames, page height ${total}`);
await browser.close();
