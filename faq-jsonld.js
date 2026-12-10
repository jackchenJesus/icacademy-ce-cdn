/**
 * FAQPage JSON-LD injector for the four IC Academy pages whose FAQs are rendered
 * by custom elements (teen-art-hub, visual-art-skills-hub) and are therefore not
 * seen as structured data by Wix's own SEO panel.
 *
 * Load once from Wix Custom Code (Head, all pages) pinned to a commit SHA:
 *   <script defer src="https://cdn.jsdelivr.net/gh/jackchenJesus/icacademy-ce-cdn@<SHA>/faq-jsonld.js"></script>
 *
 * The script does nothing on any other path. Q&A text must stay verbatim with the
 * visible FAQ arrays in teen-art-hub.js / visual-art-skills-hub.js
 * (enforced by tests/faq-jsonld-parity.test.mjs).
 * Does not touch titles, H1s, URLs or any visible content.
 */
(function () {
  "use strict";
  var ORIGIN = "https://www.icacademy.com.hk";
  var SCRIPT_ID = "ic-faq-jsonld";
  var PAGES = {
    "/course/teen-art": {
      lang: "en-HK",
      faq: [
        ["Which course should a teenager start with?", "It depends on age, experience and interest. Creative Art Level III suits ages 11–14 who want to deepen mixed-media drawing. Ages 14+ can look at Visual Art Class (mixed media and personal direction), Acrylic Painting Class, or Sketching Class (ages 9+). If you are unsure, WhatsApp us or book an HK$100 trial."],
        ["Can we join with little or no drawing experience?", "Yes. Related courses adjust teaching by level. Beginners can WhatsApp us with age, drawing experience and preferred times so we can suggest a suitable direction — or book an HK$100 trial first."],
        ["How is teen art different from kids Creative Art?", "Creative Art Level I–III is mainly for ages 7–14 and builds drawing and mixed-media skills by level. Visual Art Class suits ages 14+ and focuses more on exploring media and a personal creative direction. This page helps parents and students find the right course for the teen / secondary stage."],
        ["What drawing skills can students develop?", "Depending on the course: observation, proportion, form and composition; colour mixing and application; pencil sketching; acrylic painting; mixed media; and, for comic drawing, character design and panel composition. We do not promise a fixed outcome — learning is matched to level."],
        ["How do we choose a drawing class for a secondary student?", "Start with interest (drawing / painting / comics), current experience, and the verified age range of each course. Use the related courses on this page to compare. If you are still unsure, WhatsApp us or try a class first."],
        ["Can we book a trial first?", "Yes. Regular courses can book an HK$100 trial. WhatsApp us with age, drawing experience and preferred times and we will help match a class."],
        ["Where is ICAcademy?", "IC Academy is at Ground Floor Shop 3, 79F Waterloo Road, Ho Man Tin, Kowloon, near Pui Ching Middle School and Primary School — about a 5-minute walk from Pui Ching."],
      ],
    },
    "/zh/course/teen-art": {
      lang: "zh-HK",
      faq: [
        ["青少年學畫畫應該由甚麼課程開始？", "視年齡、經驗與興趣而定。兒童創意美術 Level III 適合約 11–14 歲、希望深化多媒介繪畫的學員。14 歲以上可了解綜合美術課程（多媒介與個人創作方向）、塑膠彩班，或 9 歲以上的素描技巧班。未確定時，歡迎 WhatsApp 查詢或預約 HK$100 試堂。"],
        ["沒有繪畫基礎可以參加嗎？", "可以。相關課程會按學員程度調整指導。初學者可先透過 WhatsApp 說明年齡、繪畫經驗及方便時間，我們會協助了解較合適方向；亦可先預約 HK$100 試堂。"],
        ["青少年美術和兒童創意美術有甚麼分別？", "兒童創意美術 Level I–III 主要面向約 7–14 歲，按程度建立繪畫與多媒介創作基礎。綜合美術課程適合 14 歲以上，較著重多媒介探索與個人創作方向。本頁協助家長及學員為青少年／中學生階段選擇合適課程。"],
        ["課程會學習哪些繪畫技巧？", "視所選課程而定，可包括觀察、比例、造型與構圖；色彩關係與運用；鉛筆素描；塑膠彩；混合媒介；以及漫畫班的角色造型與畫面構圖。學習會按程度調整，我們不會保證特定成果。"],
        ["如何選擇適合中學生的畫班？", "可先按興趣（繪畫／塑膠彩／漫畫）、現有經驗，以及各課程已核實的年齡範圍比較。本頁相關課程可作對照。仍未確定時，歡迎 WhatsApp 查詢或先試堂。"],
        ["可以先預約試堂嗎？", "可以。常規課程均可預約 HK$100 試堂。WhatsApp 告訴我們年齡、繪畫經驗和方便時間，我們會協助了解合適班別。"],
        ["ICAcademy 位於哪裏？", "IC Academy 位於九龍窩打老道79F地下3號鋪（何文田），鄰近培正中學及小學，步行約 5 分鐘可到。"],
      ],
    },
    "/course/kids-art/visual-art-skills": {
      lang: "en-HK",
      faq: [
        ["What age is this kids drawing class for?", "Ages 3–7. Preparatory is for ages 3–5 (kindergarten); Foundation is for ages 5–7."],
        ["Can beginners join?", "Yes. Beginners start with line, shape and colour. We place children by age and level."],
        ["Is this only free play, or do they learn drawing?", "It is a structured kids drawing class: line, colour, looking, simple composition, plus collage and printing. Imagination is encouraged, but classes are not free play only."],
        ["Is this a clay class?", "No. This page is the ages 3–7 drawing class. Clay may appear as one mixed-media material, not as the course theme."],
        ["Where is the class?", "IC Academy is near Pui Ching Primary School in Ho Man Tin, Kowloon — convenient for Ho Man Tin, Mong Kok, King’s Park and nearby families."],
        ["Are materials included?", "Please WhatsApp us for the current material arrangement for this class."],
        ["Can we book a trial?", "Yes. Regular courses can book an HK$100 trial. WhatsApp the child’s age and preferred days."],
        ["How do we ask about times and fees?", "Classes are 1 hour, Monday to Saturday. WhatsApp us for current times, remaining places and fees."],
      ],
    },
    "/zh/course/kids-art/visual-art-skills-course": {
      lang: "zh-HK",
      faq: [
        ["幼兒畫畫班適合幾歲？3歲、4歲、5歲幼稚園可以嗎？", "適合3至7歲。3–5歲（幼稚園）入預備課程；5–7歲入基礎課程。3歲、4歲、5歲幼兒畫畫班均按年齡配對。"],
        ["沒有學過畫畫的幼兒可以參加嗎？", "可以。初學者由基本線條、形狀和顏色開始，導師按年齡及程度安排班別。"],
        ["幼兒藝術班是自由玩耍，還是會學畫畫？", "這是有結構的幼兒畫畫及創意藝術課程，會學線條、色彩、觀察、簡單構圖，並用剪貼、印畫等媒介完成作品。有想像空間，但不是純玩耍。"],
        ["這是黏土班嗎？", "不是。本頁是3–7歲幼兒畫畫班。若課堂用到黏土，只屬混合媒介練習，主題不是黏土班。"],
        ["幼兒畫班在哪裏上課？", "IC Academy位於何文田培正小學附近，方便何文田、旺角、京士柏及九龍區家庭。"],
        ["課堂物料要自備嗎？", "課堂繪畫工具及物料安排請透過WhatsApp向畫室查詢。"],
        ["可以先預約試堂嗎？", "可以。常規課程可預約HK$100試堂；請WhatsApp告訴我們小朋友年齡及方便日子。"],
        ["上課時間和收費怎樣查詢？", "每堂1小時，星期一至六有課堂。實際時間、學位及收費請WhatsApp查詢。"],
      ],
    },
  };

  function normalisePath(p) {
    p = String(p || "").replace(/\/+$/, "");
    return p === "" ? "/" : p;
  }

  function build(path) {
    var page = PAGES[normalisePath(path)];
    if (!page) return null;
    var url = ORIGIN + normalisePath(path);
    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": url + "#faq",
      url: url,
      inLanguage: page.lang,
      mainEntity: page.faq.map(function (qa) {
        return {
          "@type": "Question",
          name: qa[0],
          acceptedAnswer: { "@type": "Answer", text: qa[1] },
        };
      }),
    };
  }

  function inject() {
    try {
      var data = build(window.location.pathname);
      if (!data) return;
      var json = JSON.stringify(data);
      var el = document.getElementById(SCRIPT_ID);
      if (!el) {
        el = document.createElement("script");
        el.type = "application/ld+json";
        el.id = SCRIPT_ID;
        (document.head || document.documentElement).appendChild(el);
      }
      if (el.textContent !== json) el.textContent = json;
    } catch (e) {}
  }

  window.icFaqJsonLd = { PAGES: PAGES, build: build };
  if (document.head || document.readyState !== "loading") {
    inject();
  } else {
    document.addEventListener("DOMContentLoaded", inject);
  }
})();
