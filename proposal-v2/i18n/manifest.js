// FeelGood proposal language registry.
// To add a language: add one entry here and create the matching <code>.js file.
(function loadProposalLanguages(document) {
  var config = {
  "assetVersion": "1230-assessment-copy",
  "adultUserGuideVideo": "proposal/videos/dcas-adult-user-guide-en.mp4?v=20261206-flight",
  "promoVideos": {
    "ko": "proposal/school-20261219/lesson-ko.mp4",
    "en": "proposal/school-20261219/lesson-en.mp4",
    "university-ko": "proposal/videos/dcas-result-guide-adult-ko.mp4?v=20261207-logo",
    "university-en": "proposal/videos/dcas-result-guide-adult-en.mp4?v=20261206-flight"
  },
  "promoVideoLanguage": {
    "ko": "ko"
  },
  "defaultPromoVideoLanguage": "en",
  "languages": [
    {
      "code": "ko",
      "label": "🇰🇷 한국어",
      "dir": "ltr",
      "reportCode": "ko",
      "dashboardCode": "ko"
    },
    {
      "code": "en",
      "label": "🇺🇸 English",
      "dir": "ltr",
      "reportCode": "en",
      "dashboardCode": "en"
    },
    {
      "code": "zh",
      "label": "🇨🇳 中文",
      "dir": "ltr",
      "reportCode": "zh",
      "dashboardCode": "zh-CN"
    },
    {
      "code": "mn",
      "label": "🇲🇳 Монгол",
      "dir": "ltr",
      "reportCode": "mn",
      "dashboardCode": "mn"
    },
    {
      "code": "th",
      "label": "🇹🇭 ไทย",
      "dir": "ltr",
      "reportCode": "th",
      "dashboardCode": "th"
    },
    {
      "code": "vi",
      "label": "🇻🇳 Tiếng Việt",
      "dir": "ltr",
      "reportCode": "vi",
      "dashboardCode": "vi"
    },
    {
      "code": "ja",
      "label": "🇯🇵 日本語",
      "dir": "ltr",
      "reportCode": "ja",
      "dashboardCode": "ja"
    },
    {
      "code": "ar",
      "label": "🇸🇦 العربية",
      "dir": "rtl",
      "reportCode": "ar",
      "dashboardCode": "ar"
    },
    {
      "code": "ru",
      "label": "🇷🇺 Русский",
      "dir": "ltr",
      "reportCode": "ru",
      "dashboardCode": "ru"
    },
    {
      "code": "km",
      "label": "🇰🇭 ភាសាខ្មែរ",
      "dir": "ltr",
      "reportCode": "en",
      "dashboardCode": "km"
    },
    {
      "code": "zh-TW",
      "label": "🇹🇼 繁體中文",
      "dir": "ltr",
      "reportCode": "zh",
      "dashboardCode": "zh-TW",
      "status": "ai-draft"
    },
    {
      "code": "es",
      "label": "🇪🇸 Español",
      "dir": "ltr",
      "reportCode": "en",
      "dashboardCode": "es",
      "status": "ai-draft"
    },
    {
      "code": "fr",
      "label": "🇫🇷 Français",
      "dir": "ltr",
      "reportCode": "en",
      "dashboardCode": "fr",
      "status": "ai-draft"
    },
    {
      "code": "it",
      "label": "🇮🇹 Italiano",
      "dir": "ltr",
      "reportCode": "en",
      "dashboardCode": "it",
      "status": "ai-draft"
    },
    {
      "code": "az",
      "label": "🇦🇿 Azərbaycan",
      "dir": "ltr",
      "reportCode": "en",
      "dashboardCode": "az",
      "status": "ai-draft"
    }
    ,{"code":"ms","label":"🇲🇾 Bahasa Melayu","dir":"ltr","reportCode":"ms","dashboardCode":"en","status":"ai-draft"}
  ]
};
  window.PROPOSAL_I18N_CONFIG = config;
  window.LANG = window.LANG || {};
  var source = document.currentScript && document.currentScript.src;
  var canonicalBase = source.slice(0, source.lastIndexOf('/') + 1);
  var localeBase = document.currentScript.dataset.localeBase;
  var base = localeBase ? new URL(localeBase, document.baseURI).href : canonicalBase;
  config.languages.forEach(function (language) {
    var src = base + language.code + '.js?v=' + encodeURIComponent(config.assetVersion);
    document.write('<script src="' + src + '"><\/script>');
    var institution = new URL('../../proposal/future-me/i18n/' + language.code + '.js', canonicalBase).href;
    document.write('<script src="' + institution + '?v=' + config.assetVersion + '"><\/script>');
  });
})(document);
