/**
 * Verification harness: HTTP URLs match Wix pathnames; screenshots + Lighthouse.
 */
import { createServer } from "node:http";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { execSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = "/opt/cursor/artifacts";
mkdirSync(outDir, { recursive: true });

/** Slug from pathname — same routes the live site uses. */
const PAGES = [
  {
    name: "zh-landing",
    tag: "christmas-workshop-2026",
    path: "/zh/short-term-course/christmas-workshop-2026",
    file: "christmas-workshop-2026.js",
    locale: "zh",
  },
  {
    name: "en-landing",
    tag: "christmas-workshop-2026",
    path: "/short-term-course/christmas-workshop-2026",
    file: "christmas-workshop-2026.js",
    locale: "en",
  },
  {
    name: "zh-inner-candy",
    tag: "christmas-workshop-course",
    path: "/zh/short-term-course/christmas-workshop-2026/dreamy-candy-house",
    file: "christmas-workshop-course.js",
    course: "dreamy-candy-house",
  },
  {
    name: "en-inner-candy",
    tag: "christmas-workshop-course",
    path: "/short-term-course/christmas-workshop-2026/dreamy-candy-house",
    file: "christmas-workshop-course.js",
    course: "dreamy-candy-house",
  },
  {
    name: "zh-inner-gift-tree",
    tag: "christmas-workshop-course",
    path: "/zh/short-term-course/christmas-workshop-2026/gift-filled-christmas-tree",
    file: "christmas-workshop-course.js",
    course: "gift-filled-christmas-tree",
  },
  {
    name: "en-inner-gift-tree",
    tag: "christmas-workshop-course",
    path: "/short-term-course/christmas-workshop-2026/gift-filled-christmas-tree",
    file: "christmas-workshop-course.js",
    course: "gift-filled-christmas-tree",
  },
];

const WIDTHS = [1440, 390];

function shellPage({ path, tag, scriptBody, locale, course }) {
  const safe = scriptBody.replace(/<\/script/gi, "<\\/script");
  const lang = locale === "zh" ? "zh-Hant" : "en";
  const localeAttr = locale === "zh" ? ' locale="zh"' : "";
  const courseAttr = course ? ` course="${course}"` : "";
  return `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;padding:0;overflow-x:hidden;background:#faf7ef}</style></head><body><${tag}${localeAttr}${courseAttr}></${tag}><script>${safe}<\/script></body></html>`;
}

function startHarnessServer() {
  const scripts = {
    "christmas-workshop-2026.js": readFileSync(join(root, "christmas-workshop-2026.js"), "utf8"),
    "christmas-workshop-course.js": readFileSync(join(root, "christmas-workshop-course.js"), "utf8"),
  };
  const htmlByPath = new Map();
  for (const page of PAGES) {
    htmlByPath.set(
      page.path,
      shellPage({
        path: page.path,
        tag: page.tag,
        scriptBody: scripts[page.file],
        locale: page.locale,
        course: page.course,
      })
    );
  }

  const server = createServer((req, res) => {
    const url = new URL(req.url || "/", "http://127.0.0.1");
    const html = htmlByPath.get(url.pathname);
    if (html) {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(html);
      return;
    }
    res.writeHead(404);
    res.end("not found");
  });

  return new Promise((resolve, reject) => {
    server.listen(0, "127.0.0.1", () => {
      const port = server.address().port;
      resolve({
        port,
        close: () =>
          new Promise((r) => {
            server.close(() => r());
          }),
        url: (path) => `http://127.0.0.1:${port}${path}`,
      });
    });
    server.on("error", reject);
  });
}

async function waitForLandingGallery(tab) {
  await tab.evaluate(async () => {
    const host = document.querySelector("christmas-workshop-2026");
    const root = host && host.shadowRoot;
    const section = root && root.querySelector("#highlights-2025");
    if (section) section.scrollIntoView({ block: "start" });
    await new Promise((r) => setTimeout(r, 300));
    const imgs = root ? [...root.querySelectorAll("#highlights-2025 img")] : [];
    await Promise.all(
      imgs.map(
        (img) =>
          new Promise((resolve) => {
            if (img.complete && img.naturalWidth > 0) resolve();
            else {
              img.addEventListener("load", resolve, { once: true });
              img.addEventListener("error", resolve, { once: true });
            }
          })
      )
    );
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 200));
  });
}

async function assertInnerPage(tab, pageName) {
  const checks = await tab.evaluate((name) => {
    const host = document.querySelector("christmas-workshop-course");
    const html = host && host.shadowRoot ? host.shadowRoot.innerHTML : "";
    return {
      notFound: /Course not found|找不到課程/.test(html),
      hasTimes: /上堂時間|Class times/.test(html),
      hasWa: /wa\.me\/85265808022/.test(html),
      htmlLen: html.length,
    };
  }, pageName);
  if (checks.notFound) {
    throw new Error(`${pageName}: course page shows not-found (${checks.htmlLen} bytes HTML)`);
  }
  if (!checks.hasTimes || !checks.hasWa) {
    throw new Error(`${pageName}: missing class times or WhatsApp CTA`);
  }
  return checks;
}

function fetchPinned(pathInRepo, commit) {
  const url = `https://cdn.jsdelivr.net/gh/jackchenJesus/icacademy-ce-cdn@${commit}/${pathInRepo}`;
  return fetch(url).then((r) => {
    if (!r.ok) throw new Error(`fetch ${url} ${r.status}`);
    return r.text();
  });
}

const http = await startHarnessServer();
const metrics = [];
const browser = await chromium.launch({ headless: true });

try {
  for (const page of PAGES) {
    for (const width of WIDTHS) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const tab = await ctx.newPage();
      await tab.goto(http.url(page.path), { waitUntil: "load", timeout: 60000 });
      if (page.tag === "christmas-workshop-2026") {
        await waitForLandingGallery(tab);
      } else {
        await assertInnerPage(tab, page.name);
        await tab.waitForTimeout(400);
      }
      const overflow = await tab.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      const shot = join(outDir, `xmas-2026-after-${page.name}-${width}.png`);
      await tab.screenshot({ path: shot, fullPage: true });
      const stat = await import("node:fs").then((fs) => fs.statSync(shot));
      metrics.push({ shot, size: stat.size, ...overflow, page: page.name, width });
      await ctx.close();
    }
  }
} finally {
  await browser.close();
  await http.close();
}

const beforeLanding = await fetchPinned(
  "christmas-workshop-2026.js",
  "59dde9d434de2a62a6aafdbbc217682adf65d9ed"
);
const afterLanding = readFileSync(join(root, "christmas-workshop-2026.js"), "utf8");

writeFileSync(
  join(outDir, "christmas-harness-before-zh.html"),
  shellPage({
    path: "/zh/short-term-course/christmas-workshop-2026",
    tag: "christmas-workshop-2026",
    scriptBody: beforeLanding,
    locale: "zh",
  })
);
writeFileSync(
  join(outDir, "christmas-harness-after-zh.html"),
  shellPage({
    path: "/zh/short-term-course/christmas-workshop-2026",
    tag: "christmas-workshop-2026",
    scriptBody: afterLanding,
    locale: "zh",
  })
);

let lighthouseBefore = { note: "skipped" };
let lighthouseAfter = { note: "skipped" };
try {
  execSync("python3 -m http.server 8766 >/tmp/lh-http2.log 2>&1 & echo $!", { shell: true });
  await new Promise((r) => setTimeout(r, 800));
  const base = "http://127.0.0.1:8766";
  const runLh = (path, label) => {
    const out = join(outDir, `lighthouse-${label}.json`);
    execSync(
      `npx --yes lighthouse ${base}/${path} --only-categories=performance --form-factor=mobile --screenEmulation.mobile=true --screenEmulation.width=390 --screenEmulation.height=844 --quiet --output=json --output-path=${out}`,
      { stdio: "pipe", timeout: 120000 }
    );
  };
  runLh("christmas-harness-before-zh.html", "xmas-zh-mobile-before");
  runLh("christmas-harness-after-zh.html", "xmas-zh-mobile-after");
  const parseLh = (label) => {
    const raw = JSON.parse(readFileSync(join(outDir, `lighthouse-${label}.json`), "utf8"));
    return {
      performance: raw.categories?.performance?.score,
      lcp: raw.audits?.["largest-contentful-paint"]?.numericValue,
    };
  };
  lighthouseBefore = parseLh("xmas-zh-mobile-before");
  lighthouseAfter = parseLh("xmas-zh-mobile-after");
} catch (e) {
  console.error("lighthouse:", e.message);
}

const report = {
  metrics,
  lighthouseBefore,
  lighthouseAfter,
  lighthouseCaveat:
    "Local HTTP harness with pathname + optional course attr; not live Wix chrome.",
};
writeFileSync(join(outDir, "xmas-2026-verify-report.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));

const overflowFail = metrics.filter((m) => m.overflow);
const tiny = metrics.filter((m) => m.size < 50000 && m.page.includes("inner"));
if (overflowFail.length || tiny.length) {
  console.error({ overflowFail, tiny });
  process.exit(1);
}