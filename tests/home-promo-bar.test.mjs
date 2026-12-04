import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { Window } from "happy-dom";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = readFileSync(join(root, "home-hub.js"), "utf8");

function stubCanvas(win) {
  win.HTMLCanvasElement.prototype.getContext = () => ({
    setTransform() {},
    clearRect() {},
    beginPath() {},
    fill() {},
    arc() {},
    fillStyle: "",
  });
}

test("HOME_PROMO_BAR config defaults on for Christmas workshop", () => {
  assert.match(src, /const HOME_PROMO_BAR = \{[\s\S]*enabled: true/);
  assert.match(src, /2026 Christmas Workshop/);
  assert.match(src, /2026 聖誕藝術工作坊/);
  assert.match(src, /\/short-term-course\/christmas-workshop-2026/);
  assert.match(src, /overflow-wrap:anywhere/);
  assert.match(src, /\.icacademy-home-promo__link\{[^}]*min-width:0/);
  assert.match(src, /_syncFullBleedWidthRule/);
});

test("home-hub inserts promo bar between SITE_HEADER and PAGES_CONTAINER", () => {
  const win = new Window({
    url: "https://www.icacademy.com.hk/",
    settings: { disableIframePageLoading: true },
  });
  stubCanvas(win);
  const doc = win.document;
  doc.body.innerHTML = `
    <div id="masterPage">
      <header id="SITE_HEADER"></header>
      <main id="PAGES_CONTAINER"></main>
    </div>`;
  win.eval(src);
  const pages = doc.getElementById("PAGES_CONTAINER");
  const el = doc.createElement("home-hub");
  pages.appendChild(el);
  const header = doc.getElementById("SITE_HEADER");
  el._startPromoBar();
  const promo = doc.getElementById("icacademy-home-promo");
  assert.ok(promo, "promo bar element expected");
  assert.equal(promo.nextElementSibling, pages);
  assert.equal(promo.previousElementSibling, header);
  const link = promo.querySelector("a");
  assert.equal(link.getAttribute("href"), "/short-term-course/christmas-workshop-2026");
  el._stopPromoBar();
  el.disconnectedCallback();
  win.close();
});

test("home-hub promo bar uses ZH copy on /zh", () => {
  const win = new Window({
    url: "https://www.icacademy.com.hk/zh",
    settings: { disableIframePageLoading: true },
  });
  stubCanvas(win);
  const doc = win.document;
  doc.body.innerHTML = `<header id="SITE_HEADER"></header><main id="PAGES_CONTAINER"></main>`;
  win.eval(src);
  const el = doc.createElement("home-hub");
  doc.getElementById("PAGES_CONTAINER").appendChild(el);
  el._startPromoBar();
  const link = doc.querySelector(".icacademy-home-promo__link");
  assert.equal(link.getAttribute("href"), "/zh/short-term-course/christmas-workshop-2026");
  assert.match(link.textContent, /聖誕藝術工作坊/);
  el._stopPromoBar();
  el.disconnectedCallback();
  win.close();
});