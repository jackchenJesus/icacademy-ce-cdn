/**
 * Capture homepage promo bar against live Wix chrome by intercepting home-hub.js.
 */
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium, devices } from "playwright";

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
let failed = false;

for (const cap of captures) {
  const isMobileCapture = cap.width <= 500;
  const ctx = await browser.newContext(
    isMobileCapture
      ? {
          ...devices["iPhone 13"],
          viewport: { width: cap.width, height: cap.height },
          deviceScaleFactor: 1,
        }
      : {
          viewport: { width: cap.width, height: cap.height },
          deviceScaleFactor: 1,
        }
  );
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
  const metrics = await page.evaluate((isMobile) => {
    const promo = document.getElementById("icacademy-home-promo");
    const header = document.getElementById("SITE_HEADER");
    const hub = document.querySelector("home-hub");
    const hat = document.querySelector(".icacademy-santa-hat");
    const promoText = document.querySelector(".icacademy-home-promo__text");
    const promoLink = document.querySelector(".icacademy-home-promo__link");
    const textLineHeight =
      promoText && parseFloat(getComputedStyle(promoText).lineHeight || "22", 10);
    const textLinesApprox =
      promoText && textLineHeight
        ? Math.round(promoText.getBoundingClientRect().height / textLineHeight)
        : 0;
    let mobileHeader = null;
    if (isMobile && header) {
      const headerW = header.getBoundingClientRect().width;
      const cw = document.documentElement.clientWidth;
      const desktopNav = [...header.querySelectorAll("a")].find((a) =>
        /Regular Course|Online Shop/i.test(a.textContent || "")
      );
      const desktopNavVisible = desktopNav && desktopNav.getBoundingClientRect().width > 4;
      mobileHeader = headerW <= cw + 4 && !desktopNavVisible;
    }
    return {
      mobileHeader,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      masterWidth: document.getElementById("masterPage")?.getBoundingClientRect().width,
      promoLinkWidth: promoLink && promoLink.getBoundingClientRect().width,
      hubLeft: hub && hub.getBoundingClientRect().left,
      hubWidth: hub && hub.getBoundingClientRect().width,
      promoTextLines: textLinesApprox,
      promoTop: promo && promo.getBoundingClientRect().top,
      headerBottom: header && header.getBoundingClientRect().bottom,
      hubTop: hub && hub.getBoundingClientRect().top,
      promoBelowHeader:
        promo && header ? promo.getBoundingClientRect().top >= header.getBoundingClientRect().bottom - 2 : false,
      hatVisible: !!(hat && hat.offsetParent !== null),
      promoHref: promoLink && promoLink.getAttribute("href"),
      promoText: promoText && promoText.textContent && promoText.textContent.replace(/\s+/g, " ").trim(),
    };
  }, cap.width <= 500);
  const file = join(outDir, `home-promo-${cap.name}-${cap.width}.png`);
  await page.screenshot({ path: file, fullPage: false });
  console.log(JSON.stringify({ file, ...cap, ...metrics }));
  if (cap.width <= 500) {
    if (metrics.scrollWidth > cap.width + 1) {
      console.error(`scrollWidth ${metrics.scrollWidth} > ${cap.width} for ${cap.path}`);
      failed = true;
    }
    if (Math.abs(metrics.hubLeft) > 4) {
      console.error(`home-hub left ${metrics.hubLeft} not flush for ${cap.path}`);
      failed = true;
    }
    if (metrics.promoLinkWidth > cap.width + 1) {
      console.error(`promo link width ${metrics.promoLinkWidth} > ${cap.width} for ${cap.path}`);
      failed = true;
    }
    if (metrics.promoTextLines < 2) {
      console.error(`promo text should wrap to >=2 lines, got ${metrics.promoTextLines} for ${cap.path}`);
      failed = true;
    }
    if (!metrics.mobileHeader) {
      console.error(`expected mobile hamburger header at ${cap.width} for ${cap.path}`);
      failed = true;
    }
  }
  await ctx.close();
}

await browser.close();
if (failed) process.exit(1);