/**
 * Embeds christmas-workshop-data.js catalogue into CE scripts between markers.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  LANDING_COURSES,
  DURATION,
  PRICE,
  HERO_SUMMARY,
  CARD_META,
  TIMES_WHATSAPP,
} from "../christmas-workshop-data.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const BEGIN = "/* IC_CHRISTMAS_CATALOGUE_BEGIN */";
const END = "/* IC_CHRISTMAS_CATALOGUE_END */";

const body = `${BEGIN}
  function icChristmasWorkshopCatalogue() {
    const LANDING_COURSES = ${JSON.stringify(LANDING_COURSES, null, 4)};
    const DURATION = ${JSON.stringify(DURATION)};
    const PRICE = ${JSON.stringify(PRICE)};
    const HERO_SUMMARY = ${JSON.stringify(HERO_SUMMARY)};
    const CARD_META = ${JSON.stringify(CARD_META)};
    const TIMES_WHATSAPP = ${JSON.stringify(TIMES_WHATSAPP)};
    function posterFillUrl(imageId, w, h, q) {
      q = q === undefined ? 75 : q;
      return "https://static.wixstatic.com/media/" + imageId + "/v1/fill/w_" + w + ",h_" + h + ",al_c,q_" + q + ",enc_auto/" + imageId;
    }
    function classTimesForCourse(course, zh) {
      if (course.timesViaWhatsApp) return [zh ? TIMES_WHATSAPP.zh : TIMES_WHATSAPP.en];
      return course.dates.slice();
    }
    return {
      LANDING_COURSES,
      DURATION,
      PRICE,
      HERO_SUMMARY,
      CARD_META,
      TIMES_WHATSAPP,
      posterFillUrl,
      classTimesForCourse,
    };
  }
${END}`;

for (const file of ["christmas-workshop-2026.js", "christmas-workshop-course.js"]) {
  const path = join(root, file);
  let src = readFileSync(path, "utf8");
  const re = new RegExp(
    `\\/\\* IC_CHRISTMAS_CATALOGUE_BEGIN \\*\\/[\\s\\S]*?\\/\\* IC_CHRISTMAS_CATALOGUE_END \\*\\/`
  );
  if (!re.test(src)) {
    throw new Error(`${file}: missing catalogue markers`);
  }
  src = src.replace(re, body.trim());
  writeFileSync(path, src);
}

console.log("embed-christmas-catalogue: OK");