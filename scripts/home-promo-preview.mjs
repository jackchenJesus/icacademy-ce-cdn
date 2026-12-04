/**
 * Capture homepage promo bar against live Wix chrome by intercepting home-hub.js.
 */
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = "/opt/cursor/artifacts";
mkdirSync(outDir, { recursive: true });

const homeHubSrc = readFileSync(join(root, "home-hub.js"), "utf8");
const captures = [
  { name: "home-en", path: "/", width: 1440, height: 900 },
  { name: "home-en", path: "/", width: 390, height: 844 },
  { name: "home-zh", path: "/zh", width: 1440, height: 900 },
  { name: "home-zh", path: "/zh", width: 390, height: 844 },
];

const browser = await chromium.launch({ headless: true });

for (const cap of captures) {
  const ctx = await browser.newContext({
    viewport: { width: cap.width, height: cap.height },
    deviceScaleFactor: cap.width < 500 ? 2 : 1,
  });
  await ctx.route(/icacademy-ce-cdn.*home-hub\.js/i, (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/javascript; charset=utf-8",
      body: homeHubSrc,
    })
  );
  const page = await ctx.newPage();
  await page.goto(`https://www.icacademy.com.hk${cap.path}`, {
    waitUntil: "domcontentloaded",
    timeout: 90000,
  });
  await page.waitForSelector("#icacademy-home-promo", { timeout: 45000 });
  await page.waitForSelector("home-hub", { timeout: 45000 });
  await page.waitForTimeout(2000);
  const metrics = await page.evaluate(() => {
    const promo = document.getElementById("icacademy-home-promo");
    const header = document.getElementById("SITE_HEADER");
    const hub = document.querySelector("home-hub");
    const hat = document.querySelector(".icacademy-santa-hat");
    return {
      promoTop: promo && promo.getBoundingClientRect().top,
      headerBottom: header && header.getBoundingClientRect().bottom,
      hubTop: hub && hub.getBoundingClientRect().top,
      promoBelowHeader:
        promo && header ? promo.getBoundingClientRect().top >= header.getBoundingClientRect().bottom - 2 : false,
      hatVisible: !!(hat && hat.offsetParent !== null),
      promoHref: promo && promo.querySelector("a") && promo.querySelector("a").getAttribute("href"),
      promoText: promo && promo.textContent && promo.textContent.replace(/\s+/g, " ").trim(),
    };
  });
  const file = join(outDir, `home-promo-${cap.name}-${cap.width}.png`);
  await page.screenshot({ path: file, fullPage: false });
  console.log(JSON.stringify({ file, ...cap, ...metrics }));
  await ctx.close();
}

await browser.close();