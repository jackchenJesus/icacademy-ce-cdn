import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { Window } from "happy-dom";
import {
  WORKSHOP_ART_SPRITE,
  WORKSHOP_ART_SLUGS,
  workshopArtPosition,
} from "../christmas-workshop-art.js";
import { LANDING_COURSES } from "../christmas-workshop-data.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const hubSrc = readFileSync(join(root, "short-term-courses-hub.js"), "utf8");
const parentSrc = readFileSync(join(root, "christmas-workshop-2026.js"), "utf8");
const courseSrc = readFileSync(join(root, "christmas-workshop-course.js"), "utf8");

const SLUGS = LANDING_COURSES.map((c) => c.slug);

/** Live Wix inner pages (7 published Dec 2026). CE resolves slug from URL pathname; optional `course` attr matches slug. */
const LIVE_INNER_WIX_COURSE_ATTRS = [
  "dreamy-candy-house",
  "magic-crystal-kaleidoscope",
  "festive-metal-embossing",
  "stained-glass-light-colour",
  "christmas-eve-blessings-acrylic",
  "christmas-adventure-board-game",
  "christmas-fairytale-illustration-towel",
];

const IMAGE_IDS = [...new Set(LANDING_COURSES.map((c) => c.imageId))];

const VERBATIM_ZH = [
  "以小屋為主題，打造獨一無二的夢幻糖果屋。",
  "並親體驗萬花筒的裝嵌技巧。",
  "利用金屬錫紙的延展性與亮面質感",
  "當冬日陽光或燭光穿透玻璃時",
  "在畫布上記錄聖誕的真諦與祝福。",
  "當走到「耶穌誕生」格時更能獲得「恩典禮物」。",
  "使用數位繪圖工具創作 4 至 6 個聖誕插畫。",
];

const FOOTER_ZH =
  "🌟 小班教學・專業指導・材料全包 — 多款聖誕主題工作坊，讓孩子在輕鬆愉快的氣氛中探索不同藝術媒介，享受由構思到完成作品的滿足感！";

const VERIFIED_RELATED_PATHS = [
  "/short-term-course",
  "/short-term-course/christmas-workshop-2026",
  "/short-term-course/procreate-assessment-intensive",
  "/course/kids-art/creative-art-and-clay-class",
  "/course/kids-art/creative-art-classes",
  "/course/kids-art/comic-drawing-class",
  "/course/drawing-and-painting",
  "/course/drawing-and-painting/acrylic-painting-class",
  "/comicsanddigitalart",
];

function assertPathsInAllowlist(paths) {
  for (const p of paths) {
    assert.ok(VERIFIED_RELATED_PATHS.includes(p), `href not in allowlist: ${p}`);
    assert.ok(courseSrc.includes(p), `courseSrc missing allowlisted path: ${p}`);
  }
}

test("short-term-courses-hub: CHRISTMAS_PAGE_URL is non-empty", () => {
  assert.match(hubSrc, /CHRISTMAS_PAGE_URL\s*=\s*\{[^}]+\}/);
  assert.doesNotMatch(hubSrc, /CHRISTMAS_PAGE_URL\s*=\s*\{\s*en:\s*""/);
  assert.ok(hubSrc.includes("christmas-workshop-2026"));
  assert.ok(hubSrc.includes("/zh/short-term-course/christmas-workshop-2026"));
});

test("christmas-workshop-2026 inlines WhatsApp GTM tracking", () => {
  assert.ok(parentSrc.includes("IC_WHATSAPP_TRACKING_START"));
  assert.ok(parentSrc.includes('event: "whatsapp_click"'));
  assert.ok(parentSrc.includes("trackChristmasWaClick"));
  assert.match(parentSrc, /wa\\.me/i);
});

test("christmas-workshop-course: live Wix course attribute values resolve (pathname + attr)", async () => {
  for (const slug of LIVE_INNER_WIX_COURSE_ATTRS) {
    const url = `https://www.icacademy.com.hk/short-term-course/christmas-workshop-2026/${slug}`;
    const win = new Window({ url, settings: { disableIframePageLoading: true } });
    win.eval(courseSrc);
    const el = win.document.createElement("christmas-workshop-course");
    win.document.body.appendChild(el);
    assert.ok(!el.shadowRoot.innerHTML.includes("Course not found"), `${slug}: URL pathname should resolve`);
    await win.happyDOM.abort();
    win.close();
  }
  for (const slug of LIVE_INNER_WIX_COURSE_ATTRS) {
    const win = new Window({ url: "about:blank", settings: { disableIframePageLoading: true } });
    win.eval(courseSrc);
    const el = win.document.createElement("christmas-workshop-course");
    el.setAttribute("course", slug);
    win.document.body.appendChild(el);
    assert.ok(!el.shadowRoot.innerHTML.includes("Course not found"), `${slug}: course="${slug}" should resolve`);
    await win.happyDOM.abort();
    win.close();
  }
});

test("christmas-workshop-course inlines WhatsApp GTM tracking", () => {
  assert.ok(courseSrc.includes("IC_WHATSAPP_TRACKING_START"));
  assert.ok(courseSrc.includes('event: "whatsapp_click"'));
  assert.ok(courseSrc.includes("trackChristmasWaClick"));
});

test("christmas-workshop-course: no tel or office phone numbers", () => {
  assert.doesNotMatch(courseSrc, /tel:/i);
  assert.doesNotMatch(courseSrc, /2711\s*3006/);
  assert.doesNotMatch(courseSrc, /6580\s*8022(?!\?text)/);
});

test("christmas-workshop-course: verbatim ZH owner copy", () => {
  for (const snippet of VERBATIM_ZH) {
    assert.ok(courseSrc.includes(snippet), `missing ZH snippet: ${snippet}`);
  }
  assert.ok(courseSrc.includes(FOOTER_ZH));
  assert.ok(courseSrc.includes("並親體驗"));
  assert.ok(courseSrc.includes("TODO(owner)"));
});

for (const slug of SLUGS) {
  for (const [lang, pathPrefix] of [
    ["en", ""],
    ["zh", "/zh"],
  ]) {
    test(`christmas-workshop-course resolves ${slug} (${lang})`, async () => {
      const url = `https://www.icacademy.com.hk${pathPrefix}/short-term-course/christmas-workshop-2026/${slug}`;
      const win = new Window({ url, settings: { disableIframePageLoading: true } });
      win.eval(courseSrc);
      const el = win.document.createElement("christmas-workshop-course");
      win.document.body.appendChild(el);
      const html = el.shadowRoot.innerHTML;
      assert.ok(!html.includes("Course not found"), `slug ${slug} should resolve`);
      assert.ok(html.includes("返回 2026 聖誕藝術工作坊") || html.includes("Back to Christmas Art Workshops 2026"));
      assert.ok(html.includes(lang === "zh" ? "創作及製作內容" : "What you will create"));
      assert.ok(html.includes("wa.me/85265808022"));
      assert.ok(html.includes(lang === "zh" ? "相關課程" : "Related courses"));
      const relatedSection = el.shadowRoot.querySelector(".related-courses");
      assert.ok(relatedSection, `${slug}: related-courses section missing`);
      const regularGroup = relatedSection.querySelector(".related-group");
      assert.ok(regularGroup, `${slug}: regular group missing`);
      const regularLinks = relatedSection.querySelectorAll(".related-group")[0]?.querySelectorAll("a") || [];
      const shortLinks = relatedSection.querySelectorAll(".related-group")[1]?.querySelectorAll("a") || [];
      assert.ok(regularLinks.length >= 1, `${slug}: needs >=1 regular link`);
      assert.ok(shortLinks.length >= 1, `${slug}: needs >=1 short-term link`);
      const relatedHrefs = [...relatedSection.querySelectorAll("a")].map((a) => {
        assert.equal(a.getAttribute("target"), "_top", `${slug}: related link missing target=_top`);
        return String(a.getAttribute("href") || "")
          .replace(/^https:\/\/www\.icacademy\.com\.hk/, "")
          .replace(/^\/zh/, "");
      });
      assertPathsInAllowlist(relatedHrefs);
      assert.doesNotMatch(relatedSection.innerHTML, /2025-christmas/);
      const cardImgs = [...el.shadowRoot.querySelectorAll(".link-card img")];
      assert.ok(cardImgs.length >= 3, `${slug}: expected image cards on page`);
      for (const img of cardImgs) {
        const alt = String(img.getAttribute("alt") || "").trim();
        const src = String(img.getAttribute("src") || "");
        assert.ok(alt.length > 0, `${slug}: card image missing alt (${src})`);
        assert.ok(src.includes("static.wixstatic.com/media/"), `${slug}: unexpected image host ${src}`);
        assert.ok(src.includes("/v1/fill/"), `${slug}: card thumbnail should use fill (${src})`);
        assert.ok(!src.includes("/v1/fit/"), `${slug}: card thumbnail should not use fit (${src})`);
      }
      const heroImg = el.shadowRoot.querySelector(".hero-photo img");
      assert.ok(heroImg, `${slug}: hero poster image missing`);
      const heroSrc = heroImg.getAttribute("src") || "";
      assert.match(heroSrc, /static\.wixstatic\.com\/media\/.*\/v1\/fill\//, `${slug}: hero should use Wix fill transform`);
      assert.ok(html.includes(lang === "zh" ? "上堂時間" : "Class times"), `${slug}: class times section missing`);
      if (slug === "dreamy-candy-house") {
        assert.ok(html.includes("22/12 14:30–16:45"), `${slug}: verbatim class time missing`);
      }
      if (slug === "gift-filled-christmas-tree") {
        const timesText = lang === "zh" ? "時間可 WhatsApp 查詢" : "Times available on WhatsApp enquiry";
        assert.ok(html.includes(timesText), `${slug}: WhatsApp times line missing`);
      }
      const otherCards = [...el.shadowRoot.querySelectorAll(".related .link-card")];
      assert.equal(otherCards.length, 9, `${slug}: expected 9 other-workshop cards`);
      for (const card of otherCards) {
        assert.ok(card.querySelector("img"), `${slug}: related card should use poster image`);
      }
      const waBtn = el.shadowRoot.querySelector(".cta a.button");
      assert.ok(waBtn, `${slug}: centered WhatsApp CTA missing`);
      assert.equal(waBtn.getAttribute("target"), "_blank");
      assert.match(waBtn.getAttribute("href") || "", /^https:\/\/wa\.me\/85265808022\?text=/);
      if (slug === "christmas-fairytale-illustration-towel") {
        const digital = [...regularLinks].find((a) =>
          /Comics & Digital Art|漫畫及電繪課程/.test(a.textContent || "")
        );
        assert.ok(digital, `${slug}: Comics & Digital Art card missing`);
        assert.equal(
          digital.getAttribute("href"),
          `https://www.icacademy.com.hk${pathPrefix}/course/kids-art/comic-drawing-class`
        );
        assert.equal(digital.getAttribute("target"), "_top");
      }
      await win.happyDOM.abort();
      win.close();
    });
  }
}

test("christmas-workshop-course: all link-card thumbnails return image/*", async () => {
  const ids = [...new Set([...courseSrc.matchAll(/imageId:\s*"([^"]+)"/g)].map((x) => x[1]))];
  for (const id of ids) {
    const url = `https://static.wixstatic.com/media/${id}/v1/fill/w_800,h_1000,al_c,q_78,enc_auto/${id}`;
    const res = await fetch(url, { method: "HEAD" });
    assert.equal(res.status, 200, url);
    const type = res.headers.get("content-type") || "";
    assert.match(type, /^image\//i, `expected image/* for ${id}, got ${type}`);
  }
});

test("christmas-workshop catalogue embedded in both custom elements", () => {
  assert.ok(parentSrc.includes("IC_CHRISTMAS_CATALOGUE_BEGIN"));
  assert.ok(courseSrc.includes("IC_CHRISTMAS_CATALOGUE_BEGIN"));
  for (const course of LANDING_COURSES) {
    assert.ok(parentSrc.includes(`"slug": "${course.slug}"`), `parent missing ${course.slug}`);
    assert.ok(courseSrc.includes(`"${course.slug}"`), `course CE missing ${course.slug}`);
  }
  assert.match(parentSrc, /posterFillUrl\(/);
  assert.match(parentSrc, /<img src="\$\{src\}"/);
  assert.doesNotMatch(parentSrc, /Session options|上課時段/);
  assert.doesNotMatch(parentSrc, /preview only|預覽版本/i);
});

test("christmas-workshop-art sprite retained for legacy fallback", () => {
  for (const slug of WORKSHOP_ART_SLUGS.slice(0, 7)) {
    const pos = workshopArtPosition(slug);
    assert.ok(pos.includes("%"), slug);
  }
  assert.ok(courseSrc.includes(WORKSHOP_ART_SPRITE));
});

test("christmas-workshop-course: hero, cards and CTA use 4:5 cover fill styles", () => {
  assert.match(courseSrc, /\.hero-photo\{[^}]*aspect-ratio:4\/5/);
  assert.match(courseSrc, /\.hero-photo\{[^}]*max-width:520px/);
  assert.match(courseSrc, /\.link-card-media\{[^}]*aspect-ratio:4\/5/);
  assert.match(courseSrc, /\.workshop-art\{[^}]*aspect-ratio:300\/260/);
  assert.match(courseSrc, /\.workshop-art\{[\s\S]*?background-size:400% 200%/);
  assert.match(courseSrc, /@media\(max-width:767px\)\{\.hero-photo\{max-width:100%\}/);
  assert.equal((courseSrc.match(/WORKSHOP_ART_SPRITE/) || []).length >= 1, true);
  assert.ok(courseSrc.includes(WORKSHOP_ART_SPRITE), "course page keeps sprite fallback URL");
  assert.match(parentSrc, /\.art img\{[^}]*object-fit:cover/);
  assert.match(parentSrc, /posterFillUrl\(/);
  assert.doesNotMatch(courseSrc, /IMAGE_OBJECT_POSITION/);
  assert.doesNotMatch(courseSrc, /"christmas-adventure-board-game": "40% center"/);
  assert.doesNotMatch(courseSrc, /"magic-crystal-kaleidoscope": "center 62%"/);
  assert.match(courseSrc, /\.cta\{display:flex;justify-content:center/);
  assert.match(courseSrc, /\.button\{[^}]*font-size:1rem/);
  assert.match(courseSrc, /\.button\{[^}]*padding:14px 28px/);
  assert.ok(courseSrc.includes('href: "/course/kids-art/comic-drawing-class"'));
  assert.match(courseSrc, /REGULAR_DIGITAL[\s\S]{0,160}href:\s*"\/course\/kids-art\/comic-drawing-class"/);
  assert.doesNotMatch(courseSrc, /REGULAR_DIGITAL[\s\S]{0,160}href:\s*"\/comicsanddigitalart"/);
});

test("christmas-workshop-course: VERIFIED_RELATED_PATHS live EN+ZH", async () => {
  for (const path of VERIFIED_RELATED_PATHS) {
    const en = await fetch(`https://www.icacademy.com.hk${path}`, { method: "HEAD" });
  assert.equal(en.status, 200, `EN ${path}`);
    const zh = await fetch(`https://www.icacademy.com.hk/zh${path}`, { method: "HEAD" });
  assert.equal(zh.status, 200, `ZH ${path}`);
  }
});

test("christmas-workshop-2026: WhatsApp clicks push whatsapp_click to dataLayer", async () => {
  {
    const { win, el } = await renderChristmasWorkshop("/short-term-course/christmas-workshop-2026");
    const heroWa = el.shadowRoot.querySelector(".hero a[href*='wa.me']");
    assert.ok(heroWa, "hero WhatsApp link");
    heroWa.dispatchEvent(new win.MouseEvent("click", { bubbles: true, cancelable: true }));
    assert.equal(win.dataLayer.length, 1);
    const heroRow = win.dataLayer[0];
    assert.equal(heroRow.event, "whatsapp_click");
    assert.equal(heroRow.page_path, "/short-term-course/christmas-workshop-2026");
    assert.equal(heroRow.whatsapp_destination, "wa.me");
    assert.equal(heroRow.cta_location, "hero");
    assert.match(heroRow.course_name, /Christmas Art Workshops/);
    await win.happyDOM.abort();
    win.close();
  }
  {
    const { win, el } = await renderChristmasWorkshop("/zh/short-term-course/christmas-workshop-2026");
    const cardWa = el.shadowRoot.querySelector("article.card a[href*='wa.me']");
    assert.ok(cardWa, "card WhatsApp link");
    cardWa.dispatchEvent(new win.MouseEvent("click", { bubbles: true, cancelable: true }));
    assert.equal(win.dataLayer.length, 1);
    assert.equal(win.dataLayer[0].cta_location, "content");
    await win.happyDOM.abort();
    win.close();
  }
  {
    const { win, el } = await renderChristmasWorkshop("/short-term-course/christmas-workshop-2026");
    const finalWa = el.shadowRoot.querySelector(".final a[href*='wa.me']");
    assert.ok(finalWa, "final WhatsApp link");
    finalWa.dispatchEvent(new win.MouseEvent("click", { bubbles: true, cancelable: true }));
    assert.equal(win.dataLayer.length, 1);
    assert.equal(win.dataLayer[0].cta_location, "final");
    await win.happyDOM.abort();
    win.close();
  }
  {
    const { win, el } = await renderChristmasWorkshop("/short-term-course/christmas-workshop-2026");
    const heroWa = el.shadowRoot.querySelector(".hero a[href*='wa.me']");
    heroWa.dispatchEvent(new win.MouseEvent("click", { bubbles: true, cancelable: true }));
    heroWa.dispatchEvent(new win.MouseEvent("click", { bubbles: true, cancelable: true }));
    assert.equal(win.dataLayer.length, 1, "dedupe lock should prevent double fire");
    await win.happyDOM.abort();
    win.close();
  }
});

test("christmas-workshop-course: WhatsApp CTA pushes whatsapp_click to dataLayer", async () => {
  const url = "https://www.icacademy.com.hk/zh/short-term-course/christmas-workshop-2026/dreamy-candy-house";
  const win = new Window({ url, settings: { disableIframePageLoading: true } });
  win.dataLayer = [];
  win.eval(courseSrc);
  const el = win.document.createElement("christmas-workshop-course");
  win.document.body.appendChild(el);
  const wa = el.shadowRoot.querySelector(".cta a.button");
  assert.ok(wa, "course WhatsApp CTA");
  wa.dispatchEvent(new win.MouseEvent("click", { bubbles: true, cancelable: true }));
  assert.equal(win.dataLayer.length, 1);
  const row = win.dataLayer[0];
  assert.equal(row.event, "whatsapp_click");
  assert.equal(row.page_path, "/zh/short-term-course/christmas-workshop-2026/dreamy-candy-house");
  assert.equal(row.whatsapp_destination, "wa.me");
  assert.match(row.course_name, /夢幻甜蜜糖果屋/);
  await win.happyDOM.abort();
  win.close();
});

test("christmas-workshop-2026: detail links for all 10 courses", () => {
  for (const slug of SLUGS) {
    assert.ok(parentSrc.includes(`"slug": "${slug}"`), `parent missing slug ${slug}`);
  }
  assert.ok(parentSrc.includes("/short-term-course/christmas-workshop-2026/${course.slug}"));
  assert.ok(parentSrc.includes("https://www.icacademy.com.hk"));
  assert.ok(parentSrc.includes("target=\"_top\""));
  assert.ok(parentSrc.includes("View course details"));
  assert.ok(parentSrc.includes("查看課程詳情"));
  assert.ok(parentSrc.includes("2 小時 15 分"));
  assert.ok(parentSrc.includes("Ask about availability"));
  assert.ok(parentSrc.includes("查詢空位"));
});

async function renderChristmasWorkshop(pathname) {
  const win = new Window({
    url: `https://www.icacademy.com.hk${pathname}`,
    settings: { disableIframePageLoading: true },
  });
  win.dataLayer = [];
  win.eval(parentSrc);
  const el = win.document.createElement("christmas-workshop-2026");
  win.document.body.appendChild(el);
  return { win, el };
}

for (const [lang, pathPrefix] of [
  ["en", ""],
  ["zh", "/zh"],
]) {
  test(`christmas-workshop-2026 cards link to all 10 course pages (${lang})`, async () => {
    const { win, el } = await renderChristmasWorkshop(`${pathPrefix}/short-term-course/christmas-workshop-2026`);
    const cards = [...el.shadowRoot.querySelectorAll("article.card")];
    assert.equal(cards.length, 10, "expected 10 workshop cards");
    assert.doesNotMatch(el.shadowRoot.innerHTML, /Session options|上課時段/);

    for (let i = 0; i < SLUGS.length; i++) {
      const href = `https://www.icacademy.com.hk${pathPrefix}/short-term-course/christmas-workshop-2026/${SLUGS[i]}`;
      const card = cards[i];
      const media = card.querySelector("a.card-media-link");
      const title = card.querySelector("h3 a.card-title-link");
      const img = card.querySelector("img");
      const details = [...card.querySelectorAll("a.button")].find((a) =>
        /View course details|查看課程詳情/.test(a.textContent || "")
      );
      assert.ok(media, `${SLUGS[i]}: media link missing`);
      assert.ok(title, `${SLUGS[i]}: title link missing`);
      assert.ok(img, `${SLUGS[i]}: poster image missing`);
      assert.equal(img.getAttribute("loading"), i < 2 ? "eager" : "lazy");
      assert.ok(details, `${SLUGS[i]}: view-details button missing`);
      assert.doesNotMatch(details.textContent || "", /→/);
      for (const a of [media, title, details]) {
        assert.equal(a.getAttribute("href"), href, `${SLUGS[i]}: unexpected href`);
        assert.equal(a.getAttribute("target"), "_top", `${SLUGS[i]}: expected target=_top`);
      }
      const waBtn = [...card.querySelectorAll("a.button")].find((a) =>
        /Ask about availability|查詢空位/.test(a.textContent || "")
      );
      assert.ok(waBtn, `${SLUGS[i]}: WhatsApp button missing`);
      assert.match(waBtn.getAttribute("href") || "", /^https:\/\/wa\.me\/85265808022\?text=/);
      assert.equal(waBtn.getAttribute("target"), "_blank");
    }

    await win.happyDOM.abort();
    win.close();
  });
}

test("christmas-workshop: all course images return HTTP 200", async () => {
  for (const id of IMAGE_IDS) {
    const res = await fetch(`https://static.wixstatic.com/media/${id}`, { method: "HEAD" });
    assert.equal(res.status, 200, `image ${id}`);
  }
});

async function renderShortTermHub(pathname) {
  const win = new Window({
    url: `https://www.icacademy.com.hk${pathname}`,
    settings: { disableIframePageLoading: true },
  });
  win.eval(hubSrc);
  const el = win.document.createElement("short-term-courses-hub");
  el.setAttribute("wa-url", "https://wa.me/85265808022");
  win.document.body.appendChild(el);
  el._restPainted = false;
  el._paintRest();
  return { win, el };
}

const FEATURED_HREF = {
  en: "https://www.icacademy.com.hk/short-term-course/christmas-workshop-2026",
  zh: "https://www.icacademy.com.hk/zh/short-term-course/christmas-workshop-2026",
};

for (const [lang, path] of [
  ["en", "/short-term-course"],
  ["zh", "/zh/short-term-course"],
]) {
  test(`short-term-courses-hub featured card links to the live Christmas page (${lang})`, async () => {
    const { win, el } = await renderShortTermHub(path);
    const href = FEATURED_HREF[lang];
    const heroBtn = el.shadowRoot.querySelector(".hero a.btn-christmas, .hero [data-action='christmas']");
    assert.ok(heroBtn, "hero Explore Christmas button should link to the Christmas page");
    assert.equal(heroBtn.tagName, "A");
    assert.equal(heroBtn.getAttribute("href"), href);
    assert.equal(heroBtn.getAttribute("data-action"), "christmas");
    assert.match(heroBtn.textContent, lang === "zh" ? /探索 2026 聖誕工作坊/ : /Explore Christmas Workshop 2026/);
    const programmesBtn = el.shadowRoot.querySelector(".hero [data-action='scroll-programmes']");
    assert.ok(programmesBtn, "View all programmes should remain an in-page scroll control");

    const titleLink = el.shadowRoot.querySelector("#christmas-title a.christmas-title-link");
    assert.ok(titleLink, "featured title should be a link");
    assert.equal(titleLink.getAttribute("href"), href);
    assert.equal(titleLink.getAttribute("data-action"), "christmas");
    assert.match(titleLink.textContent, lang === "zh" ? /2026 聖誕藝術工作坊/ : /Christmas Art Workshops 2026/);

    const viewBtn = [...el.shadowRoot.querySelectorAll("#secChristmas a.btn")].find((a) =>
      /View Christmas workshops|查看聖誕工作坊詳情/.test(a.textContent || "")
    );
    assert.ok(viewBtn, "primary View Christmas workshops button missing");
    assert.equal(viewBtn.getAttribute("href"), href);
    assert.equal(viewBtn.getAttribute("data-action"), "christmas");
    assert.match(viewBtn.textContent, /→/);

    const waBtn = [...el.shadowRoot.querySelectorAll("#secChristmas a.btn")].find((a) =>
      /Enquire about Christmas on WhatsApp|WhatsApp 查詢聖誕工作坊/.test(a.textContent || "")
    );
    assert.ok(waBtn, "WhatsApp CTA missing");
    assert.equal(waBtn.getAttribute("data-action"), "whatsapp");
    assert.match(waBtn.getAttribute("href") || "", /^https:\/\/wa\.me\/85265808022\?text=/);
    assert.doesNotMatch(el.shadowRoot.innerHTML, /tel:/i);
    assert.doesNotMatch(el.shadowRoot.innerHTML, /2711\s*3006/);
    await win.happyDOM.abort();
    win.close();
  });
}

const HIGHLIGHT_TITLES = [
  "超級英雄戰鬥車（黏土）",
  "浮滑絨禮物盒（黏土）",
  "雪地小企鵝（黏土）",
  "亞克力立牌·聖誕篇（漫畫）",
  "冬日微景觀雪球（手工）",
  "彩虹之約·重生（手工）",
  "松鼠花環彩繪（塑膠彩繪）",
  "冬日聖誕手套派對（塑膠彩繪）",
  "冬日雪人夢幻夜（塑膠彩繪）",
  "Procreate x 水彩聖誕卡",
  "「袋」表心意（針織）",
  "甜甜蛋糕聖誕（肌理畫）",
];

for (const [lang, pathPrefix] of [
  ["en", ""],
  ["zh", "/zh"],
]) {
  test(`christmas-workshop-2026: 2025 highlights gallery (${lang})`, async () => {
    const { win, el } = await renderChristmasWorkshop(`${pathPrefix}/short-term-course/christmas-workshop-2026`);
    const root = el.shadowRoot;
    const section = root.querySelector("#highlights-2025");
    assert.ok(section, "highlights section missing");
    assert.equal(
      section.querySelector("h2").textContent,
      lang === "zh" ? "2025 聖誕工作坊作品回顧" : "2025 Christmas Workshop Highlights"
    );
    const workshops = root.querySelector("#workshops");
    const offer = root.querySelector(".offer");
    assert.ok(workshops.compareDocumentPosition(section) & 4, "gallery must follow workshop cards");
    assert.ok(section.compareDocumentPosition(offer) & 4, "gallery must precede offers/FAQ/final CTA");
    const imgs = [...section.querySelectorAll(".highlights-grid img")];
    assert.equal(imgs.length, 12);
    imgs.forEach((img, i) => {
      const src = img.getAttribute("src") || "";
      assert.match(src, /^https:\/\/static\.wixstatic\.com\/media\/d5ba93_[0-9a-f]+~mv2\.png\/v1\/fill\/w_540,h_675,/);
      assert.equal(img.getAttribute("loading"), "lazy");
      const alt = img.getAttribute("alt");
      assert.equal(
        alt,
        lang === "zh"
          ? `${HIGHLIGHT_TITLES[i]}｜2025 聖誕工作坊作品`
          : `2025 Christmas workshop student artwork – ${HIGHLIGHT_TITLES[i]}`
      );
    });
    assert.equal(section.querySelectorAll("figcaption").length, 0, "posters carry their own titles");
    const box = root.querySelector("#hl-lightbox");
    assert.ok(box.hidden);
    section.querySelectorAll("[data-highlight-open]")[2].click();
    assert.equal(box.hidden, false);
    assert.match(box.querySelector("img").getAttribute("src"), /w_1080,h_1350/);
    win.document.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Escape" }));
    assert.equal(box.hidden, true, "Esc closes lightbox");
    assert.doesNotMatch(section.innerHTML, /tel:/i);
    await win.happyDOM.abort();
    win.close();
  });
}

test("christmas-workshop-2026: highlights CSS is 4:5 cover, 4/2 columns", () => {
  assert.match(parentSrc, /\.highlights-grid\{display:grid;grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/);
  assert.match(parentSrc, /\.highlights-item img\{[^}]*aspect-ratio:4\/5;object-fit:cover/);
  assert.match(parentSrc, /@media\(max-width:950px\)\{\.highlights-grid\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
});

test("christmas-workshop-2026: 2025 highlight images return HTTP 200", async () => {
  const ids = [...parentSrc.matchAll(/imageId: '(d5ba93_[^']+)'/g)].map((m) => m[1]);
  assert.equal(ids.length, 12);
  for (const id of ids) {
    const res = await fetch(`https://static.wixstatic.com/media/${id}/v1/fill/w_540,h_675,al_c,q_80,enc_auto/${id}`, { method: "HEAD" });
    assert.equal(res.status, 200, id);
  }
});
