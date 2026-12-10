import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const loaderSrc = readFileSync(join(root, "faq-jsonld.js"), "utf8");

function ceFaq(file) {
  const src = readFileSync(join(root, file), "utf8");
  const m = src.match(/^const FAQ = (\[[\s\S]*?\n\]);/m);
  assert.ok(m, `const FAQ not found in ${file}`);
  return vm.runInNewContext(m[1]);
}

function runLoader(pathname) {
  const appended = [];
  const byId = {};
  const doc = {
    head: { appendChild: (el) => { appended.push(el); if (el.id) byId[el.id] = el; } },
    documentElement: { appendChild: (el) => appended.push(el) },
    getElementById: (id) => byId[id] || null,
    createElement: () => ({}),
    readyState: "complete",
  };
  const win = { location: { pathname } };
  vm.runInNewContext(loaderSrc, { window: win, document: doc, JSON, String });
  return { appended, win };
}

const CASES = [
  { path: "/course/teen-art", file: "teen-art-hub.js", lang: "en" },
  { path: "/zh/course/teen-art", file: "teen-art-hub.js", lang: "zh" },
  { path: "/course/kids-art/visual-art-skills", file: "visual-art-skills-hub.js", lang: "en" },
  { path: "/zh/course/kids-art/visual-art-skills-course", file: "visual-art-skills-hub.js", lang: "zh" },
];

for (const c of CASES) {
  test(`FAQPage JSON-LD for ${c.path} matches the custom element's visible FAQ verbatim`, () => {
    const { appended } = runLoader(c.path);
    assert.equal(appended.length, 1);
    assert.equal(appended[0].type, "application/ld+json");
    assert.equal(appended[0].id, "ic-faq-jsonld");
    const data = JSON.parse(appended[0].textContent);
    assert.equal(data["@type"], "FAQPage");
    assert.equal(data.url, "https://www.icacademy.com.hk" + c.path);
    const faq = ceFaq(c.file);
    assert.equal(data.mainEntity.length, faq.length);
    faq.forEach((item, i) => {
      assert.equal(data.mainEntity[i].name, item.q[c.lang]);
      assert.equal(data.mainEntity[i].acceptedAnswer.text, item.a[c.lang]);
    });
    assert.ok(appended[0].textContent.length < 7000, "stay under the Wix 7,000-char markup limit");
  });
}

test("does nothing on other paths, accepts a trailing slash", () => {
  assert.equal(runLoader("/").appended.length, 0);
  assert.equal(runLoader("/course/kids-art").appended.length, 0);
  assert.equal(runLoader("/course/teen-art/").appended.length, 1);
});
