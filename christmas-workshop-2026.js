/* IC Academy Christmas Workshop 2026 — landing hub */
(() => {
  'use strict';
  /* IC_WHATSAPP_TRACKING_START */
  (function installIcWhatsAppTracking(w) {
    if (!w || w.__icTrackWhatsAppClick) return;

    var LOCK_MS = 500;
    var lastAt = 0;

    function destinationHost(href) {
      var raw = String(href || "");
      try {
        var host = new URL(raw, w.location && w.location.href).hostname || "";
        if (host) return host;
      } catch (e) {}
      if (/api\.whatsapp\.com/i.test(raw)) return "api.whatsapp.com";
      if (/wa\.me/i.test(raw)) return "wa.me";
      if (/whatsapp\.com/i.test(raw)) return "whatsapp.com";
      return "whatsapp";
    }

    function pagePath() {
      try {
        return String((w.location && w.location.pathname) || "");
      } catch (e) {
        return "";
      }
    }

    function pageUrl() {
      try {
        var loc = w.location;
        if (!loc) return "";
        return String(loc.origin || "") + String(loc.pathname || "");
      } catch (e) {
        return "";
      }
    }

    function courseName(meta) {
      var fromMeta = meta && meta.course_name != null ? String(meta.course_name).replace(/\s+/g, " ").trim() : "";
      if (fromMeta) return fromMeta.slice(0, 120);
      try {
        var host = meta && meta.host;
        var root = host && host.shadowRoot;
        var h1 = root && root.querySelector("h1");
        var text = h1 && String(h1.textContent || "").replace(/\s+/g, " ").trim();
        if (text) return text.slice(0, 120);
      } catch (e) {}
      return "";
    }

    function ctaLocation(meta) {
      var fromMeta = meta && meta.cta_location != null ? String(meta.cta_location).trim() : "";
      if (fromMeta) return fromMeta.slice(0, 40);
      var el = meta && meta.el;
      if (!el || typeof el.closest !== "function") return "content";
      if (el.closest(".hero")) return "hero";
      if (el.closest(".trial")) return "trial";
      if (el.closest(".final")) return "final";
      if (el.closest(".detail")) return "details";
      if (el.closest(".contact-panel, .contact-card, .info-card, .contact")) return "contact";
      if (el.closest(".faq-list, .faq")) return "faq";
      if (el.closest(".form-card")) return "form";
      if (el.closest(".explore-grid, .explore")) return "explore";
      return "content";
    }

    w.__icTrackWhatsAppClick = function trackWhatsAppClick(meta) {
      try {
        var now = Date.now();
        if (now - lastAt < LOCK_MS) return;
        lastAt = now;

        var href = meta && meta.href != null ? String(meta.href) : "";
        var payload = {
          event: "whatsapp_click",
          page_path: pagePath(),
          page_url: pageUrl(),
          course_name: courseName(meta),
          cta_location: ctaLocation(meta),
          whatsapp_destination: destinationHost(href),
        };

        w.dataLayer = w.dataLayer || [];
        w.dataLayer.push(payload);
      } catch (err) {
        // Tracking must never block WhatsApp navigation.
      }
    };
  })(typeof window !== "undefined" ? window : undefined);
  /* IC_WHATSAPP_TRACKING_END */

  function trackChristmasWaClick(host, link) {
    try {
      if (typeof window !== "undefined" && typeof window.__icTrackWhatsAppClick === "function") {
        window.__icTrackWhatsAppClick({
          href: (link && link.getAttribute && link.getAttribute("href")) || "",
          host: host,
          el: link,
        });
      }
    } catch (e) {}
  }

  /* IC_CHRISTMAS_CATALOGUE_BEGIN */
  function icChristmasWorkshopCatalogue() {
    const LANDING_COURSES = [
    {
        "slug": "christmas-fairytale-illustration-towel",
        "en": "Procreate × Festive Towel",
        "zh": "Procreate × 節日毛巾",
        "category": [
            "Digital art",
            "電繪"
        ],
        "ageMin": 7,
        "dates": [
            "23/12 14:30–16:45",
            "23/12 17:00–19:15",
            "30/12 14:30–16:45",
            "30/12 17:00–19:15"
        ],
        "imageId": "d5ba93_51100468933f40e899203bcc1896c969~mv2.png"
    },
    {
        "slug": "festive-metal-embossing",
        "en": "Festive Metal Embossing",
        "zh": "金屬浮雕報佳音",
        "category": [
            "Craft",
            "手工"
        ],
        "ageMin": 5,
        "dates": [
            "28/12 10:00–12:15",
            "28/12 14:30–16:45",
            "29/12 10:00–12:15",
            "02/01 15:45–18:00"
        ],
        "imageId": "d5ba93_95694254dfe742f78c008dbb6f781112~mv2.png"
    },
    {
        "slug": "magic-crystal-kaleidoscope",
        "en": "Magic Crystal Kaleidoscope",
        "zh": "魔法水晶萬花筒",
        "category": [
            "Clay",
            "黏土"
        ],
        "ageMin": 4,
        "dates": [
            "23/12 10:00–12:15",
            "29/12 14:30–16:45",
            "30/12 14:30–16:45",
            "02/01 09:30–11:45"
        ],
        "imageId": "d5ba93_2f3bd715b72d46ceb0dc10a81b5c6a28~mv2.png"
    },
    {
        "slug": "dreamy-candy-house",
        "en": "Dreamy Candy House",
        "zh": "夢幻甜蜜糖果屋",
        "category": [
            "Clay",
            "黏土"
        ],
        "ageMin": 3,
        "dates": [
            "22/12 14:30–16:45",
            "23/12 14:30–16:45",
            "29/12 10:00–12:15",
            "30/12 10:00–12:15"
        ],
        "imageId": "d5ba93_a995c148ecd546b4b53771247840671e~mv2.png"
    },
    {
        "slug": "winter-snowman-wreath",
        "en": "Winter Snowman Wreath",
        "zh": "冬日雪人雪花環",
        "category": [
            "Craft",
            "手工"
        ],
        "ageMin": 3,
        "dates": [
            "18/12 14:30–16:45",
            "19/12 15:45–18:00",
            "21/12 14:30–16:45",
            "22/12 10:00–12:15"
        ],
        "imageId": "d5ba93_f55fcbb7c3454cf4bba7fb3a15c2b45e~mv2.png"
    },
    {
        "slug": "christmas-eve-blessings-acrylic",
        "en": "Christmas Eve Blessings",
        "zh": "主恩滿溢平安夜",
        "category": [
            "Acrylic painting",
            "塑膠彩"
        ],
        "ageMin": 7,
        "dates": [
            "24/12 14:30–16:45",
            "24/12 17:00–19:15",
            "31/12 14:30–16:45",
            "02/01 10:45–13:00"
        ],
        "imageId": "d5ba93_1ca89a5330a54c93946798ea03ac75e5~mv2.png"
    },
    {
        "slug": "christmas-adventure-board-game",
        "en": "Christmas Adventure",
        "zh": "聖誕歷奇大冒險",
        "category": [
            "Comic art",
            "漫畫"
        ],
        "ageMin": 7,
        "dates": [
            "23/12 17:00–19:15",
            "28/12 14:30–16:45",
            "30/12 14:30–16:45"
        ],
        "imageId": "d5ba93_c4b95e26d12249f58060c74806fed504~mv2.png"
    },
    {
        "slug": "stained-glass-light-colour",
        "en": "Stained Glass Light & Colour",
        "zh": "幻彩玻璃光影趣",
        "category": [
            "Glass painting",
            "玻璃畫"
        ],
        "ageMin": 7,
        "dates": [
            "23/12 14:30–16:45",
            "24/12 10:00–12:15",
            "29/12 10:00–12:15",
            "31/12 14:30–16:45"
        ],
        "imageId": "d5ba93_43e7f28bddd84ab2a3ea55b9479d1960~mv2.png"
    },
    {
        "slug": "gift-filled-christmas-tree",
        "en": "Gift-Filled Christmas Tree (Painting & Clay)",
        "zh": "禮物滿滿聖誕樹",
        "category": [
            "Painting & clay",
            "畫畫＆黏土"
        ],
        "ageMin": 3,
        "dates": [],
        "timesViaWhatsApp": true,
        "imageId": "d5ba93_f7603c9acca74d3d862b202b548ad888~mv2.jpg"
    },
    {
        "slug": "heartfelt-christmas-card",
        "en": "Heartfelt Christmas Card (Painting)",
        "zh": "滿載心意聖誕卡",
        "category": [
            "Painting",
            "畫畫"
        ],
        "ageMin": 5,
        "dates": [],
        "timesViaWhatsApp": true,
        "imageId": "d5ba93_006081044f9341248571d52f619bf9e2~mv2.jpg"
    }
];
    const DURATION = {"en":"2 hrs 15 min","zh":"2 小時 15 分"};
    const PRICE = {"en":"HK$480 incl. materials","zh":"HK$480 包材料"};
    const HERO_SUMMARY = {"en":"2 hrs 15 min per class | HK$480 incl. materials | Ages 3+","zh":"每堂 2 小時 15 分｜HK$480 包材料｜3 歲起"};
    const CARD_META = {"en":"2 hrs 15 min | HK$480 incl. materials","zh":"2 小時 15 分｜HK$480 包材料"};
    const TIMES_WHATSAPP = {"en":"Times available on WhatsApp enquiry","zh":"時間可 WhatsApp 查詢"};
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
/* IC_CHRISTMAS_CATALOGUE_END */

  if (customElements.get('christmas-workshop-2026')) return;

  const HERO_IMAGE = 'https://static.wixstatic.com/media/52f9c8_660ad1c3fec745b3a6d999821da2b22c~mv2.webp';

  const HIGHLIGHTS_2025 = [
    { imageId: 'd5ba93_29dac7ba47534e3486c0797a28090490~mv2.png', title: '超級英雄戰鬥車（黏土）' },
    { imageId: 'd5ba93_962bcd04e1af45e9907a4146487f0424~mv2.png', title: '浮滑絨禮物盒（黏土）' },
    { imageId: 'd5ba93_10d6e9fcbc0c41fea1c0579550043359~mv2.png', title: '雪地小企鵝（黏土）' },
    { imageId: 'd5ba93_7a28c89eabfc42468a15318c313f8560~mv2.png', title: '亞克力立牌·聖誕篇（漫畫）' },
    { imageId: 'd5ba93_531fec5fe5994b5dae80054353572432~mv2.png', title: '冬日微景觀雪球（手工）' },
    { imageId: 'd5ba93_7d4be0fe891848209adcc4895cd69d0c~mv2.png', title: '彩虹之約·重生（手工）' },
    { imageId: 'd5ba93_3da78ff065c24f02b00346ad21a1f114~mv2.png', title: '松鼠花環彩繪（塑膠彩繪）' },
    { imageId: 'd5ba93_b35ea66f0f18416fadb3eaecdf882285~mv2.png', title: '冬日聖誕手套派對（塑膠彩繪）' },
    { imageId: 'd5ba93_82fbb8d9f7bf4efa863151f846a98586~mv2.png', title: '冬日雪人夢幻夜（塑膠彩繪）' },
    { imageId: 'd5ba93_6b9cd29aeaa8475b903547c7fc7aa781~mv2.png', title: 'Procreate x 水彩聖誕卡' },
    { imageId: 'd5ba93_fa890943211248f083859427f318dfc4~mv2.png', title: '「袋」表心意（針織）' },
    { imageId: 'd5ba93_daad466fa9514b8ba8aad0c953d4a290~mv2.png', title: '甜甜蛋糕聖誕（肌理畫）' }
  ];
  function highlightUrl(id, w, h, q) {
    return 'https://static.wixstatic.com/media/' + id + '/v1/fill/w_' + w + ',h_' + h + ',al_c,q_' + q + ',enc_auto/' + id;
  }
  const styles = `
    :host{display:block;width:100vw!important;max-width:100vw!important;position:relative;left:50%;margin-left:-50vw!important;color:#283b30;background:#faf7ef;font-family:system-ui,-apple-system,"PingFang TC","Microsoft JhengHei",sans-serif;line-height:1.65}
    *,*::before,*::after{box-sizing:border-box} h1,h2,h3,p{margin-top:0} h1,h2,h3{line-height:1.22} a{color:inherit} .wrap{width:min(1160px,calc(100% - 40px));margin:auto}
    .hero{position:relative;overflow:hidden;text-align:center;background:radial-gradient(circle at 14% 20%,#f3ddd0,transparent 34%),radial-gradient(circle at 88% 80%,#dce8d8,transparent 30%),#f7efe2;padding:clamp(60px,9vw,110px) 0}
    .hero:before,.hero:after{position:absolute;color:#bd7b54;opacity:.72;font-size:clamp(45px,8vw,100px)} .hero:before{content:'🎄';left:7%;top:12%}.hero:after{content:'❄️';right:8%;bottom:10%}
    .eyebrow{font-size:.75rem;letter-spacing:.18em;font-weight:800;color:#a32934;text-transform:uppercase}.hero h1{font-family:Georgia,"Noto Serif TC",serif;font-size:clamp(2.5rem,6vw,5rem);font-weight:500;color:#284c37;margin:18px 0}.lead{max-width:690px;margin:0 auto 26px;font-size:clamp(1rem,1.6vw,1.2rem)}
    .actions{display:flex;justify-content:center;gap:12px;flex-wrap:wrap}.button{appearance:none;border:2px solid #a42e38;background:#a42e38;color:white;border-radius:999px;padding:12px 21px;min-height:48px;display:inline-flex;align-items:center;justify-content:center;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;text-align:center}.button:hover{background:#84242d;border-color:#84242d}.button.secondary{background:transparent;color:#31563e;border-color:#31563e}.button.secondary:hover{background:#e0ebdf}.button:focus-visible{outline:3px solid #bb7b19;outline-offset:3px}
    .section{padding:clamp(48px,7vw,80px) 0}.section-head{max-width:700px;margin:0 auto 32px;text-align:center}.section h2{font-family:Georgia,"Noto Serif TC",serif;font-size:clamp(2rem,3.4vw,3rem);font-weight:500;color:#284c37;margin:10px 0 14px}.subtle{color:#536458}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}.card{display:flex;flex-direction:column;overflow:hidden;background:white;border:1px solid #e5e0d5;border-radius:18px;box-shadow:0 8px 24px #274a2910}.art{min-height:118px;display:flex;align-items:center;justify-content:center;gap:10px;color:#52694f;background:linear-gradient(125deg,#dce8d7,#f6e0d4);font-size:.85rem;text-align:center}.art .star{font-size:2.2rem;color:#b66c58}.card{border-top:4px solid #a42e38}.card:nth-child(3n+2){border-top-color:#31563e}.card:nth-child(3n){border-top-color:#c49539}.card-body{padding:22px;display:flex;flex-direction:column;flex:1}.tag{font-size:.73rem;letter-spacing:.09em;font-weight:800;color:#a32934;text-transform:uppercase}.card h3{font-size:1.18rem;margin:10px 0 8px}.card-age{font-size:.9rem;font-weight:700;color:#31563e;margin:0 0 6px}.card-meta{font-size:.92rem;color:#536458;margin:0 0 16px;line-height:1.45}.card .button{margin-top:auto;font-size:.87rem;padding:9px 12px}.note{font-size:.87rem;color:#536458;margin:22px 0 0}.hero-summary{font-size:clamp(1.05rem,1.8vw,1.28rem);font-weight:700;margin:0 auto 14px;max-width:720px;line-height:1.5}.offer{background:#e5ede1;border-radius:22px;padding:clamp(25px,5vw,55px)}.offer-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}.offer h3{font-size:1.18rem}.offer p{margin:8px 0}.faq{max-width:760px;margin:auto}.faq-item{border-bottom:1px solid #dddcd2;padding:18px 0}.faq-item h3{font-size:1.04rem;margin:0 0 7px}.faq-item p{margin:0}.final{background:linear-gradient(130deg,#294d38,#183d30);border-top:7px solid #b4323e;color:white;text-align:center;padding:60px 20px}.final:before{content:'🎅  ✨  🎄  ✨  🎅';display:block;color:#f7dc9d;font-size:2rem}.offer h3:before{content:'🎁 ';}.final h2{color:white}.final p{margin-bottom:22px}
    .art{height:190px;min-height:190px;overflow:hidden}.art img{width:100%;height:100%;object-fit:cover;display:block}
    .hero{background:linear-gradient(90deg,rgba(21,43,31,.85),rgba(21,43,31,.48)),url('${HERO_IMAGE}') center/cover no-repeat;color:#fff;min-height:580px;display:flex;align-items:center}.hero .wrap{position:relative;z-index:1}.hero h1,.hero .eyebrow{color:#fff}.hero .hero-summary,.hero .lead{text-shadow:0 1px 4px #17291d}.hero .button.secondary{border-color:white;color:white;background:#162f24a8}.hero:before{content:'';position:absolute;inset:-300px 0 0;opacity:.65;pointer-events:none;background-image:radial-gradient(3px 3px at 20px 30px,#fff 98%,transparent),radial-gradient(2px 2px at 95px 90px,#fff 98%,transparent),radial-gradient(3px 3px at 160px 145px,#fff 98%,transparent);background-size:220px 220px;animation:snowfall 14s linear infinite}.hero:after{display:none}@keyframes snowfall{to{transform:translateY(220px)}}@media(prefers-reduced-motion:reduce){.hero:before{animation:none}}
    .section{width:100vw;margin-left:calc(50% - 50vw);padding:clamp(64px,8vw,110px) 0;background:linear-gradient(180deg,#fffaf0,#f4f0e6)}.section:nth-of-type(2n){background:linear-gradient(180deg,#edf4ea,#fffaf0)}.wrap{width:min(1320px,calc(100vw - 64px));max-width:none}.section-head{max-width:900px;margin-bottom:48px}.section h2{font-size:clamp(2.35rem,4vw,4rem)}.section-lead,.subtle{font-size:1.15rem}.grid{gap:26px}.card{border-radius:24px;box-shadow:0 14px 34px rgba(39,74,41,.12)}.card-body{padding:28px}.card h3{font-size:1.4rem}.card-age{font-size:1rem}.card-meta{font-size:1.02rem}.tag{font-size:.82rem}.card .button{font-size:1rem;padding:12px 16px}.offer{position:relative;overflow:hidden;border-radius:30px;padding:clamp(34px,5vw,68px);box-shadow:0 18px 45px rgba(39,74,41,.14);border:1px solid #d2dfcf}.offer:after{content:'🎄  ✨  ❄️';position:absolute;right:34px;top:25px;font-size:2.2rem;opacity:.7}.offer h2{font-size:clamp(2.5rem,4vw,4rem)}.offer-grid{gap:28px}.offer-grid>div{background:#ffffff99;border:1px solid #ffffffc7;border-radius:22px;padding:24px}.offer h3{font-size:1.45rem}.offer p,.note{font-size:1.08rem;line-height:1.75}.faq{max-width:980px}.faq h2{font-size:clamp(2.5rem,4vw,4rem);margin-bottom:34px}.faq-item{background:#fff;border:1px solid #e2ded3;border-radius:18px;margin:16px 0;padding:24px 28px;box-shadow:0 8px 22px rgba(39,74,41,.07)}.faq-item h3{font-size:1.25rem}.faq-item p{font-size:1.08rem;line-height:1.75;color:#536458}@media(max-width:950px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}} @media(max-width:520px){.wrap{width:calc(100vw - 32px)}.grid,.offer-grid{grid-template-columns:1fr}.hero:before{opacity:.35}.actions .button{width:100%}.card h3{font-size:1.25rem}.section h2,.faq h2,.offer h2{font-size:2.25rem}.offer:after{right:16px;font-size:1.4rem}}
    @media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
    /* Prevent horizontal drift inside Wix's narrow mobile custom-element iframe. */
    :host{width:100%!important;max-width:100%!important;left:auto!important;margin-left:0!important;overflow-x:clip}
    .section{width:100%!important;margin-left:0!important}
    .wrap{width:calc(100% - 32px)!important;max-width:1320px}
    .hero,.section,.final{max-width:100%;overflow-x:clip}
    @media(min-width:1400px){.section,.hero,.final{width:100vw!important;position:relative;left:50%;margin-left:-50vw!important}}
    @media(min-width:768px){:host{width:100vw!important;max-width:100vw!important;left:50%!important;margin-left:-50vw!important;overflow-x:clip}.section,.hero,.final{width:100vw!important;max-width:none!important;left:auto!important;margin-left:0!important}.wrap{width:min(1320px,calc(100vw - 64px))!important}}
    @media(max-width:767px){:host{width:100%!important;max-width:100%!important;left:auto!important;margin:0!important;overflow-x:clip}.section,.hero,.final{width:100%!important;max-width:100%!important;left:auto!important;margin-left:0!important}.wrap{width:calc(100% - 32px)!important}}
    /* Wix desktop preview runs the element in a 480px iframe, so use that viewport to identify desktop. */
    @media(min-width:460px){:host{width:100vw!important;max-width:100vw!important;left:50%!important;margin-left:-50vw!important;overflow-x:clip}.section,.hero,.final{width:100vw!important;max-width:none!important;left:auto!important;margin-left:0!important}.wrap{width:min(1320px,calc(100vw - 64px))!important}}
    @media(max-width:459px){.hero{min-height:430px;padding:48px 0}.hero h1{font-size:clamp(2rem,9vw,2.55rem)}.lead{font-size:1rem;padding:0 4px}.section{padding:46px 0}.section h2,.faq h2,.offer h2{font-size:2rem}.section-head{margin-bottom:28px}.grid{gap:18px}.art{height:165px;min-height:165px}.card-body{padding:20px}.card h3{font-size:1.15rem}.card .button{font-size:.94rem}.offer{padding:24px;border-radius:22px}.offer-grid>div{padding:18px}.offer h3{font-size:1.2rem}.offer p,.note{font-size:.96rem}.faq-item{padding:18px}.faq-item h3{font-size:1.1rem}.faq-item p{font-size:.96rem}.final{padding:46px 16px}}
    /* Compact iPhone layout: smaller type and tighter spacing while keeping tap targets comfortable. */
    @media(max-width:459px){
      .hero{min-height:360px;padding:30px 0 34px;background-position:64% center}
      .hero .wrap{width:calc(100% - 32px)!important}
      .hero-eyebrow,.eyebrow{font-size:.68rem;letter-spacing:.12em}
      .hero h1{font-size:1.75rem;line-height:1.12;margin:10px 0}
      .hero .hero-summary{font-size:.92rem;line-height:1.4;margin-bottom:10px}
      .hero .lead{font-size:.88rem;line-height:1.45;margin-bottom:16px;padding:0 2px}
      .actions{gap:8px}
      .actions .button{width:auto;min-width:145px;min-height:40px;padding:9px 12px;font-size:.82rem}
      .section{padding:34px 0}
      .section h2,.faq h2,.offer h2{font-size:1.75rem;line-height:1.18}
      .section-head{margin-bottom:22px}
      .section-lead,.subtle{font-size:.92rem;line-height:1.5}
      .grid{gap:14px}
      .art{height:140px;min-height:140px}.art.pdf-art{height:auto;min-height:0;aspect-ratio:300/260}
      .card-body{padding:16px}
      .card h3{font-size:1.05rem;margin:8px 0 6px}
      .tag{font-size:.72rem}
      .card-age{font-size:.86rem}
      .card-meta{font-size:.88rem;line-height:1.45;margin-bottom:12px}
      .card .button{min-height:40px;font-size:.86rem;padding:8px 11px}
      .offer{padding:22px;border-radius:22px}
      .offer-grid{gap:16px}
      .offer-grid>div{padding:16px}
      .offer h3,.faq-item h3{font-size:1rem}
      .offer p,.note,.faq-item p{font-size:.9rem;line-height:1.55}
      .faq-item{padding:15px 0}
      .final{padding:38px 16px}
    }
    /* Tighten the FAQ on narrow phones to match the compact page rhythm. */
    @media(max-width:459px){
      .faq h2{font-size:1.5rem;line-height:1.2;margin-bottom:18px}
      .faq-item{margin:10px 0;padding:13px 14px;border-radius:16px}
      .faq-item h3{font-size:.92rem;line-height:1.35;margin-bottom:5px}
      .faq-item p{font-size:.84rem;line-height:1.45}
    }
    .card-media-link{display:block;color:inherit;text-decoration:none}
    .card-title-link{color:inherit;text-decoration:none}
    .card-title-link:hover{text-decoration:underline}
    .card-media-link:focus-visible,.card-title-link:focus-visible{outline:3px solid #bb7b19;outline-offset:-3px}
    .card-actions{margin-top:auto;display:flex;flex-direction:column;gap:8px;width:100%}
    .card .button{margin-top:0;width:100%}
    .highlights-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}
    .highlights-item{margin:0;border-radius:16px;overflow:hidden;background:#f3eee4;border:1px solid #e5e0d5;box-shadow:0 8px 22px rgba(39,74,41,.08)}
    .highlights-item button{appearance:none;display:block;width:100%;margin:0;padding:0;border:0;background:transparent;cursor:zoom-in}
    .highlights-item button:focus-visible{outline:3px solid #bb7b19;outline-offset:-3px}
    .highlights-item img{width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;display:block;vertical-align:middle}
    @media(max-width:950px){.highlights-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:520px){.highlights-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}}
    .hl-lightbox{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(20,28,22,.88)}
    .hl-lightbox[hidden]{display:none}
    .hl-lightbox-inner{position:relative;max-width:min(1080px,96vw);max-height:92vh}
    .hl-lightbox img{display:block;max-width:96vw;max-height:86vh;width:auto;height:auto;aspect-ratio:4/5;object-fit:contain;border-radius:12px;box-shadow:0 18px 48px rgba(0,0,0,.35)}
    .hl-close,.hl-nav{appearance:none;position:absolute;border:0;background:#fff;color:#284c37;width:44px;height:44px;border-radius:999px;font:inherit;font-size:1.4rem;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
    .hl-close{top:-8px;right:-8px}
    .hl-prev{left:-8px;top:50%;transform:translateY(-50%)}
    .hl-next{right:-8px;top:50%;transform:translateY(-50%)}
    .hl-close:focus-visible,.hl-nav:focus-visible{outline:3px solid #bb7b19;outline-offset:2px}
    @media(max-width:767px){.hl-prev{left:4px}.hl-next{right:4px}.hl-close{top:4px;right:4px}}
  `;
  class ChristmasWorkshop extends HTMLElement {
    static get observedAttributes() { return ['locale']; }
    constructor() { super(); this.attachShadow({mode:'open'}); this.onClick = this.onClick.bind(this); this.onKeydown = this.onKeydown.bind(this); }
    connectedCallback() { this.render(); this.shadowRoot.addEventListener('click', this.onClick); }
    disconnectedCallback() { this.closeHighlight(); this.shadowRoot.removeEventListener('click', this.onClick); }
    attributeChangedCallback() { if (this.isConnected) this.render(); }
    get zh() {
      const explicit = (this.getAttribute('locale') || '').toLowerCase();
      if (/^(zh|en)/.test(explicit)) return explicit.startsWith('zh');
      if (/\/zh(?:\/|$)/i.test(window.location.pathname)) return true;
      return (document.documentElement.lang || '').toLowerCase().startsWith('zh');
    }
    onClick(event) {
      const waLink = event.target.closest('a[href]');
      if (waLink && /wa\.me/i.test(waLink.getAttribute('href') || '')) {
        trackChristmasWaClick(this, waLink);
        return;
      }
      const button = event.target.closest('[data-scroll]');
      if (button) {
        this.shadowRoot.getElementById('workshops').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
        return;
      }
      const opener = event.target.closest('[data-highlight-open]');
      if (opener) { this.openHighlight(Number(opener.getAttribute('data-index'))); return; }
      if (event.target.closest('[data-highlight-step]')) {
        this.stepHighlight(Number(event.target.closest('[data-highlight-step]').getAttribute('data-highlight-step')));
        return;
      }
      if (event.target.hasAttribute('data-highlight-close') || event.target.closest('[data-highlight-close-btn]')) this.closeHighlight();
    }
    onKeydown(event) {
      const box = this.shadowRoot && this.shadowRoot.getElementById('hl-lightbox');
      if (!box || box.hidden) return;
      if (event.key === 'Escape') { event.preventDefault(); this.closeHighlight(); }
      if (event.key === 'ArrowRight') { event.preventDefault(); this.stepHighlight(1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); this.stepHighlight(-1); }
    }
    highlightSrc(index, large) {
      const item = HIGHLIGHTS_2025[index];
      return highlightUrl(item.imageId, large ? 1080 : 540, large ? 1350 : 675, large ? 84 : 80);
    }
    highlightAlt(index, zh) {
      const title = HIGHLIGHTS_2025[index].title;
      return zh ? title + '｜2025 聖誕工作坊作品' : '2025 Christmas workshop student artwork – ' + title;
    }
    openHighlight(index) {
      const box = this.shadowRoot.getElementById('hl-lightbox');
      if (!box) return;
      this._hlIndex = (index + HIGHLIGHTS_2025.length) % HIGHLIGHTS_2025.length;
      this._hlPrevFocus = this.shadowRoot.activeElement;
      this.paintHighlight();
      box.hidden = false;
      document.addEventListener('keydown', this.onKeydown);
      const closeBtn = box.querySelector('.hl-close');
      if (closeBtn) closeBtn.focus();
    }
    stepHighlight(delta) {
      this._hlIndex = ((this._hlIndex || 0) + delta + HIGHLIGHTS_2025.length) % HIGHLIGHTS_2025.length;
      this.paintHighlight();
    }
    paintHighlight() {
      const box = this.shadowRoot.getElementById('hl-lightbox');
      if (!box) return;
      const img = box.querySelector('img');
      const zh = this.zh;
      const index = this._hlIndex || 0;
      img.src = this.highlightSrc(index, true);
      img.alt = this.highlightAlt(index, zh);
    }
    closeHighlight() {
      const box = this.shadowRoot && this.shadowRoot.getElementById('hl-lightbox');
      if (box && !box.hidden) box.hidden = true;
      document.removeEventListener('keydown', this.onKeydown);
      if (this._hlPrevFocus && this._hlPrevFocus.focus) this._hlPrevFocus.focus();
      this._hlPrevFocus = null;
    }
    render() {
      const zh = this.zh;
      const t = (en, chinese) => zh ? chinese : en;
      const wa = (name) => 'https://wa.me/85265808022?text=' + encodeURIComponent(name ? t(`Hello, I would like to enquire about ${name} in Christmas Workshop 2026.`, `你好，我想查詢2026聖誕工作坊「${name}」的名額及報名。`) : t('Hello, I would like to enquire about Christmas Workshop 2026.', '你好，我想查詢2026聖誕工作坊的名額及報名。'));
      const cat = icChristmasWorkshopCatalogue();
      const detailPrefix = zh ? 'https://www.icacademy.com.hk/zh' : 'https://www.icacademy.com.hk';
      const cards = cat.LANDING_COURSES.map((course, index) => {
        const title = zh ? course.zh : course.en.replace(/&/g, '&amp;');
        const detailHref = `${detailPrefix}/short-term-course/christmas-workshop-2026/${course.slug}`;
        const src = cat.posterFillUrl(course.imageId, 432, 540, 75);
        const loading = index < 2 ? 'eager' : 'lazy';
        const art = `<div class="art"><img src="${src}" alt="${title.replace(/"/g, '&quot;')}" width="432" height="540" loading="${loading}" decoding="async"></div>`;
        const media = `<a class="card-media-link" href="${detailHref}" target="_top">${art}</a>`;
        const heading = `<h3><a class="card-title-link" href="${detailHref}" target="_top">${title}</a></h3>`;
        const ageLine = zh ? `${course.ageMin} 歲+` : `Ages ${course.ageMin}+`;
        const metaLine = zh ? cat.CARD_META.zh : cat.CARD_META.en;
        const detailBtn = `<a class="button secondary" href="${detailHref}" target="_top">${t('View course details', '查看課程詳情')}</a>`;
        return `<article class="card">${media}<div class="card-body"><div class="tag">${String(index + 1).padStart(2, '0')} / ${course.category[zh ? 1 : 0]}</div>${heading}<p class="card-age">${ageLine}</p><p class="card-meta">${metaLine}</p><div class="card-actions">${detailBtn}<a class="button" href="${wa(zh ? course.zh : course.en)}" target="_blank" rel="noopener noreferrer">${t('Ask about availability', '查詢空位')}</a></div></div></article>`;
      }).join('');
      const highlightItems = HIGHLIGHTS_2025.map((item, index) => {
        const alt = this.highlightAlt(index, zh).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
        return `<figure class="highlights-item"><button type="button" data-highlight-open data-index="${index}"><img src="${this.highlightSrc(index, false)}" alt="${alt}" width="540" height="675" loading="lazy" decoding="async"></button></figure>`;
      }).join('');
      const lightboxLabel = t('2025 Christmas Workshop Highlights', '2025 聖誕工作坊作品回顧');
      const heroSummary = zh ? cat.HERO_SUMMARY.zh : cat.HERO_SUMMARY.en;
      const leadCopy = t(
        'Ten festive creative workshops for children — clay, crafts, glass painting, acrylic painting, comics, painting and digital art. Small-group teaching with materials included.',
        '10 款節日主題工作坊：黏土、手作、玻璃畫、塑膠彩、漫畫、繪畫及電繪。小班教學，材料全包。'
      );
      this.shadowRoot.innerHTML = `<style>${styles}</style><div lang="${zh?'zh-Hant':'en'}"><section class="hero"><div class="wrap"><div class="eyebrow">IC Academy · Christmas Workshop 2026</div><h1>${t('Christmas Art Workshops','聖誕藝術工作坊')}</h1><p class="hero-summary">${heroSummary}</p><p class="lead">${leadCopy}</p><div class="actions"><button class="button secondary" type="button" data-scroll>${t('Explore workshops','探索工作坊')}</button><a class="button" href="${wa()}" target="_blank" rel="noopener noreferrer">${t('Enquire on WhatsApp','WhatsApp 查詢聖誕工作坊')}</a></div></div></section><section class="section" id="workshops"><div class="wrap"><div class="section-head"><div class="eyebrow">Festive creations</div><h2>${t('Ten festive workshops','10 款聖誕創作主題')}</h2><p class="subtle">${t('Choose a workshop and enquire about places on WhatsApp.','揀選心儀主題，以 WhatsApp 查詢名額。')}</p></div><div class="grid">${cards}</div><p class="note">${t('Class times on course pages are December 2026 and January 2027 unless shown as available on WhatsApp enquiry.','課程詳情頁所列時間為 2026 年 12 月及 2027 年 1 月；標示「WhatsApp 查詢」的課程請向學院確認時段。')}</p></div></section><section class="section" id="highlights-2025"><div class="wrap"><div class="section-head"><div class="eyebrow">Christmas 2025</div><h2>${t('2025 Christmas Workshop Highlights','2025 聖誕工作坊作品回顧')}</h2><p class="subtle">${t('Artwork made by our students last Christmas','去年學員嘅聖誕作品')}</p></div><div class="highlights-grid">${highlightItems}</div></div></section><section class="section"><div class="wrap"><div class="offer"><div class="eyebrow">Christmas 2026</div><h2>${t('Early-bird offers','聖誕早鳥優惠')}</h2><div class="offer-grid"><div><h3>${t('Returning students','舊生優惠')}</h3><p>${t('Enrol in any workshop and receive a HK$100 workshop coupon.','報讀任何一個 Workshop，即送 HK$100 Workshop Coupon。')}</p><p>${t('Enrol in two workshops at the same time and enjoy 50% off the second workshop.','同時報讀兩個 Workshop，第二個享半價。')}</p></div><div><h3>${t('New students','新生優惠')}</h3><p>${t('10% off individual enrolment.','單獨報讀享 9 折。')}</p><p>${t('Two new students enrolling together each receive 15% off.','兩位新生同行，各享 85 折。')}</p></div></div><p class="note">${t('Each student may use each offer once. Offers cannot be combined with other discounts. Please enquire for full terms.','每位學生每個優惠只可使用一次；優惠不可與其他折扣同時使用。詳細條款請向學院查詢。')}</p></div></div></section><section class="section"><div class="wrap faq"><h2>${t('Frequently asked questions','常見問題')}</h2><div class="faq-item"><h3>${t('Are materials included?','需要自備材料嗎？')}</h3><p>${t('Yes. All workshops use small-group teaching, and materials are included.','不用。所有工作坊均採用小班教學，材料全包。')}</p></div><div class="faq-item"><h3>${t('How do I register?','如何報名？')}</h3><p>${t('Contact us on WhatsApp at 6580 8022 to check session availability.','請 WhatsApp 6580 8022 查詢心儀課程的最新名額及報名安排。')}</p></div><div class="faq-item"><h3>${t('Where is IC Academy?','上課地點？')}</h3><p>${t('Shop 3, G/F, No. 79F Waterloo Road, Kowloon, Hong Kong.','九龍窩打老道 79F 號地下 3 號舖。')}</p></div></div></section><section class="final"><h2>${t('Make something magical this Christmas','一起創造聖誕回憶')}</h2><p>${t('Office','電話')}: 2711 3006 · WhatsApp: 6580 8022</p><a class="button" href="${wa()}" target="_blank" rel="noopener noreferrer">${t('Enquire now','立即查詢')}</a></section><div class="hl-lightbox" id="hl-lightbox" hidden role="dialog" aria-modal="true" aria-label="${lightboxLabel}" data-highlight-close><div class="hl-lightbox-inner"><button type="button" class="hl-close" data-highlight-close-btn aria-label="${t('Close','關閉')}">×</button><button type="button" class="hl-nav hl-prev" data-highlight-step="-1" aria-label="${t('Previous artwork','上一幅作品')}">‹</button><img alt="" width="1080" height="1350"><button type="button" class="hl-nav hl-next" data-highlight-step="1" aria-label="${t('Next artwork','下一幅作品')}">›</button></div></div></div>`;
    }
  }
  customElements.define('christmas-workshop-2026', ChristmasWorkshop);
})();
