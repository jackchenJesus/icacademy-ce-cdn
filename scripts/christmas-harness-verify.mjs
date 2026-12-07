/**
 * Verification harness: screenshots + mobile Lighthouse (local CE scripts).
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { execSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = "/opt/cursor/artifacts";
mkdirSync(outDir, { recursive: true });

const PAGES = [
  {
    name: "zh-landing",
    tag: "christmas-workshop-2026",
    path: "/zh/short-term-course/christmas-workshop-2026",
    file: "christmas-workshop-2026.js",
  },
  {
    name: "en-landing",
    tag: "christmas-workshop-2026",
    path: "/short-term-course/christmas-workshop-2026",
    file: "christmas-workshop-2026.js",
  },
  {
    name: "zh-inner-candy",
    tag: "christmas-workshop-course",
    path: "/zh/short-term-course/christmas-workshop-2026/dreamy-candy-house",
    file: "christmas-workshop-course.js",
  },
  {
    name: "en-inner-candy",
    tag: "christmas-workshop-course",
    path: "/short-term-course/christmas-workshop-2026/dreamy-candy-house",
    file: "christmas-workshop-course.js",
  },
  {
    name: "zh-inner-gift-tree",
    tag: "christmas-workshop-course",
    path: "/zh/short-term-course/christmas-workshop-2026/gift-filled-christmas-tree",
    file: "christmas-workshop-course.js",
  },
];

const WIDTHS = [1440, 390];

function shellPage(path, tag, scriptBody, attrs = "") {
  const safe = scriptBody.replace(/<\/script/gi, "<\\/script");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;padding:0;overflow-x:hidden;background:#faf7ef}</style></head><body><${tag}${attrs}></${tag}><script>${safe}<\/script></body></html>`;
}

function fetchPinned(pathInRepo, commit) {
  const url = `https://cdn.jsdelivr.net/gh/jackchenJesus/icacademy-ce-cdn@${commit}/${pathInRepo}`;
  return fetch(url).then((r) => {
    if (!r.ok) throw new Error(`fetch ${url} ${r.status}`);
    return r.text();
  });
}

async function writeHarness() {
  const landing = readFileSync(join(root, "christmas-workshop-2026.js"), "utf8");
  const course = readFileSync(join(root, "christmas-workshop-course.js"), "utf8");
  const zhLanding = shellPage(
    "/zh/short-term-course/christmas-workshop-2026",
    "christmas-workshop-2026",
    landing,
    ' locale="zh"'
  );
  const harnessPath = join(outDir, "christmas-workshop-harness-after.html");
  const body = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Christmas harness</title></head><body>
<h1>After (local scripts)</h1>
<iframe id="zh" title="zh" width="100%" height="900" srcdoc="${zhLanding.replace(/"/g, "&quot;")}"></iframe>
</body></html>`;
  writeFileSync(harnessPath, body);
  return { landing, course, harnessPath };
}

const metrics = [];
const browser = await chromium.launch({ headless: true });

for (const page of PAGES) {
  const src = readFileSync(join(root, page.file), "utf8");
  const attrs =
    page.path.startsWith("/zh") && page.tag === "christmas-workshop-2026" ? ' locale="zh"' : "";
  const html = shellPage(page.path, page.tag, src, attrs);
  for (const width of WIDTHS) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const tab = await ctx.newPage();
    await tab.setContent(html, { waitUntil: "load" });
    await tab.waitForTimeout(600);
    const overflow = await tab.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    const shot = join(outDir, `xmas-2026-after-${page.name}-${width}.png`);
    await tab.screenshot({ path: shot, fullPage: true });
    metrics.push({ shot, ...overflow, page: page.name, width });
    await ctx.close();
  }
}

await browser.close();

const { harnessPath } = await writeHarness();

let lighthouseBefore = { note: "skipped" };
let lighthouseAfter = { note: "skipped" };
try {
  const beforeLanding = await fetchPinned(
    "christmas-workshop-2026.js",
    "59dde9d434de2a62a6aafdbbc217682adf65d9ed"
  );
  const beforeHtml = shellPage(
    "/zh/short-term-course/christmas-workshop-2026",
    "christmas-workshop-2026",
    beforeLanding,
    ' locale="zh"'
  );
  const beforeFile = join(outDir, "christmas-harness-before-zh.html");
  const afterFile = join(outDir, "christmas-harness-after-zh.html");
  const afterLanding = readFileSync(join(root, "christmas-workshop-2026.js"), "utf8");
  const afterHtml = shellPage(
    "/zh/short-term-course/christmas-workshop-2026",
    "christmas-workshop-2026",
    afterLanding,
    ' locale="zh"'
  );
  writeFileSync(beforeFile, beforeHtml);
  writeFileSync(afterFile, afterHtml);

  const lh = (file, label) => {
    const out = join(outDir, `lighthouse-${label}.json`);
    execSync(
      `npx --yes lighthouse "file://${file}" --only-categories=performance --form-factor=mobile --screenEmulation.mobile=true --screenEmulation.width=390 --screenEmulation.height=844 --quiet --output=json --output-path=${out}`,
      { stdio: "pipe", timeout: 120000 }
    );
  };
  lh(beforeFile, "xmas-zh-mobile-before");
  lh(afterFile, "xmas-zh-mobile-after");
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
  harnessPath,
  lighthouseBefore,
  lighthouseAfter,
  lighthouseCaveat:
    "file:// harness with inline CE only — not live Wix chrome; use as relative before/after on the same harness.",
};
writeFileSync(join(outDir, "xmas-2026-verify-report.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));

const overflowFail = metrics.filter((m) => m.overflow);
if (overflowFail.length) {
  console.error("horizontal overflow:", overflowFail);
  process.exit(1);
}