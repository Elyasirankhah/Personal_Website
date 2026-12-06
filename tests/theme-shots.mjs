import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

mkdirSync("test-results/hero", { recursive: true });
const browser = await chromium.launch({ channel: "chrome", args: ["--enable-unsafe-swiftshader"] });
const sizes = ["1440x900", "390x844"];
for (const theme of ["night", "light"]) {
  for (const size of sizes) {
    const [width, height] = size.split("x").map(Number);
    const page = await browser.newPage({ viewport: { width, height } });
    await page.addInitScript((value) => localStorage.setItem("ei-theme", value), theme);
    await page.goto("http://127.0.0.1:4322/", { waitUntil: "networkidle" });
    await page.waitForTimeout(2800);
    await page.screenshot({ path: `test-results/hero/${theme}-${size}.png` });
    await page.close();
  }
}
await browser.close();
