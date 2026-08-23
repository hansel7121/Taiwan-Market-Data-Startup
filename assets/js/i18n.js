/* ==========================================================================
   Withermount — language toggle
   English ships inline in the HTML, so the page reads correctly before this
   runs. This swaps text nodes in place; there is no reload and no /zh/ tree.

     <p data-i18n="home.lede">English text</p>
     <a data-i18n="nav.home" data-i18n-attr="title:nav.home">Home</a>
   ========================================================================== */

(function () {
  "use strict";

  var STORE_KEY = "wm_lang";
  var LANGS = {
    en: { html: "en",      label: "繁中", switchTo: "切換為中文" },
    zh: { html: "zh-Hant", label: "EN",   switchTo: "Switch to English" }
  };

  var dict = window.WM_STRINGS;
  if (!dict) { return; }

  function stored() {
    try { return localStorage.getItem(STORE_KEY); } catch (e) { return null; }
  }

  function remember(lang) {
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* private mode */ }
  }

  function initialLang() {
    var saved = stored();
    if (saved && dict[saved]) { return saved; }
    var nav = (navigator.language || "").toLowerCase();
    return nav.indexOf("zh") === 0 ? "zh" : "en";
  }

  function lookup(lang, key) {
    var table = dict[lang] || {};
    if (Object.prototype.hasOwnProperty.call(table, key)) { return table[key]; }
    if (window.console && lang !== "en") { console.warn("[i18n] missing " + lang + " string: " + key); }
    return (dict.en || {})[key];
  }

  function apply(lang) {
    var meta = LANGS[lang] || LANGS.en;
    document.documentElement.setAttribute("lang", meta.html);

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var value = lookup(lang, nodes[i].getAttribute("data-i18n"));
      if (value != null) { nodes[i].textContent = value; }
    }

    /* data-i18n-attr="placeholder:key, title:other.key" */
    var attrNodes = document.querySelectorAll("[data-i18n-attr]");
    for (var j = 0; j < attrNodes.length; j++) {
      var pairs = attrNodes[j].getAttribute("data-i18n-attr").split(",");
      for (var k = 0; k < pairs.length; k++) {
        var bits = pairs[k].split(":");
        if (bits.length !== 2) { continue; }
        var attrValue = lookup(lang, bits[1].trim());
        if (attrValue != null) { attrNodes[j].setAttribute(bits[0].trim(), attrValue); }
      }
    }

    var buttons = document.querySelectorAll(".lang-toggle");
    for (var m = 0; m < buttons.length; m++) {
      buttons[m].textContent = meta.label;
      buttons[m].setAttribute("aria-label", meta.switchTo);
    }

    window.WM_LANG = lang;

    /* Anything that decorates a translated string has to rebuild itself here:
       the loop above assigns textContent, which drops every child element the
       decoration added. hero.js re-splits the headline on this.             */
    document.dispatchEvent(new CustomEvent("wm:lang", { detail: lang }));
  }

  function start() {
    var lang = initialLang();
    apply(lang);

    var buttons = document.querySelectorAll(".lang-toggle");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var next = window.WM_LANG === "zh" ? "en" : "zh";
        remember(next);
        apply(next);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
