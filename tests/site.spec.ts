import { expect, test, type Page } from "@playwright/test";

const viewports = [
  { name: "1920x1080", width: 1920, height: 1080 },
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1280x800", width: 1280, height: 800 },
  { name: "1024x768", width: 1024, height: 768 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "390x844", width: 390, height: 844 },
  { name: "360x800", width: 360, height: 800 },
];

const pages = [
  { name: "home", path: "/" },
  { name: "work", path: "/work" },
  { name: "case", path: "/work/causalens" },
  { name: "publications", path: "/publications" },
  { name: "experience", path: "/experience" },
  { name: "media", path: "/media" },
  { name: "contact", path: "/contact" },
  { name: "resume", path: "/resume" },
];

const shots = process.env.SHOTS === "1" || process.env.npm_lifecycle_event === "test:screens";

function watchConsole(page: Page) {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

for (const vp of viewports) {
  test.describe(`viewport ${vp.name}`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    for (const p of pages) {
      test(`${p.name}: renders without overflow or console errors`, async ({ page }) => {
        const errors = watchConsole(page);
        await page.goto(p.path, { waitUntil: "networkidle" });
        await page.waitForTimeout(p.name === "home" ? 2600 : 1400);

        await expect(page.locator("h1")).toHaveCount(1);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, "horizontal overflow in px").toBeLessThanOrEqual(0);
        await expect(page.getByRole("link", { name: /Résumé/ }).first()).toBeVisible();
        expect(errors).toEqual([]);

        if (shots) {
          await page.evaluate(async () => {
            const step = window.innerHeight * 0.6;
            for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
              window.scrollTo(0, y);
              await new Promise((r) => setTimeout(r, 120));
            }
            window.scrollTo(0, document.documentElement.scrollHeight);
            await new Promise((r) => setTimeout(r, 1200));
          });
          await page.screenshot({ path: `test-results/screens/${vp.name}-${p.name}.png`, fullPage: true });
          if (p.name === "home") {
            await page.evaluate(() => window.scrollTo(0, 0));
            await page.screenshot({ path: `test-results/screens/${vp.name}-home-fold.png` });
          }
        }
      });
    }
  });
}

test.describe("first viewport", () => {
  for (const vp of viewports) {
    test(`${vp.name}: identity and key actions are visible without scrolling`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/", { waitUntil: "networkidle" });
      await page.waitForTimeout(1600);
      const inFold = async (selector: string) => {
        const box = await page.locator(selector).first().boundingBox();
        return box !== null && box.y + box.height <= vp.height;
      };
      expect(await inFold("h1")).toBe(true);
      expect(await inFold(".hero-role")).toBe(true);
      expect(await inFold(".hero-affiliation")).toBe(true);
      expect(await inFold(".hero-actions .action")).toBe(true);
    });
  }
});

test.describe("navigation", () => {
  test("desktop navigation reaches every section", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary" });
    for (const [label, path] of [
      ["Projects", "/work"],
      ["Publications", "/publications"],
      ["Experience", "/experience"],
      ["Media", "/media"],
      ["Contact", "/contact"],
      ["Home", "/"],
    ]) {
      await nav.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${path === "/" ? "/$" : path}`));
      await expect(nav.getByRole("link", { name: label, exact: true })).toHaveAttribute("aria-current", "page");
    }
  });

  test("mobile menu opens, closes with Escape, and navigates", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const open = page.getByRole("button", { name: "Menu" });
    await open.click();
    const dialog = page.getByRole("dialog", { name: "Site menu" });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(open).toBeFocused();
    await open.click();
    await dialog.getByRole("link", { name: "Publications" }).click();
    await expect(page).toHaveURL(/\/publications$/);
    await expect(page.getByRole("dialog", { name: "Site menu" })).toBeHidden();
  });

  test("skip link moves focus to content", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#content$/);
  });

  test("retired URLs redirect", async ({ page }) => {
    await page.goto("/research");
    await expect(page).toHaveURL(/\/publications\/?$/);
  });
});

test.describe("appearance", () => {
  test("header toggle switches between night and light on every page", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: /appearance/ });
    await expect(page.locator("html")).toHaveAttribute("data-theme", /night|light/);
    const start = await page.locator("html").getAttribute("data-theme");
    await toggle.click();
    const next = start === "light" ? "night" : "light";
    await expect(page.locator("html")).toHaveAttribute("data-theme", next);
    await page.goto("/publications");
    await expect(page.locator("html")).toHaveAttribute("data-theme", next);
  });
});

test.describe("publications", () => {
  test("lists every publication without filters", async ({ page }) => {
    await page.goto("/publications");
    await expect(page.getByRole("button", { name: "Journal", exact: true })).toHaveCount(0);
    await expect(page.locator("[data-entry]")).toHaveCount(20);
    await expect(page.getByRole("heading", { name: "Software" })).toBeVisible();
  });
});

test.describe("artwork", () => {
  test("WebGL sculpture mounts on desktop", async ({ page }) => {
    const errors = watchConsole(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await expect(page.locator(".sculpture-canvas")).toHaveCount(1, { timeout: 8000 });
    await expect(page.locator("[data-sculpture]")).toHaveClass(/is-webgl/);
    expect(errors).toEqual([]);
  });

  test("reduced motion keeps the static SVG", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await page.goto("/");
    await page.waitForTimeout(1500);
    await expect(page.locator(".sculpture-canvas")).toHaveCount(0);
    await expect(page.locator(".sculpture-svg")).toBeVisible();
    await context.close();
  });

  test("mobile keeps the static SVG", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.waitForTimeout(1500);
    await expect(page.locator(".sculpture-canvas")).toHaveCount(0);
    await expect(page.locator(".sculpture-svg")).toBeVisible();
  });
});
