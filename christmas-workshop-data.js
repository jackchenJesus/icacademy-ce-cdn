/**
 * Single source of truth for Christmas Workshop 2026 course catalogue.
 * Embedded into christmas-workshop-2026.js and christmas-workshop-course.js via scripts/embed-christmas-catalogue.mjs
 */

/** @typedef {{ slug: string, en: string, zh: string, category: [string, string], ageMin: number, dates: string[], timesViaWhatsApp?: boolean, imageId: string }} LandingCourse */

/** @type {LandingCourse[]} */
export const LANDING_COURSES = [
  {
    slug: "christmas-fairytale-illustration-towel",
    en: "Procreate × Festive Towel",
    zh: "Procreate × 節日毛巾",
    category: ["Digital art", "電繪"],
    ageMin: 7,
    dates: ["23/12 14:30–16:45", "23/12 17:00–19:15", "30/12 14:30–16:45", "30/12 17:00–19:15"],
    imageId: "d5ba93_51100468933f40e899203bcc1896c969~mv2.png",
  },
  {
    slug: "festive-metal-embossing",
    en: "Festive Metal Embossing",
    zh: "金屬浮雕報佳音",
    category: ["Craft", "手工"],
    ageMin: 5,
    dates: ["28/12 10:00–12:15", "28/12 14:30–16:45", "29/12 10:00–12:15", "02/01 15:45–18:00"],
    imageId: "d5ba93_95694254dfe742f78c008dbb6f781112~mv2.png",
  },
  {
    slug: "magic-crystal-kaleidoscope",
    en: "Magic Crystal Kaleidoscope",
    zh: "魔法水晶萬花筒",
    category: ["Clay", "黏土"],
    ageMin: 4,
    dates: ["23/12 10:00–12:15", "29/12 14:30–16:45", "30/12 14:30–16:45", "02/01 09:30–11:45"],
    imageId: "d5ba93_2f3bd715b72d46ceb0dc10a81b5c6a28~mv2.png",
  },
  {
    slug: "dreamy-candy-house",
    en: "Dreamy Candy House",
    zh: "夢幻甜蜜糖果屋",
    category: ["Clay", "黏土"],
    ageMin: 3,
    dates: ["22/12 14:30–16:45", "23/12 14:30–16:45", "29/12 10:00–12:15", "30/12 10:00–12:15"],
    imageId: "d5ba93_a995c148ecd546b4b53771247840671e~mv2.png",
  },
  {
    slug: "winter-snowman-wreath",
    en: "Winter Snowman Wreath",
    zh: "冬日雪人雪花環",
    category: ["Craft", "手工"],
    ageMin: 3,
    dates: ["18/12 14:30–16:45", "19/12 15:45–18:00", "21/12 14:30–16:45", "22/12 10:00–12:15"],
    imageId: "d5ba93_f55fcbb7c3454cf4bba7fb3a15c2b45e~mv2.png",
  },
  {
    slug: "christmas-eve-blessings-acrylic",
    en: "Christmas Eve Blessings",
    zh: "主恩滿溢平安夜",
    category: ["Acrylic painting", "塑膠彩"],
    ageMin: 7,
    dates: ["24/12 14:30–16:45", "24/12 17:00–19:15", "31/12 14:30–16:45", "02/01 10:45–13:00"],
    imageId: "d5ba93_1ca89a5330a54c93946798ea03ac75e5~mv2.png",
  },
  {
    slug: "christmas-adventure-board-game",
    en: "Christmas Adventure",
    zh: "聖誕歷奇大冒險",
    category: ["Comic art", "漫畫"],
    ageMin: 7,
    dates: ["23/12 17:00–19:15", "28/12 14:30–16:45", "30/12 14:30–16:45"],
    imageId: "d5ba93_c4b95e26d12249f58060c74806fed504~mv2.png",
  },
  {
    slug: "stained-glass-light-colour",
    en: "Stained Glass Light & Colour",
    zh: "幻彩玻璃光影趣",
    category: ["Glass painting", "玻璃畫"],
    ageMin: 7,
    dates: ["23/12 14:30–16:45", "24/12 10:00–12:15", "29/12 10:00–12:15", "31/12 14:30–16:45"],
    imageId: "d5ba93_43e7f28bddd84ab2a3ea55b9479d1960~mv2.png",
  },
  {
    slug: "gift-filled-christmas-tree",
    en: "Gift-Filled Christmas Tree (Painting & Clay)",
    zh: "禮物滿滿聖誕樹",
    category: ["Painting & clay", "畫畫＆黏土"],
    ageMin: 3,
    dates: [],
    timesViaWhatsApp: true,
    imageId: "d5ba93_f7603c9acca74d3d862b202b548ad888~mv2.jpg",
  },
  {
    slug: "heartfelt-christmas-card",
    en: "Heartfelt Christmas Card (Painting)",
    zh: "滿載心意聖誕卡",
    category: ["Painting", "畫畫"],
    ageMin: 5,
    dates: [],
    timesViaWhatsApp: true,
    imageId: "d5ba93_006081044f9341248571d52f619bf9e2~mv2.jpg",
  },
];

export const DURATION = { en: "2 hrs 15 min", zh: "2 小時 15 分" };
export const PRICE = { en: "HK$480 incl. materials", zh: "HK$480 包材料" };
export const HERO_SUMMARY = {
  en: "2 hrs 15 min per class | HK$480 incl. materials | Ages 3+",
  zh: "每堂 2 小時 15 分｜HK$480 包材料｜3 歲起",
};
export const CARD_META = {
  en: `${DURATION.en} | ${PRICE.en}`,
  zh: `${DURATION.zh}｜${PRICE.zh}`,
};
export const TIMES_WHATSAPP = {
  en: "Times available on WhatsApp enquiry",
  zh: "時間可 WhatsApp 查詢",
};

export function posterFillUrl(imageId, w, h, q = 75) {
  return `https://static.wixstatic.com/media/${imageId}/v1/fill/w_${w},h_${h},al_c,q_${q},enc_auto/${imageId}`;
}

export function sessionsForLandingCourse(course) {
  if (course.timesViaWhatsApp) {
    return [TIMES_WHATSAPP.en];
  }
  return course.dates.slice();
}

export function sessionsForLandingCourseZh(course) {
  if (course.timesViaWhatsApp) {
    return [TIMES_WHATSAPP.zh];
  }
  return course.dates.slice();
}