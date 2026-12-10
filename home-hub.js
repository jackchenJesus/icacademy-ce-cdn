/**
 * IC Academy Home – Custom Element
 * Tag name: home-hub
 * Version: 2026-12-04-v6 (homepage promo bar + hat positioned in unclipped header)
 * Full homepage including hero slideshow.
 * Full-bleed uses viewport-centered margin (same as trial-class-hub) to avoid sideways shift.
 * Locale via URL /zh, html lang, or attribute locale="en"|"zh" (default en).
 */
const WA_DEFAULT = "https://wa.me/85265808022";

/** Homepage promo strip (EN + ZH). Set enabled to false to hide without removing code. */
const HOME_PROMO_BAR = {
  enabled: true,
  text: {
    en: "NEWS!!!Let's come and join our FUN & JOY【2026 Christmas Workshop】",
    zh: "NEWS!!!快來參加我們的 FUN & JOY【2026 聖誕藝術工作坊】",
  },
  href: {
    en: "/short-term-course/christmas-workshop-2026",
    zh: "/zh/short-term-course/christmas-workshop-2026",
  },
};

function mediaUrl(id, w, h, q = 75) {
  return `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${h},al_c,q_${q},enc_auto/${id}`;
}

const IMG = {
  heroSm: mediaUrl("52f9c8_acddadfcc06c418eb615f04ada74af7c~mv2.webp", 640, 360, 70),
  hero: mediaUrl("52f9c8_acddadfcc06c418eb615f04ada74af7c~mv2.webp", 960, 540, 75),
  heroLg: mediaUrl("52f9c8_acddadfcc06c418eb615f04ada74af7c~mv2.webp", 1280, 720, 75),
  slide2: "https://static.wixstatic.com/media/52f9c8_b9bb1788d34745399a3f911317a0d04c~mv2.webp",
  slide2Portrait: mediaUrl("52f9c8_b9bb1788d34745399a3f911317a0d04c~mv2.webp", 1280, 2048, 82),
  slide3: mediaUrl("52f9c8_4df76b0d433f44a497ac2d27599f5ab4~mv2.webp", 1280, 900, 75),
  slide4: mediaUrl("52f9c8_fd533d189d654afb95c35e1673655f14~mv2.webp", 1280, 900, 75),
  slide5: mediaUrl("52f9c8_be5caf8324ad4f1ba7a9669560d6effd~mv2.webp", 1280, 900, 75),
  why: mediaUrl("52f9c8_e1f33e0934044b63af811d93578e25c5~mv2.webp", 800, 1000, 75),
};

const SLIDES = [IMG.heroLg, IMG.slide2, IMG.slide3, IMG.slide4, IMG.slide5];

const HERO_SLIDE_ALT = [
  {
    en: "Clay artwork of two Shiba Inu puppies under a rainbow, made at IC Academy",
    zh: "IC Academy 黏土作品：彩虹下的兩隻柴犬",
  },
  {
    en: "Student drawing of a soldier in tactical gear, displayed at IC Academy",
    zh: "IC Academy 學員作品：戰術裝備士兵畫像",
  },
  {
    en: "Student mixed-media drawing of a cat with flowers and apples, displayed at IC Academy",
    zh: "IC Academy 學員作品：貓、花卉與蘋果的混合媒材畫",
  },
  {
    en: "Student paintings of window views hanging in the IC Academy studio",
    zh: "IC Academy 畫室展出的窗景油畫作品",
  },
  {
    en: "Three framed student paintings of horses and a carousel hanging at IC Academy",
    zh: "IC Academy 畫室牆上三幅裝裱的馬兒與旋轉木馬學員作品",
  },
];

(function preloadHeroLcp() {
  try {
    if (document.querySelector("link[data-home-hub-hero-preload]")) return;
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = IMG.heroSm;
    link.setAttribute("fetchpriority", "high");
    link.setAttribute("imagesrcset", `${IMG.heroSm} 640w, ${IMG.hero} 960w, ${IMG.heroLg} 1280w`);
    link.setAttribute("imagesizes", "100vw");
    link.setAttribute("data-home-hub-hero-preload", "1");
    document.head.appendChild(link);
  } catch (e) {
    // ignore
  }
})();
/**
 * CLS guard (2026-12-09), release half. The footer is held out of layout by a Wix Custom Code
 * <style> in <head> (see README item 6, step B) until this attribute is set. Safe without the
 * Custom Code: the attribute is simply set and nothing changes.
 */
function icReleaseFooter() {
  try {
    document.documentElement.setAttribute("data-ic-home-ready", "1");
  } catch (e) {
    // ignore
  }
}

function icScheduleHubRest(host, paintRest, imgSelector) {
  const root = host && host.shadowRoot;
  if (!root) return;
  if (host._icRestTimer != null) {
    try {
      if (typeof cancelIdleCallback === "function") cancelIdleCallback(host._icRestTimer);
    } catch (e) {}
    clearTimeout(host._icRestTimer);
    host._icRestTimer = null;
  }
  const start = () => {
    const paint = () => {
      try { paintRest(); } catch (e) { try { console.error("[ic-hub] deferred paint failed", e); } catch (_) {} }
    };
    if (typeof requestIdleCallback === "function") {
      host._icRestTimer = requestIdleCallback(paint, { timeout: 3200 });
    } else {
      host._icRestTimer = setTimeout(paint, 1200);
    }
  };
  const img = imgSelector ? root.querySelector(imgSelector) : null;
  if (img && !img.complete) {
    img.addEventListener("load", start, { once: true });
    host._icRestTimer = setTimeout(start, 2200);
  } else start();
}

function icScheduleSoon(fn, timeoutMs) {
  if (typeof requestIdleCallback === "function") requestIdleCallback(fn, { timeout: timeoutMs || 2000 });
  else setTimeout(fn, 0);
}


const HIGHLIGHTS = [
  { en: "5-minute walk from Pui Ching Primary", zh: "培正小學附近，步行5分鐘" },
  { en: "School Net 34 families' top choice", zh: "34校網學童首選興趣班" },
  { en: "Creative art × visual arts training", zh: "創意藝術 × 視覺藝術課程" },
  { en: "Secondary Portfolio — end-to-end support", zh: "升中 Portfolio 一條龍支援" },
];

const WHY_CARDS = [
  {
    title: { en: "Stress relief × emotional expression", zh: "減壓 × 情緒表達" },
    body: {
      en: "Art-based tools to ease HKBPE anxiety and build healthy emotional habits",
      zh: "以藝術創作舒緩呈分試焦慮，建立健康情緒調節習慣",
    },
  },
  {
    title: { en: "Unbeatable location", zh: "地利之便" },
    body: {
      en: "Near Pui Ching — straight from school, no extra commute",
      zh: "培正附近，放學直達，免去接送奔波的家長負擔",
    },
  },
  {
    title: { en: "Achievement first", zh: "成就感優先" },
    body: {
      en: "Every child completes a piece they are proud of — every session, every time",
      zh: "每個孩子都能完成作品，每件作品都被認真對待",
    },
  },
  {
    title: { en: "Secondary Portfolio support", zh: "升中 Portfolio 支援" },
    body: {
      en: "Systematic skills training from foundational drawing to a competitive Portfolio",
      zh: "系統化訓練，由基礎素描到入學作品集全程指導",
    },
  },
];

const PATHWAYS = [
  {
    age: { en: "Age 3–5", zh: "3–5歲" },
    title: { en: "Early childhood creative art", zh: "幼兒創意啟蒙" },
    body: {
      en: "Sensory exploration, free mark-making, and a safe space for young children to grow in confidence and focus.",
      zh: "從感官探索到自由塗鴉，在安全的創作環境中建立孩子自信心與專注力。",
    },
    href: "/course/kids-art/visual-art-skills",
  },
  {
    age: { en: "Age 6–12", zh: "6–12歲" },
    title: { en: "Primary stress relief & emotional art", zh: "小學減壓 & 情緒表達" },
    body: {
      en: "Targeted support for HKBPE-era anxiety — using art to help children process emotions and find calm.",
      zh: "針對呈分試壓力，以藝術輔助孩子疏導焦慮，培養情緒調節能力。",
    },
    href: "/course/kids-art/creative-art-classes",
  },
  {
    age: { en: "Secondary +", zh: "中一起" },
    title: { en: "Teen Portfolio & professional skills", zh: "青少年升學 Portfolio" },
    body: {
      en: "Sketching, colour theory, and observational training — building a Portfolio that stands out at interview.",
      zh: "素描、色彩、觀察力系統訓練，協助學生建立具競爭力的入學作品集。",
    },
    href: "/course/kids-art/visual-art-class",
  },
];

const COMPARE_ROWS = [
  {
    label: { en: "Teaching focus", zh: "教學焦點" },
    typical: { en: "Technique and finished pictures", zh: "偏重技巧與完成作品" },
    ours: { en: "Creative art × visual arts training", zh: "創意表達 × 視覺藝術" },
  },
  {
    label: { en: "Feedback", zh: "課堂回饋" },
    typical: { en: "Grading, ranking, comparing work", zh: "常比較作品優劣、排名" },
    ours: { en: "No ranking — process observed, not scored", zh: "不排名、不評分，觀察創作過程" },
  },
  {
    label: { en: "Class size", zh: "每班人數" },
    typical: { en: "Larger groups", zh: "較大班教學" },
    ours: { en: "Max 6 (prep class max 4)", zh: "上限 6 人（幼兒預備班不多於 4 人）" },
  },
  {
    label: { en: "Location", zh: "地點" },
    typical: { en: "Extra commute after school", zh: "放學後需額外接送" },
    ours: { en: "Near Pui Ching — 5-minute walk", zh: "培正附近，步行約 5 分鐘" },
  },
  {
    label: { en: "Portfolio", zh: "升中作品集" },
    typical: { en: "Rarely structured for interviews", zh: "較少系統化升學支援" },
    ours: { en: "End-to-end secondary Portfolio support", zh: "升中 Portfolio 一條龍指導" },
  },
  {
    label: { en: "Materials", zh: "教材" },
    typical: { en: "Often charged separately", zh: "可能另收材料費" },
    ours: { en: "Professional materials included", zh: "專業教材已包含於學費" },
  },
];

const STORIES_EN = [
  {
    quote:
      "My daughter became very anxious in Primary 6. After three months here, she started sharing her feelings through her drawings — it opened something up in her.",
    name: "CM",
    role: "Pui Ching Primary parent",
  },
  {
    quote:
      "My son was terrified of 'drawing badly'. The teachers here never judge — they just guide. Now he looks forward to every single class.",
    name: "Mr Lam",
    role: "School Net 34 parent",
  },
  {
    quote:
      "The Portfolio programme was incredibly structured. The teachers knew exactly what each secondary school looks for — my son got into his first-choice school.",
    name: "Mrs Cheung",
    role: "Teen Portfolio programme parent",
  },
];

const STORIES_ZH = [
  {
    quote:
      "有一位小男孩，從小在父親眼中總是「做得不夠好」，無論是學業還是其他方面，他都缺乏自信。因為學校的需要，他開始參加我們的創意美術課。慢慢他不同了——他開始喜歡畫畫，而且越畫越好，發現原來自己是可以做得到的。每次完成作品時，臉上那份發自內心的微笑，連現在想起來也會笑。後來在畫展中他被選中公開展示作品，父親第一次由衷地讚賞自己的兒子。媽媽後來告訴我們：這段畫畫的經歷，不單改變了兒子，也改變了父親對兒子的看法，他們的關係也和諧了很多。",
    name: "培正小學家長",
    role: "真實家庭故事",
  },
  {
    quote:
      "喺自己未去 IC 學畫畫時，成日都會覺得小朋友畫嘅畫咁靚是否老師畫的而只不過小朋友填色而已。後來因為我媽媽（姚婆婆）在 IC 參加成人畫班，每次都帶著歡喜的心情跟家人朋友分享她的畫作，所以自己就提起了參加成人畫班的興趣，跟媽媽一起上堂，這已成為我倆的親子活動。而我亦證明了每幅美麗的圖畫確實是在 Andy Sir 的指導下完成的。謝謝 IC！",
    name: "Magnar媽媽",
    role: "34校網學童家長",
  },
  {
    quote: "Portfolio 課程非常有系統，老師清楚了解各中學的要求，兒子最後成功入讀心儀中學。",
    name: "張太",
    role: "升中 Portfolio 課程家長",
  },
];

const FAQ_EN = [
  {
    q: "My child has no drawing experience at all — can they still join?",
    a: "Absolutely. Every IC Academy programme starts from zero. Our teachers design a personalised learning path based on each child's developmental stage. We especially welcome children who have never held a paintbrush — creativity grows best when it begins from joy, not pressure.",
  },
  {
    q: "How does art actually help with HKBPE exam stress?",
    a: "Regular art-making can help children unwind. Our sessions give them space to express themselves through drawing and painting — easing tension around academic performance so they can face assessments from a calmer place.",
  },
  {
    q: "When should we start preparing a secondary school Portfolio?",
    a: "We recommend beginning in the second term of Primary 5. Starting early gives your child time to accumulate a body of work, develop technical skills, and — with teacher guidance — build a Portfolio that reflects genuine personal voice rather than last-minute cramming.",
  },
  {
    q: "What is the absence policy, and do we need to supply our own materials?",
    a: "We offer a flexible catch-up class arrangement for absences. Professional art materials are provided by the centre — no separate purchases needed. For fees and scheduling, WhatsApp us or visit the trial class page.",
  },
];

const FAQ_ZH = [
  {
    q: "關於我們的團隊，我們的師資？",
    a: "老師們畢業於英國、美國、香港、台灣、澳門等大學；除廣東話外，也能以流利英語、普通話授課。85% 的老師具備 5 年以上教學經驗，團隊包括漫畫家、水墨畫導師，以及作品被立法會、英國牛津大學及各地收藏家收藏的藝術家。",
  },
  {
    q: "你們的課程有分級嗎？",
    a: "有。主要分為三個階段：視藝技巧（約 3–7 歲）、創意美術（約 8–12 歲）、綜合美術（約 13 歲或以上）。我們會按小朋友程度建議最合適的起點。",
  },
  {
    q: "每班有多少人？",
    a: "我們堅持小班教學，課程上限是 6 人。3–5 歲視藝技巧預備班為確保安全及更有效指導，每班不多於 4 人。",
  },
  {
    q: "完成一個作品要多久？",
    a: "視藝技巧課程不多於 2 堂、創意美術約 3–4 堂；綜合美術約 4–6 堂或以上。大型或比賽／升學作品可按個別需要調整。",
  },
  {
    q: "每一節上課時間及上課時間表？",
    a: "課堂均為 60 分鐘一節，綜合美術課程為 70 分鐘一節。每星期超過 20 個時段任擇。",
  },
  {
    q: "學費是多少？還有其他雜費嗎？",
    a: "除學費外沒有額外收費，教材和用品已包含於學費內。建議自備圍裙和手袖（亦可於本中心購買）。",
  },
  {
    q: "學費是怎麼計算的？",
    a: "月費制，按當月實際上課堂數計算（如該月有 4 個星期一，就交 4 堂費用），公眾假期不計算在內。",
  },
];

const TAGS = [
  { en: "Ho Man Tin art class", zh: "何文田兒童畫班", href: "/course-hub" },
  { en: "children's art near Pui Ching", zh: "培正附近畫班", href: "/course-hub" },
  { en: "HKBPE stress relief", zh: "呈分試減壓", href: "/homantin-children-art-trial" },
  { en: "School Net 34 after-school", zh: "何文田興趣班推薦", href: "/course-hub" },
  { en: "build children's confidence", zh: "提升自信心", href: "/homantin-children-art-trial" },
  { en: "secondary Portfolio Hong Kong", zh: "升中 Portfolio", href: "/course/kids-art/visual-art-class" },
  { en: "children's creative art", zh: "兒童創意美術", href: "/homantin-children-art-trial" },
];

const STYLES = `
:host {
  display: block;
  width: 100% !important;
  max-width: 100% !important;
  min-width: 0;
  min-height: 1px;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  position: relative;
  --bg: #ffffff;
  --bg-soft: #f4f8f9;
  --surface: #ffffff;
  --ink: #162b48;
  --muted: #4a5568;
  --line: #e2e8f0;
  --navy: #162b48;
  --coral: #ff8e8e;
  --coral-deep: #f05a5a;
  --coral-soft: #fff0f0;
  --teal: #00a9b7;
  --teal-deep: #008f9b;
  --teal-soft: #e8f7f8;
  --title-chip: rgba(255, 240, 240, 0.92);
  --check: #00a9b7;
  --radius: 18px;
  --shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
  --font: "PingFang TC", "Microsoft JhengHei", "Noto Sans TC", "Segoe UI", sans-serif;
  color: var(--ink);
  font-family: var(--font);
  line-height: 1.7;
  font-size: 16px;
  background: var(--bg);
  overflow-x: visible;
  height: auto !important;
  min-height: 0 !important;
}
:host([data-fullbleed="1"]) {
  border-radius: 0 !important;
  box-shadow: none !important;
}
*, *::before, *::after { box-sizing: border-box; }
a { color: inherit; }
img { max-width: 100%; display: block; }
.hub { width: 100%; max-width: 100%; min-width: 0; margin: 0; padding: 0; overflow-x: visible; }
.wrap { width: min(1200px, calc(100% - 48px)); max-width: 1200px; margin: 0 auto; }
.section { padding: 64px 0; background: var(--bg); width: 100%; }
.section-soft { background: var(--bg-soft); }
.kicker {
  color: var(--teal);
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  font-size: 0.82rem;
  margin: 0 0 10px;
  text-align: center;
}
.section-title {
  text-align: center;
  font-size: clamp(1.55rem, 3vw, 2rem);
  font-weight: 800;
  margin: 0 0 12px;
}
.section-lead {
  text-align: center;
  color: var(--muted);
  max-width: 52ch;
  margin: 0 auto 36px;
  font-size: 1.02rem;
}
h1, h2, h3 { line-height: 1.28; margin: 0 0 12px; font-weight: 800; }
.btn-row { display: flex; flex-wrap: wrap; gap: 14px; }
.btn {
  appearance: none; border: 0; border-radius: 999px; min-height: 50px;
  padding: 12px 28px; font: inherit; font-weight: 700; cursor: pointer;
  text-decoration: none; display: inline-flex; align-items: center; justify-content: center;
  transition: transform .15s ease, background .15s ease;
}
.btn:hover { transform: translateY(-1px); }
.btn:focus-visible { outline: 3px solid rgba(0,169,183,.35); outline-offset: 3px; }
.btn-navy { background: var(--navy); color: #fff; }
.btn-navy:hover { background: #0f1f36; }
.btn-coral { background: var(--coral); color: #fff; }
.btn-coral:hover { background: var(--coral-deep); }
.btn-outline-navy {
  background: #fff; color: var(--navy); border: 2px solid var(--navy);
}
.btn-outline-white { background: transparent; color: #fff; border: 2px solid #fff; }

.promo-bar { width: 100%; box-sizing: border-box; background: #f5b7c0; border-bottom: 1px solid rgba(24,45,60,.08); }
.promo-link { display: flex; align-items: flex-start; gap: 10px; max-width: 1440px; margin: 0 auto; padding: 10px 16px; box-sizing: border-box; color: #182d3c; text-decoration: underline; text-underline-offset: 2px; font-size: 15px; line-height: 1.45; font-weight: 600; font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; }
.promo-link:hover, .promo-link:focus-visible { color: #0f1f2a; }
.promo-icon { flex: 0 0 20px; width: 20px; height: 20px; margin-top: 1px; }
.promo-icon svg { display: block; width: 100%; height: 100%; }
.promo-text { flex: 1 1 auto; min-width: 0; }
@media (min-width: 900px) { .promo-link { padding: 11px 28px; font-size: 16px; align-items: center; } .promo-icon { margin-top: 0; } }

.hero {
  position: relative; width: 100%;
  min-height: clamp(520px, 68vw, 680px);
  display: flex; align-items: center; overflow: hidden; background: #f3f3f3;
}
.hero-slides { position: absolute; inset: 0; }
.hero-slides img {
  position: absolute; inset: 0; width: 100%; height: 100%;
  object-fit: cover; object-position: center;
  opacity: 0; transition: opacity .7s ease;
}
.hero-slides img.is-active { opacity: 1; }
.hero-slides::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(90deg, rgba(255,255,255,.94) 0%, rgba(255,255,255,.82) 40%, rgba(255,255,255,.28) 72%, rgba(255,255,255,.12) 100%);
}
.hero .wrap { position: relative; z-index: 1; padding: 72px 0 88px; }
.hero-eyebrow { margin: 0 0 16px; color: var(--muted); font-weight: 700; font-size: 0.98rem; }
.hero-title-chip {
  display: block; background: var(--title-chip); border-radius: 22px;
  padding: 20px 24px 18px; margin: 0 0 16px; max-width: min(680px, 100%);
}
.hero-title-chip h1 {
  margin: 0; font-size: clamp(1.55rem, 3.6vw, 2.35rem); line-height: 1.32; word-break: keep-all;
}
.hero-sub { margin: 8px 0 0; font-size: clamp(1.15rem, 2.4vw, 1.55rem); font-weight: 800; color: var(--navy); }
.hero-lead { margin: 0 0 24px; max-width: 40em; color: var(--muted); }
.hero-points {
  display: grid; gap: 8px 28px; margin-top: 28px;
  color: var(--teal-deep); font-weight: 700; font-size: 0.95rem;
}
@media (min-width: 720px) { .hero-points { grid-template-columns: 1fr 1fr; max-width: 44rem; } }
.hero-nav {
  position: absolute; z-index: 2; left: 0; right: 0; bottom: 22px;
  display: flex; align-items: center; justify-content: center; gap: 10px;
}
.hero-dot {
  width: 10px; height: 10px; border-radius: 50%; border: 0;
  background: #ffc4c4; cursor: pointer; padding: 0;
}
.hero-dot[aria-current="true"] { background: var(--coral); transform: scale(1.15); }
.hero-arrow {
  position: absolute; z-index: 2; top: 50%; transform: translateY(-50%);
  width: 44px; height: 44px; border: 0; border-radius: 50%;
  background: rgba(255,255,255,.75); color: var(--coral-deep);
  font-size: 1.4rem; cursor: pointer; line-height: 1;
}
.hero-arrow.prev { left: 12px; }
.hero-arrow.next { right: 12px; }

.why-grid {
  display: grid; gap: 16px;
}
@media (min-width: 800px) { .why-grid { grid-template-columns: repeat(2, 1fr); } }
.why-card {
  background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius);
  padding: 22px 22px 20px; box-shadow: var(--shadow);
}
.why-card h3 { margin: 0 0 8px; color: var(--navy); }
.why-card p { margin: 0; color: var(--muted); }
.detail {
  display: grid; gap: 36px; align-items: center; margin-top: 36px;
}
@media (min-width: 900px) { .detail { grid-template-columns: 1.15fr 0.85fr; gap: 48px; } }
.detail-media {
  border-radius: 22px; overflow: hidden; box-shadow: var(--shadow); background: #eee;
  aspect-ratio: 4 / 5; max-height: 480px;
}
.detail-media img { width: 100%; height: 100%; object-fit: cover; }

.path-grid {
  display: grid; gap: 18px;
}
@media (min-width: 860px) { .path-grid { grid-template-columns: repeat(3, 1fr); } }
.path-card {
  background: #fff; border: 1px solid var(--line); border-radius: 20px;
  padding: 24px 22px 22px; text-decoration: none; display: flex; flex-direction: column;
  box-shadow: var(--shadow); min-height: 100%;
}
.path-card:hover { transform: translateY(-2px); }
.path-age {
  display: inline-flex; align-self: flex-start; background: var(--coral-soft);
  color: var(--coral-deep); border-radius: 999px; padding: 4px 12px;
  font-size: 0.86rem; font-weight: 800; margin-bottom: 12px;
}
.path-card h3 { font-size: 1.12rem; }
.path-card p { margin: 0 0 16px; color: var(--muted); flex: 1; }
.path-card span { color: var(--teal); font-weight: 800; }

.compare-table { width: 100%; border-collapse: collapse; display: none; }
.compare-cards { display: grid; gap: 14px; }
@media (min-width: 860px) {
  .compare-table { display: table; background: #fff; border-radius: 16px; overflow: hidden; }
  .compare-cards { display: none; }
}
.compare-table th, .compare-table td {
  text-align: left; padding: 14px 16px; border-bottom: 1px solid var(--line); vertical-align: top;
}
.compare-table th { background: #f0fafb; color: var(--teal-deep); font-size: 0.92rem; }
.compare-table td:last-child { font-weight: 700; color: var(--navy); }
.compare-card {
  background: var(--surface); border: 1px solid var(--line); border-radius: 16px; padding: 20px;
}
.compare-row {
  display: grid; grid-template-columns: 6em 1fr; gap: 10px; padding: 10px 0;
  border-bottom: 1px solid var(--line);
}
.compare-row:last-child { border-bottom: 0; }
.compare-label { font-size: 0.82rem; color: var(--muted); font-weight: 600; }

.story-grid { display: grid; gap: 18px; }
@media (min-width: 860px) { .story-grid { grid-template-columns: repeat(3, 1fr); } }
.story {
  background: #fff; border: 1px solid var(--line); border-radius: 20px;
  padding: 24px; box-shadow: var(--shadow); display: flex; flex-direction: column;
}
.story p { margin: 0 0 18px; color: var(--ink); flex: 1; }
.avatar {
  width: 42px; height: 42px; border-radius: 50%; background: var(--teal-soft);
  color: var(--teal-deep); display: inline-flex; align-items: center; justify-content: center;
  font-weight: 800; margin-right: 10px;
}
.story-meta { display: flex; align-items: center; }
.story-meta strong { display: block; }
.story-meta span { color: var(--muted); font-size: 0.9rem; }

.find-grid {
  display: grid; gap: 16px;
}
@media (min-width: 800px) { .find-grid { grid-template-columns: repeat(3, 1fr); } }
.find-card {
  background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 20px;
}
.find-card h3 { margin: 0 0 8px; font-size: 1.05rem; color: var(--teal-deep); }
.find-card p, .find-card ul { margin: 0; color: var(--muted); }
.find-card ul { padding-left: 1.1rem; }

.trial {
  background: var(--coral-soft); border-radius: 28px;
  padding: clamp(32px, 6vw, 52px) clamp(22px, 5vw, 48px); text-align: center;
}
.trial h2 { margin: 0 0 14px; font-size: clamp(1.45rem, 3vw, 1.9rem); }
.trial p { margin: 0 auto 22px; max-width: 46ch; color: var(--muted); }
.trial .btn-row { justify-content: center; }

.tags { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
.tag {
  border: 0; border-radius: 999px; background: var(--teal-soft); color: var(--teal-deep);
  padding: 8px 14px; font-weight: 700; font-size: 0.9rem; text-decoration: none;
}

.faq-list { max-width: 820px; margin: 0 auto; }
.faq-item { padding: 22px 0; border-bottom: 1px solid #e5e5e5; }
.faq-item:first-child { border-top: 1px solid #e5e5e5; }
.faq-q { margin: 0 0 8px; font-weight: 800; font-size: 1.05rem; }
.faq-a { margin: 0; color: var(--muted); font-size: 0.98rem; }

.final {
  background: var(--teal); color: #fff; text-align: center;
  padding: 64px 20px; width: 100%; margin: 0; border: 0; border-radius: 0;
}
.final h2 { color: #fff; font-size: clamp(1.55rem, 3vw, 2rem); margin: 0 0 12px; }
.final p { color: rgba(255,255,255,.92); max-width: 42ch; margin: 0 auto 28px; }
.final .btn-row { justify-content: center; }

@media (max-width: 640px) {
  :host { font-size: 14px; }
  h1, .hero-title-chip h1, .hero h1 { font-size: 1.5em !important; line-height: 1.35; }
  h2, .section-title, .final h2, .detail h2, .trial h2, .form-card h2, .info-card h2 { font-size: 1.32em !important; }
  h3, .faq-q, .card-body h3, .path-step h3, .method h3 { font-size: 1.06em !important; }
  .hero-sub { font-size: 1.1em !important; }
  p, li, .section-lead, .hero-lead, .faq-a, .card-body p, .path-step p, .final p, .detail-lead, .hero-points { font-size: 1em !important; }
  .hero-eyebrow, .kicker, .crumbs, .trust-item span { font-size: 0.92em !important; }
  .btn { font-size: 1em !important; }
  .hero .wrap { padding: 40px 0 80px; }
  .btn-row { flex-direction: column; align-items: stretch; }
  .btn { width: 100%; }
  .compare-row { grid-template-columns: 1fr; gap: 4px; }
  .hero-arrow { display: none; }
}
`;

class HomeHub extends HTMLElement {
  static get observedAttributes() {
    return ["wa-url", "locale"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._slide = 0;
    this._timer = null;
    this._onClick = this._onClick.bind(this);
    this._applyFullBleedCss = this._applyFullBleedCss.bind(this);
  }


  _startChristmasEffects() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (document.getElementById("icacademy-christmas-snow")) return;

    const style = document.createElement("style");
    style.id = "icacademy-christmas-style";
    style.textContent = `
      #icacademy-christmas-snow{position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;z-index:9998;pointer-events:none;opacity:.72}
      .icacademy-santa-hat{position:absolute;width:44px;height:40px;z-index:10000;pointer-events:auto;cursor:pointer;filter:drop-shadow(0 2px 2px rgba(24,45,60,.18));transform:rotate(10deg);transform-origin:bottom center}
      .icacademy-santa-hat svg{display:block;width:100%;height:100%}
    `;
    document.head.appendChild(style);

    const canvas = document.createElement("canvas");
    canvas.id = "icacademy-christmas-snow";
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.pointerEvents = "none";
    document.body.appendChild(canvas);
    this._xmasCanvas = canvas;
    this._xmasCtx = canvas.getContext("2d", { alpha: true });
    this._xmasFlakes = [];
    this._xmasHat = document.createElement("a");
    this._xmasHat.className = "icacademy-santa-hat";
    this._xmasHat.href = (this.isEn ? "" : "/zh") + "/short-term-course/christmas-workshop-2026";
    this._xmasHat.setAttribute("aria-label", this.isEn ? "Christmas workshops" : "聖誕工作坊");
    this._xmasHat.innerHTML = '<svg viewBox="0 0 48 42" xmlns="http://www.w3.org/2000/svg"><path d="M5 30 18 7c2-4 7-4 9 0l12 23Z" fill="#d7353d"/><path d="M15 14 30 30h-9L11 22Z" fill="#ef5350"/><path d="M4 28c8-3 27-3 40 0l-1 7c-11-3-28-3-38 0Z" fill="#fff"/><path d="M5 31c10-3 28-3 38 0l-.4 4c-12-3-26-3-37 0Z" fill="#f5f2ee"/><circle cx="29.5" cy="5.5" r="5" fill="#fff"/></svg>';

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      this._xmasCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = w < 700 ? 32 : 72;
      this._xmasFlakes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1 + Math.random() * 2.2,
        v: .35 + Math.random() * 1.05,
        drift: (Math.random() - .5) * .55,
        a: .24 + Math.random() * .52
      }));
      this._positionChristmasHat();
    };
    this._xmasResize = resize;
    window.addEventListener("resize", resize, { passive: true });
    resize();

    const tick = () => {
      if (!this._xmasCtx || !this._xmasCanvas) return;
      const ctx = this._xmasCtx;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      for (const flake of this._xmasFlakes) {
        ctx.beginPath();
        ctx.fillStyle = "rgba(255,255,255," + flake.a + ")";
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fill();
        flake.y += flake.v;
        flake.x += flake.drift + Math.sin(flake.y / 42) * .22;
        if (flake.y > h + 6) { flake.y = -6; flake.x = Math.random() * w; }
        if (flake.x < -6) flake.x = w + 6;
        if (flake.x > w + 6) flake.x = -6;
      }
      this._xmasFrame = window.requestAnimationFrame(tick);
    };
    this._xmasTick = tick;
    tick();
  }

  _positionChristmasHat() {
    if (!this._xmasHat) return;
    const header = document.getElementById("SITE_HEADER") || document.querySelector("header");
    const logo = header && (header.querySelector('a[href="/"] img, a[href="https://www.icacademy.com.hk/"] img, [data-testid="site-logo"] img, img[alt*="logo" i]') || header.querySelector('a[href="/"] img, a[href="https://www.icacademy.com.hk/"] img'));
    if (!logo || !header) { this._xmasHat.style.display = "none"; return; }
    if (this._xmasHatHost !== header) {
      if (this._xmasHatHost && this._xmasHatOriginalPosition !== null) this._xmasHatHost.style.position = this._xmasHatOriginalPosition;
      this._xmasHatHost = header;
      this._xmasHatOriginalPosition = header.style.position;
      if (window.getComputedStyle(header).position === "static") header.style.position = "relative";
      header.appendChild(this._xmasHat);
    }
    const logoRect = logo.getBoundingClientRect();
    const headerRect = header.getBoundingClientRect();
    if (!logoRect.width || !logoRect.height) { this._xmasHat.style.display = "none"; return; }
    const size = Math.max(30, Math.min(44, logoRect.width * .14));
    this._xmasHat.style.width = size + "px";
    this._xmasHat.style.height = (size * .91) + "px";
    this._xmasHat.style.left = (logoRect.right - headerRect.left - size * .72) + "px";
    this._xmasHat.style.top = (logoRect.top - headerRect.top - size * .42) + "px";
    this._xmasHat.style.display = "block";
  }
  _stopChristmasEffects() {
    if (this._xmasFrame) window.cancelAnimationFrame(this._xmasFrame);
    if (this._xmasResize) {
      window.removeEventListener("resize", this._xmasResize);
    }
    if (this._xmasCanvas) this._xmasCanvas.remove();
    if (this._xmasHatHost && this._xmasHatOriginalPosition !== null) this._xmasHatHost.style.position = this._xmasHatOriginalPosition;
    if (this._xmasHat) this._xmasHat.remove();
    const style = document.getElementById("icacademy-christmas-style");
    if (style) style.remove();
    this._xmasCanvas = null;
    this._xmasCtx = null;
    this._xmasHat = null;
    this._xmasFrame = null;
  }

  _injectPromoBarStyles() {
    if (document.getElementById("icacademy-home-promo-style")) return;
    const style = document.createElement("style");
    style.id = "icacademy-home-promo-style";
    style.textContent = `
      .icacademy-home-promo{width:100vw;max-width:100%;box-sizing:border-box;background:#f5b7c0;border-bottom:1px solid rgba(24,45,60,.08);position:relative;z-index:9990;overflow-x:clip}
      .icacademy-home-promo__link{display:flex;align-items:flex-start;gap:10px;width:100%;max-width:min(1440px,100%);min-width:0;box-sizing:border-box;margin:0 auto;padding:10px 16px;color:#182d3c;text-decoration:none;font-size:15px;line-height:1.45;font-weight:600;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif}
      .icacademy-home-promo__link:hover,.icacademy-home-promo__link:focus-visible{color:#0f1f2a}
      .icacademy-home-promo__icon{flex:0 0 20px;width:20px;height:20px;margin-top:1px}
      .icacademy-home-promo__icon svg{display:block;width:100%;height:100%}
      .icacademy-home-promo__text{flex:1 1 auto;min-width:0;white-space:normal;overflow-wrap:anywhere;word-break:break-word;text-decoration:underline;text-underline-offset:2px}
      @media (min-width:900px){.icacademy-home-promo__link{padding:11px 28px;font-size:16px;align-items:center}.icacademy-home-promo__icon{margin-top:0}}
      @media (max-width:480px){#SITE_HEADER,#masterPage,#PAGES_CONTAINER,#SITE_PAGES{width:100%!important;max-width:100vw!important;overflow-x:clip!important}}
    `;
    document.head.appendChild(style);
  }

  _promoBarIconSvg() {
    return '<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="10" cy="10" r="8.25" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 6.2v.35M9.15 9.25h1.7L9.9 13.8h.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  _syncPromoBarContent() {
    if (!this._promoBar || !this._promoLink || !this._promoText) return;
    const text = this.isEn ? HOME_PROMO_BAR.text.en : HOME_PROMO_BAR.text.zh;
    const href = this.isEn ? HOME_PROMO_BAR.href.en : HOME_PROMO_BAR.href.zh;
    this._promoLink.href = href;
    this._promoLink.setAttribute("aria-label", text);
    this._promoText.textContent = text;
    this._promoBar.setAttribute("aria-label", this.isEn ? "News and promotions" : "最新消息及推廣");
  }

  _attachPromoBarDom() {
    if (!this._promoBar) return false;
    const header = document.getElementById("SITE_HEADER") || document.querySelector("header");
    if (!header || !header.parentElement) return false;
    const pages = document.getElementById("PAGES_CONTAINER");
    if (pages && header.nextElementSibling === pages) {
      if (this._promoBar.nextElementSibling !== pages) {
        header.parentElement.insertBefore(this._promoBar, pages);
      }
    } else if (header.nextElementSibling !== this._promoBar) {
      header.insertAdjacentElement("afterend", this._promoBar);
    }
    return true;
  }

  _schedulePromoBarMount(attempt = 0) {
    if (!HOME_PROMO_BAR.enabled || !this.isConnected) return;
    if (this._attachPromoBarDom()) {
      if (this._promoRetryTimer) {
        clearTimeout(this._promoRetryTimer);
        this._promoRetryTimer = null;
      }
      return;
    }
    if (attempt >= 12) return;
    this._promoRetryTimer = window.setTimeout(() => this._schedulePromoBarMount(attempt + 1), 250);
  }

  _startPromoBar() {
    if (!HOME_PROMO_BAR.enabled) return;
    this._injectPromoBarStyles();
    if (!this._promoBar) {
      const bar = document.createElement("div");
      bar.id = "icacademy-home-promo";
      bar.className = "icacademy-home-promo";
      bar.setAttribute("role", "region");
      const link = document.createElement("a");
      link.className = "icacademy-home-promo__link";
      link.addEventListener("click", () => {
        this._emitCta("course", link.getAttribute("href"));
      });
      const icon = document.createElement("span");
      icon.className = "icacademy-home-promo__icon";
      icon.setAttribute("aria-hidden", "true");
      icon.innerHTML = this._promoBarIconSvg();
      const text = document.createElement("span");
      text.className = "icacademy-home-promo__text";
      link.append(icon, text);
      bar.appendChild(link);
      this._promoBar = bar;
      this._promoLink = link;
      this._promoText = text;
    }
    this._syncPromoBarContent();
    this._schedulePromoBarMount();
    if (!this._promoResize) {
      this._promoResize = () => {
        if (this._promoBar) {
          const vw = this._viewportWidth();
          if (vw) this._promoBar.style.setProperty("width", `${vw}px`, "important");
        }
      };
      window.addEventListener("resize", this._promoResize, { passive: true });
    }
    this._promoResize();
  }

  _stopPromoBar() {
    if (this._promoResize) {
      window.removeEventListener("resize", this._promoResize);
      this._promoResize = null;
    }
    if (this._promoRetryTimer) {
      clearTimeout(this._promoRetryTimer);
      this._promoRetryTimer = null;
    }
    if (this._promoBar) this._promoBar.remove();
    this._promoBar = null;
    this._promoLink = null;
    this._promoText = null;
    const style = document.getElementById("icacademy-home-promo-style");
    if (style) style.remove();
  }

  connectedCallback() {
    this.render();
    icScheduleSoon(() => this._applyFullBleedCss(), 1500);
    this._startChristmasEffects();
    this.shadowRoot.addEventListener("click", this._onClick);
    window.addEventListener("resize", this._applyFullBleedCss);
    window.addEventListener("orientationchange", this._applyFullBleedCss);
    const startSlideshow = () => this._startSlideshow();
    if (typeof requestIdleCallback === "function") requestIdleCallback(startSlideshow, { timeout: 8000 });
    else window.setTimeout(startSlideshow, 4000);
    window.setTimeout(() => this._collapseTrailingGap(), 50);
    window.setTimeout(() => this._collapseTrailingGap(), 400);
    window.setTimeout(() => this._collapseTrailingGap(), 1200);
  }

  disconnectedCallback() {
    window.clearTimeout(this._icFooterTimer);
    if (this._icRestTimer != null) {
      try { if (typeof cancelIdleCallback === "function") cancelIdleCallback(this._icRestTimer); } catch (e) {}
      clearTimeout(this._icRestTimer);
      this._icRestTimer = null;
    }
    this._stopChristmasEffects();
    this._stopPromoBar();
    this.shadowRoot.removeEventListener("click", this._onClick);
    window.removeEventListener("resize", this._applyFullBleedCss);
    window.removeEventListener("orientationchange", this._applyFullBleedCss);
    this._stopSlideshow();
    const bleed = document.getElementById("home-hub-page-bleed");
    if (bleed) bleed.remove();
  }

  attributeChangedCallback() {
    if (this.isConnected) {
      this.render();
      if (HOME_PROMO_BAR.enabled) {
        if (this._xmasHat) {
          this._xmasHat.href = (this.isEn ? "" : "/zh") + "/short-term-course/christmas-workshop-2026";
          this._xmasHat.setAttribute("aria-label", this.isEn ? "Christmas workshops" : "聖誕工作坊");
        }
      }
    }
  }

  get waUrl() {
    return this.getAttribute("wa-url") || WA_DEFAULT;
  }

  get localeCode() {
    try {
      const href = String((window.location && (window.location.href || window.location.pathname)) || "");
      if (/\/zh(\/|$|\?|#)/i.test(href)) return "zh";
    } catch (e) {}
    try {
      const lang = String(
        (document.documentElement && (document.documentElement.getAttribute("lang") || document.documentElement.lang)) || ""
      ).toLowerCase();
      if (lang.startsWith("zh")) return "zh";
    } catch (e) {}
    const attr = String(this.getAttribute("locale") || "").toLowerCase();
    if (attr.startsWith("zh")) return "zh";
    if (attr.startsWith("en")) return "en";
    return "en";
  }

  get isEn() {
    return this.localeCode !== "zh";
  }

  path(slug) {
    return this.isEn ? slug : `/zh${slug}`;
  }

  pick(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return this.isEn ? obj.en : obj.zh;
  }

  _waPrefill(text) {
    return `${this.waUrl}?text=${encodeURIComponent(text)}`;
  }

  _injectPageBleedCss() {
    const id = "home-hub-page-bleed";
    if (document.getElementById(id)) return;
    const style = document.createElement("style");
    style.id = id;
    style.textContent = `
      html, body {
        overflow-x: hidden !important;
      }
      home-hub {
        display: block !important;
        box-sizing: border-box !important;
        height: auto !important;
        min-height: 0 !important;
        padding: 0 !important;
        border-radius: 0 !important;
        box-shadow: none !important;
      }
      #SITE_PAGES,
      #PAGES_CONTAINER,
      #SITE_FOOTER,
      #masterPage {
        overflow: visible !important;
        overflow-x: visible !important;
        max-width: none !important;
      }
      #SITE_PAGES, #PAGES_CONTAINER, .wixui-page {
        min-height: 0 !important;
        padding-bottom: 0 !important;
        margin-bottom: 0 !important;
      }
      #SITE_FOOTER {
        margin-top: 0 !important;
        margin-left: 0 !important;
        margin-right: 0 !important;
        width: 100% !important;
        max-width: none !important;
      }
    `;
    document.head.appendChild(style);
  }

  _syncFullBleedWidthRule(vw) {
    if (!vw) return;
    const id = "home-hub-bleed-width";
    let style = document.getElementById(id);
    if (!style) {
      style = document.createElement("style");
      style.id = id;
      document.head.appendChild(style);
    }
    style.textContent = `html body home-hub[data-fullbleed="1"]{width:${vw}px!important;max-width:${vw}px!important;min-width:0!important}`;
  }

  _viewportWidth() {
    return document.documentElement.clientWidth || window.innerWidth || 0;
  }

  _collapseTrailingGap() {
    try {
      this.style.setProperty("height", "auto", "important");
      this.style.setProperty("min-height", "0", "important");

      let el = this.parentElement;
      for (let i = 0; i < 10 && el; i++) {
        el.style.setProperty("min-height", "0", "important");
        el.style.setProperty("height", "auto", "important");
        el.style.setProperty("padding-bottom", "0", "important");
        el.style.setProperty("margin-bottom", "0", "important");
        const id = el.id || "";
        const tag = (el.tagName || "").toLowerCase();
        if (tag === "main" || id === "SITE_PAGES" || id === "PAGES_CONTAINER" || id === "masterPage") break;
        el = el.parentElement;
      }

      const pages = document.getElementById("SITE_PAGES") || document.getElementById("PAGES_CONTAINER");
      const footer = document.getElementById("SITE_FOOTER");
      if (footer) {
        footer.style.setProperty("margin-top", "0", "important");
      }
      if (!pages || !footer) return;

      let node = this;
      while (node && node.parentElement && node.parentElement !== pages) {
        node = node.parentElement;
      }
      if (!node || node.parentElement !== pages) return;

      let sib = node.nextElementSibling;
      while (sib && sib !== footer) {
        const next = sib.nextElementSibling;
        const text = (sib.textContent || "").replace(/\s+/g, "");
        if (text.length < 8) {
          sib.style.setProperty("display", "none", "important");
          sib.style.setProperty("height", "0", "important");
          sib.style.setProperty("min-height", "0", "important");
          sib.style.setProperty("margin", "0", "important");
          sib.style.setProperty("padding", "0", "important");
        }
        sib = next;
      }
    } catch (e) {
      // ignore
    }
  }

  _applyFullBleedCss() {
    try {
      this._injectPageBleedCss();
      this.style.removeProperty("left");
      this.style.removeProperty("right");
      this.style.removeProperty("transform");

      const vw = this._viewportWidth();
      if (!vw) return;

      this.setAttribute("data-fullbleed", "1");
      this._syncFullBleedWidthRule(vw);
      this.style.setProperty("position", "relative", "important");
      this.style.setProperty("left", "0", "important");
      this.style.setProperty("width", `${vw}px`, "important");
      this.style.setProperty("max-width", `${vw}px`, "important");
      this.style.setProperty("min-width", `${vw}px`, "important");
      let marginLeft = `calc(50% - ${vw / 2}px)`;
      try {
        const parentW = this.parentElement && this.parentElement.getBoundingClientRect().width;
        if (parentW > vw + 2) marginLeft = "0";
      } catch (e) {}
      this.style.setProperty("margin-left", marginLeft, "important");
      this.style.setProperty("margin-right", "0", "important");
      this.style.setProperty("padding", "0", "important");
      this.style.setProperty("height", "auto", "important");
      this.style.setProperty("min-height", "0", "important");
      this.style.setProperty("box-sizing", "border-box", "important");
      this.style.setProperty("overflow-x", "visible", "important");
      this.style.setProperty("border-radius", "0", "important");
      this.style.setProperty("box-shadow", "none", "important");

      let el = this.parentElement;
      for (let i = 0; i < 8 && el; i++) {
        const tag = (el.tagName || "").toLowerCase();
        const id = el.id || "";
        if (tag === "body" || tag === "html") break;
        el.style.setProperty("overflow", "visible", "important");
        el.style.setProperty("overflow-x", "visible", "important");
        el.style.setProperty("max-width", "none", "important");
        el.style.setProperty("width", "100%", "important");
        el.style.setProperty("margin-left", "0", "important");
        el.style.setProperty("margin-right", "0", "important");
        el.style.setProperty("padding-left", "0", "important");
        el.style.setProperty("padding-right", "0", "important");
        el.style.setProperty("border-radius", "0", "important");
        el.style.setProperty("left", "0", "important");
        el.style.setProperty("min-height", "0", "important");
        if (tag === "main" || id === "SITE_PAGES" || id === "PAGES_CONTAINER" || id === "masterPage") break;
        el.style.setProperty("height", "auto", "important");
        el = el.parentElement;
      }
    } catch (e) {
      // ignore
    }
    this._collapseTrailingGap();
  }

  _emitCta(type, href) {
    this.dispatchEvent(
      new CustomEvent("hub-cta", {
        detail: { type, href },
        bubbles: true,
        composed: true,
      })
    );
  }

  _startSlideshow() {
    this._stopSlideshow();
    this._timer = window.setInterval(() => this._goSlide(this._slide + 1), 5500);
  }

  _stopSlideshow() {
    if (this._timer) {
      window.clearInterval(this._timer);
      this._timer = null;
    }
  }

  _goSlide(next) {
    const total = SLIDES.length;
    this._slide = ((next % total) + total) % total;
    const imgs = this.shadowRoot.querySelectorAll(".hero-slides img");
    const dots = this.shadowRoot.querySelectorAll(".hero-dot");
    imgs.forEach((img, i) => img.classList.toggle("is-active", i === this._slide));
    dots.forEach((dot, i) => dot.setAttribute("aria-current", i === this._slide ? "true" : "false"));
  }

  _onClick(event) {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;

    if (action === "slide") {
      event.preventDefault();
      this._goSlide(Number(target.dataset.index || 0));
      this._startSlideshow();
      return;
    }
    if (action === "prev") {
      event.preventDefault();
      this._goSlide(this._slide - 1);
      this._startSlideshow();
      return;
    }
    if (action === "next") {
      event.preventDefault();
      this._goSlide(this._slide + 1);
      this._startSlideshow();
      return;
    }
    if (action === "scroll-faq") {
      event.preventDefault();
      const sec = this.shadowRoot.getElementById("secFaq");
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (action === "whatsapp") {
      this._emitCta("whatsapp", this.waUrl);
      return;
    }
    if (action === "hub" || action === "course") {
      this._emitCta(action, target.getAttribute("href"));
    }
  }

  _paintHero() {
    const t = (en, zh) => (this.isEn ? en : zh);
    const waText = t(
      "Hello IC Academy, I would like to book a trial class for my child.",
      "你好 IC Academy，我想為小朋友預約試堂。"
    );
    const waPrefill = this._waPrefill(waText);
    const stories = this.isEn ? STORIES_EN : STORIES_ZH;
    const faqs = this.isEn ? FAQ_EN : FAQ_ZH;
    const trialHref = this.path("/homantin-children-art-trial");
    const courseHref = this.path("/course-hub");
    const aboutHref = this.path("/about-us");

    
    this.shadowRoot.innerHTML = `

      <style>${STYLES}</style>
      <div class="hub">
        ${HOME_PROMO_BAR.enabled ? `<div class="promo-bar" role="region" aria-label="${t("News and promotions", "最新消息及推廣")}"><a class="promo-link" data-action="course" href="${this.isEn ? HOME_PROMO_BAR.href.en : HOME_PROMO_BAR.href.zh}" aria-label="${this.isEn ? HOME_PROMO_BAR.text.en : HOME_PROMO_BAR.text.zh}"><span class="promo-icon" aria-hidden="true">${this._promoBarIconSvg()}</span><span class="promo-text">${this.isEn ? HOME_PROMO_BAR.text.en : HOME_PROMO_BAR.text.zh}</span></a></div>` : ""}
        <section class="hero" aria-label="${t("Homepage slideshow", "首頁圖片輪播")}">
          <div class="hero-slides">
            ${SLIDES.map((src, i) => {
              const alt = t(HERO_SLIDE_ALT[i].en, HERO_SLIDE_ALT[i].zh);
              if (i === 0) {
                return `<img src="${IMG.heroSm}" srcset="${IMG.heroSm} 640w, ${IMG.hero} 960w, ${IMG.heroLg} 1280w" sizes="100vw" alt="${alt}" fetchpriority="high" decoding="async" class="${i === this._slide ? "is-active" : ""}" width="1280" height="720" />`;
              }
              return `<img src="${src}" alt="${alt}" loading="lazy" decoding="async" class="${i === this._slide ? "is-active" : ""}" width="1280" height="900" ${i === 1 ? 'style="object-fit:contain;object-position:75% center;background:#e9e7e3"' : ""} />`;
            }).join("")}
          </div>
          <button class="hero-arrow prev" type="button" data-action="prev" aria-label="${t("Previous", "上一張")}">‹</button>
          <button class="hero-arrow next" type="button" data-action="next" aria-label="${t("Next", "下一張")}">›</button>
          <div class="wrap">
            <p class="hero-eyebrow">${t("Ho Man Tin · Near Pui Ching Primary · Kids Art", "何文田 · 培正附近 · 兒童藝術成長")}</p>
            <div class="hero-title-chip">
              <h1>${t("IC Academy | Ho Man Tin Kids Art Class — Near Pui Ching", "IC Academy 何文田兒童畫班")}</h1>
              <p class="hero-sub">${t("Building Confidence Through Art", "培正附近｜幼兒及兒童藝術啟蒙首選")}</p>
            </div>
            <p class="hero-lead">${t(
              "IC Academy is a premier children's art studio in Ho Man Tin, Kowloon City. We help primary school students manage HKBPE exam stress through guided art-making — building confidence, self-identity, and a genuine love of visual art. From first brushstrokes to secondary school Portfolio, every child belongs here.",
              "IC Academy 何文田畫室，位處九龍城區，專為面對呈分試壓力的小學生設計。以藝術創作為媒介，幫助孩子表達自己、建立自信心，同時提供由塗鴉至升中 Portfolio 的全面視覺藝術課程。"
            )}</p>
            <div class="btn-row">
              <a class="btn btn-navy" data-action="whatsapp" href="${waPrefill}" target="_blank" rel="noopener noreferrer">${t("Book a trial class", "預約首堂試堂體驗")}</a>
              <a class="btn btn-outline-navy" data-action="hub" href="${courseHref}">${t("Explore programmes", "了解課程路線")}</a>
            </div>
            <div class="hero-points">
              ${HIGHLIGHTS.map((item) => `<div>${this.pick(item)}</div>`).join("")}
            </div>
          </div>
          <div class="hero-nav" role="tablist" aria-label="${t("Slides", "輪播")}">
            ${SLIDES.map(
              (_, i) =>
                `<button class="hero-dot" type="button" data-action="slide" data-index="${i}" aria-label="${t("Slide", "投影片")} ${i + 1}" aria-current="${i === this._slide ? "true" : "false"}"></button>`
            ).join("")}
          </div>
        </section>
      </div>
    `;
    this._waPrefillCached = waPrefill;
    icScheduleSoon(() => this._applyFullBleedCss(), 1500);
  }

  _paintRest() {
    if (this._restPainted) return;
    const hub = this.shadowRoot && this.shadowRoot.querySelector(".hub, main.hub");
    if (!hub) return;
    this._restPainted = true;
    const t = this._t || ((en, zh) => (this.isEn ? en : zh));
    const waPrefill = this._waPrefillCached || this._waPrefill("");
    // Values below are declared in _paintHero(); recompute them so the deferred paint does not throw.
    const stories = this.isEn ? STORIES_EN : STORIES_ZH;
    const faqs = this.isEn ? FAQ_EN : FAQ_ZH;
    const trialHref = this.path("/homantin-children-art-trial");
    const aboutHref = this.path("/about-us");
    hub.insertAdjacentHTML("beforeend", `
        <section class="section">
          <div class="wrap">
            <p class="kicker">${t("Why IC Academy", "為什麼選擇我們?")}</p>
            <h2 class="section-title">${t("Ho Man Tin parents' most trusted after-school art space", "何文田家長最信賴的課後藝術空間")}</h2>
            <p class="section-lead">${t(
              "In Hong Kong's exam-driven culture, HKBPE pressure arrives earlier than ever. Most after-school programmes fill a child's schedule — few truly address their inner world. IC Academy takes a different approach: art as the safest, most open emotional outlet a child can have.",
              "在香港的學制壓力下，呈分試已成為小五、小六學生的精神重擔。傳統興趣班填滿課表，卻少有真正關注孩子的內心世界。IC Academy 從另一個角度出發——藝術，是孩子最安全、最自由的情緒出口。"
            )}</p>
            <p class="section-lead" style="margin-top:-16px">${t(
              "We value the learning process and help each child discover their unique gifts. In every session, our teachers observe each child's creative process, guiding self-expression and building a sense of achievement. It is a space where children can truly breathe beyond academic pressure.",
              "我們重視學習過程，發掘孩子獨特的恩賜。每堂課，老師會觀察孩子的創作狀態，引導孩子表達自我、建立成就感。這是一個讓孩子在學業壓力以外，真正「喘一口氣」的地方。"
            )}</p>
            <div class="why-grid">
              ${WHY_CARDS.map(
                (card) => `
                <article class="why-card">
                  <h3>${this.pick(card.title)}</h3>
                  <p>${this.pick(card.body)}</p>
                </article>`
              ).join("")}
            </div>
            <div class="detail">
              <div>
                <h2>${t("Our Approach", "教學方法")}</h2>
                <p class="section-lead" style="text-align:left;margin:0 0 20px">${t(
                  "With over 20 years of teaching experience, IC Academy aims to inspire children's holistic development through art education. We foster their keen awareness of the world around them and cultivate their ability to observe with depth and precision. This sparks imagination, enhances creativity, and encourages them to tackle challenges with confidence — becoming self-directed learners for life.",
                  "累積20年教學經驗，我們透過藝術教育啓發兒童的多元發展，使他們對身邊事物有敏銳的觸覺及慎密的觀察，從而發揮想象，增加創意，勇於解難，最終學會自發學習，終生受用。"
                )}</p>
                <a class="btn btn-outline-navy" data-action="hub" href="${aboutHref}">${t("Learn more", "了解更多")}</a>
              </div>
              <figure class="detail-media">
                <img src="${IMG.why}" alt="${t("IC Academy student creating artwork in class", "IC Academy 課堂學生創作")}" loading="lazy" width="800" height="1000" />
              </figure>
            </div>
          </div>
        </section>

        <section class="section section-soft" id="secPathways">
          <div class="wrap">
            <p class="kicker">${t("Three learning pathways", "三條成長路線")}</p>
            <h2 class="section-title">${t("Ages 3 to secondary — one continuous journey", "由3歲到中學，一條龍視覺藝術課程")}</h2>
            <p class="section-lead">${t(
              "Whether your child is taking their first steps in creativity or preparing a secondary school Portfolio, we have a structured pathway designed for their stage.",
              "無論孩子幾歲、目標是自信啟蒙還是升學備考，我們都有對應的成長路線。"
            )}</p>
            <div class="path-grid">
              ${PATHWAYS.map(
                (p) => `
                <a class="path-card" data-action="course" href="${this.path(p.href)}">
                  <span class="path-age">${this.pick(p.age)}</span>
                  <h3>${this.pick(p.title)}</h3>
                  <p>${this.pick(p.body)}</p>
                  <span>${t("View course", "查看課程")} →</span>
                </a>`
              ).join("")}
            </div>
          </div>
        </section>


        <section class="section procreate-feature">
          <style>
            .procreate-promo{display:grid;grid-template-columns:1.1fr .8fr;gap:clamp(24px,5vw,56px);align-items:center;padding:clamp(24px,4vw,46px);border-radius:24px;background:linear-gradient(125deg,#fff6ee,#eef7f4);border:1px solid #e7eee9}
            .procreate-promo h2{font-size:clamp(1.8rem,3.4vw,2.7rem);line-height:1.18;margin:10px 0 14px}
            .procreate-promo p{color:#58656a;line-height:1.7}
            .procreate-badge{display:inline-block;padding:6px 12px;border-radius:99px;background:#fff;color:#167f7a;font-size:.84rem;font-weight:800}
            .procreate-points{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 22px}
            .procreate-points span{padding:7px 11px;border:1px solid #dce9e5;border-radius:99px;background:#ffffffc9;font-size:.86rem;font-weight:700;color:#385957}
            .procreate-promo img{display:block;width:100%;max-height:420px;aspect-ratio:4/5;object-fit:cover;object-position:center;border-radius:18px;box-shadow:0 16px 38px #203b3c18}
            @media(max-width:760px){.procreate-promo{grid-template-columns:1fr;gap:18px;padding:21px;border-radius:18px}.procreate-promo img{max-height:360px;aspect-ratio:4/4.2}.procreate-promo h2{font-size:1.75rem}.procreate-points span{font-size:.8rem}}
          </style>
          <div class="wrap">
            <article class="procreate-promo">
              <div>
                <span class="procreate-badge">${t("Featured short-term course", "短期課程精選")}</span>
                <h2>${t("Procreate Visual Arts Assessment Intensive", "Procreate 呈分試特訓課程")}</h2>
                <p>${t("A 10-lesson course for students preparing for visual arts assessments. Practise iPad drawing, figure movement and original character design, then build a complete portfolio.", "共10堂，針對視覺藝術科呈分試要求，學習 iPad 電繪、人物動態與原創角色設計，逐步完成個人作品集。")}</p>
                <div class="procreate-points">
                  <span>${t("10 lessons · 2 + 4 + 4", "10堂 · 2 + 4 + 4")}</span>
                  <span>${t("iPad + Procreate", "iPad + Procreate")}</span>
                  <span>${t("Character design & turnaround", "角色設計與三視圖")}</span>
                </div>
                <a class="btn btn-navy" data-action="course" href="${this.path("/short-term-course/procreate-assessment-intensive")}">${t("View course details", "查看課程詳情")} →</a>
              </div>
              <img src="https://static.wixstatic.com/media/52f9c8_fcb4b9b1b0a24c54b0727f8f39145911~mv2.jpg" alt="${t("Procreate student character design and turnaround course artwork", "Procreate 原創角色設計及三視圖課程作品")}" loading="lazy" width="640" height="800">
            </article>
          </div>
        </section>

        <section class="section">
          <div class="wrap">
            <p class="kicker">${t("How we compare", "我們的不同之處")}</p>
            <h2 class="section-title">${t("IC Academy vs a typical art class", "IC Academy vs 一般畫班")}</h2>
            <table class="compare-table">
              <thead>
                <tr>
                  <th>${t("Topic", "項目")}</th>
                  <th>${t("Typical art class", "一般畫班")}</th>
                  <th>IC Academy</th>
                </tr>
              </thead>
              <tbody>
                ${COMPARE_ROWS.map(
                  (row) => `
                  <tr>
                    <td>${this.pick(row.label)}</td>
                    <td>${this.pick(row.typical)}</td>
                    <td>${this.pick(row.ours)}</td>
                  </tr>`
                ).join("")}
              </tbody>
            </table>
            <div class="compare-cards">
              ${COMPARE_ROWS.map(
                (row) => `
                <article class="compare-card">
                  <h3>${this.pick(row.label)}</h3>
                  <div class="compare-row"><span class="compare-label">${t("Typical", "一般")}</span><span>${this.pick(row.typical)}</span></div>
                  <div class="compare-row"><span class="compare-label">IC</span><span>${this.pick(row.ours)}</span></div>
                </article>`
              ).join("")}
            </div>
          </div>
        </section>

        <section class="section section-soft">
          <div class="wrap">
            <p class="kicker">${t("Parent stories", "家長心聲")}</p>
            <h2 class="section-title">${t("Real families, real change", "真實家庭的改變")}</h2>
            <div class="story-grid">
              ${stories
                .map(
                  (s) => `
                <article class="story">
                  <p>“${s.quote}”</p>
                  <div class="story-meta">
                    <span class="avatar" aria-hidden="true">${(s.name || "?").slice(0, 2)}</span>
                    <div>
                      <strong>${s.name}</strong>
                      <span>${s.role}</span>
                    </div>
                  </div>
                </article>`
                )
                .join("")}
            </div>
          </div>
        </section>

        <section class="section">
          <div class="wrap">
            <p class="kicker">${t("Find us", "我們在哪裡")}</p>
            <h2 class="section-title">${t("Ho Man Tin · Kowloon City · near Pui Ching", "何文田 · 九龍城區 · 培正附近")}</h2>
            <p class="section-lead">${t(
              "IC Academy sits in the heart of Ho Man Tin, near Pui Ching Primary School — about a 5-minute walk. We serve families across Kowloon City, To Kwa Wan, and School Net 34 — making us the most convenient creative space for children in the area after school.",
              "IC Academy 畫室坐落於何文田，鄰近培正小學，步行約 5 分鐘可到。鄰近九龍城、土瓜灣及34校網各大名校，是區內學童放學後最方便的創作空間。"
            )}</p>
            <div class="find-grid">
              <article class="find-card">
                <h3>${t("Address", "地址")}</h3>
                <p>${t(
                  "Ground Floor Shop 3, 79F Waterloo Road, Ho Man Tin (near Pui Ching Road). Call or WhatsApp us if you need directions.",
                  "九龍窩打老道79F地下3號鋪（何文田培正道附近）。如需詳細指引歡迎致電或 WhatsApp。"
                )}</p>
              </article>
              <article class="find-card">
                <h3>${t("Nearby schools", "鄰近學校")}</h3>
                <ul>
                  <li>${t("Pui Ching Primary (5 min walk)", "培正小學（步行5分鐘）")}</li>
                  <li>${t("School Net 34 affiliated schools", "34校網各聯繫學校")}</li>
                  <li>${t("Kowloon City district primaries", "九龍城區各名小學")}</li>
                </ul>
              </article>
              <article class="find-card">
                <h3>${t("Class times", "上課時間")}</h3>
                <p>${t(
                  "More than 20 flexible class hours available daily (including weekends). Feel free to contact us for the timetable.",
                  "全日（包括六日）超過二十個時段任選。歡迎致電了解時間表。"
                )}</p>
              </article>
            </div>
          </div>
        </section>

        <section class="section section-soft">
          <div class="wrap">
            <div class="trial">
              <h2>${t("Give your child one trial class — and see the difference", "讓孩子試一堂，感受不一樣的學習")}</h2>
              <p>${t(
                "In the trial session, our teachers observe each child individually and provide a personalised programme recommendation. Places are limited — early booking is advised.",
                "首堂試堂體驗，老師將逐一觀察孩子的創作狀態，為你提供個人化的課程建議。名額有限，歡迎提早預約。"
              )}</p>
              <div class="btn-row">
                <a class="btn btn-navy" data-action="whatsapp" href="${waPrefill}" target="_blank" rel="noopener noreferrer">${t("Reserve a trial class", "預約首堂試堂體驗")}</a>
                <a class="btn btn-outline-navy" data-action="scroll-faq" href="#secFaq">${t("Read the parent FAQ", "常見問題")}</a>
              </div>
            </div>
            <div class="tags" style="margin-top:28px">
              ${TAGS.map(
                (tag) =>
                  `<a class="tag" data-action="hub" href="${this.path(tag.href)}">${this.pick(tag)}</a>`
              ).join("")}
            </div>
          </div>
        </section>

        <section class="section" id="secFaq">
          <div class="wrap">
            <p class="kicker">${t("FAQ", "常見問題")}</p>
            <h2 class="section-title">${t("What parents ask most", "家長最想知道的事")}</h2>
            <div class="faq-list">
              ${faqs
                .map(
                  (item) => `
                <article class="faq-item">
                  <h3 class="faq-q">${item.q}</h3>
                  <p class="faq-a">${item.a}</p>
                </article>`
                )
                .join("")}
            </div>
          </div>
        </section>

        <section class="final">
          <h2>${t("Book a trial and start from joy, not pressure", "先試一堂，從喜悅開始，而不是壓力")}</h2>
          <p>${t(
            "WhatsApp us with your child's age and preferred times. We will help match a suitable class.",
            "WhatsApp 告訴我們小朋友年齡及方便時間，我們會協助配對合適班別。"
          )}</p>
          <div class="btn-row">
            <a class="btn btn-coral" data-action="whatsapp" href="${waPrefill}" target="_blank" rel="noopener noreferrer">${t("WhatsApp enquiry", "WhatsApp 查詢")}</a>
            <a class="btn btn-outline-white" data-action="hub" href="${trialHref}">${t("Trial class details", "了解試堂詳情")}</a>
          </div>
        </section>
    `);

    this._applyFullBleedCss();
    this._collapseTrailingGap();
    this._goSlide(this._slide);
    // Wix can re-mount this element once after hydration, so release the held footer only after
    // the paint has stayed put for 1.2s (any disconnect cancels the pending release).
    window.clearTimeout(this._icFooterTimer);
    this._icFooterTimer = window.setTimeout(icReleaseFooter, 1200);
  }

  render() {
    this._restPainted = false;
    this._paintHero();
    if (this.isConnected) icScheduleHubRest(this, () => this._paintRest(), ".hero-bg img, .hero-photo");
  }
}

customElements.define("home-hub", HomeHub);
