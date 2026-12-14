/* ==========================================================================
   JRC Salem — shared behaviour for every page
   (language switch, theme, navigation, emergency dialog, contacts, footer)
   ========================================================================== */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var I18N = window.I18N || { ta: {}, ui: { en: {}, ta: {} } };
  var Icons = window.JRCIcons;
  var root = document.documentElement;
  var listeners = [];

  /* ---------- small helpers ---------- */
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } },
    getJSON: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    setJSON: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var lang = store.get("jrc-lang", "en") === "ta" ? "ta" : "en";

  /** Pick the current-language text from {en, ta} (falls back to English). */
  function tx(o) {
    if (o == null) return "";
    if (typeof o === "string") return o;
    return (lang === "ta" && o.ta) ? o.ta : (o.en || "");
  }
  /** UI string for JS-generated text. */
  function t(key, vars) {
    var s = (I18N.ui[lang] && I18N.ui[lang][key]) || I18N.ui.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  }
  function icon(name, cls) { return Icons ? Icons.icon(name, cls) : ""; }

  function fmtPhone(num) {
    var d = String(num).replace(/\D/g, "");
    if (d.length === 10 && d[0] !== "0") return d.slice(0, 5) + " " + d.slice(5);
    if (d.length === 11 && d[0] === "0") return d.slice(0, 3) + " " + d.slice(3, 7) + " " + d.slice(7);
    return d;
  }
  function telHref(num) {
    var d = String(num).replace(/\D/g, "");
    if (d.length === 10 && d[0] !== "0") return "tel:+91" + d;
    return "tel:" + d;
  }

  var MONTHS = {
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    ta: ["ஜனவரி", "பிப்ரவரி", "மார்ச்", "ஏப்ரல்", "மே", "ஜூன்", "ஜூலை", "ஆகஸ்ட்", "செப்டம்பர்", "அக்டோபர்", "நவம்பர்", "டிசம்பர்"]
  };
  var MONTHS_SHORT = {
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    ta: ["ஜன", "பிப்", "மார்", "ஏப்", "மே", "ஜூன்", "ஜூலை", "ஆக", "செப்", "அக்", "நவ", "டிச"]
  };
  var WEEKDAYS = {
    en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    ta: ["ஞாயிறு", "திங்கள்", "செவ்வாய்", "புதன்", "வியாழன்", "வெள்ளி", "சனி"]
  };
  function fmtDate(d, withWeekday) {
    var s = d.getDate() + " " + MONTHS[lang][d.getMonth()] + " " + d.getFullYear();
    return withWeekday ? WEEKDAYS[lang][d.getDay()] + ", " + s : s;
  }

  /* ---------- toast ---------- */
  var toastWrap;
  function toast(msg, ic) {
    if (!toastWrap) {
      toastWrap = document.createElement("div");
      toastWrap.className = "toast-wrap";
      toastWrap.setAttribute("role", "status");
      toastWrap.setAttribute("aria-live", "polite");
      document.body.appendChild(toastWrap);
    }
    var el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = icon(ic || "check-circle") + "<span>" + esc(msg) + "</span>";
    toastWrap.appendChild(el);
    setTimeout(function () { el.style.opacity = "0"; el.style.transition = "opacity .3s"; }, 2600);
    setTimeout(function () { el.remove(); }, 3000);
  }

  /* ---------- language ---------- */
  function applyI18n(scope) {
    var dict = I18N.ta || {};
    var nodes = (scope || document).querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i], key = el.getAttribute("data-i18n");
      if (!el.hasAttribute("data-en")) el.setAttribute("data-en", el.innerHTML);
      if (lang === "ta" && dict[key] != null) el.innerHTML = dict[key];
      else el.innerHTML = el.getAttribute("data-en");
    }
    var attrs = (scope || document).querySelectorAll("[data-i18n-attr]");
    for (var j = 0; j < attrs.length; j++) {
      var a = attrs[j];
      a.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length < 2) return;
        var attr = parts[0].trim(), key = parts[1].trim(), keep = "data-en-" + attr;
        if (!a.hasAttribute(keep)) a.setAttribute(keep, a.getAttribute(attr) || "");
        a.setAttribute(attr, lang === "ta" && dict[key] != null ? dict[key] : a.getAttribute(keep));
      });
    }
  }

  var enTitle = document.title;
  function setLang(next, silent) {
    lang = next === "ta" ? "ta" : "en";
    store.set("jrc-lang", lang);
    root.lang = lang;
    applyI18n(document);
    var page = document.body.getAttribute("data-page");
    var tt = I18N.ta && I18N.ta["title." + page];
    document.title = lang === "ta" && tt ? tt : enTitle;
    var btn = document.getElementById("lang-toggle");
    if (btn) {
      btn.innerHTML = '<span lang="' + (lang === "ta" ? "en" : "ta") + '"><span class="long">' + (lang === "ta" ? "English" : "தமிழ்") + '</span><span class="short">' + (lang === "ta" ? "EN" : "த") + "</span></span>";
      btn.setAttribute("aria-label", lang === "ta" ? "Switch to English" : "தமிழில் படிக்க");
    }
    renderShared();
    if (!silent) listeners.forEach(function (fn) { try { fn(lang); } catch (e) { console.error(e); } });
    root.classList.remove("i18n-pending");
  }

  /* ---------- theme ---------- */
  function setTheme(th) {
    root.setAttribute("data-theme", th);
    store.set("jrc-theme", th);
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.innerHTML = icon(th === "dark" ? "sun" : "moon");
      btn.setAttribute("aria-label", th === "dark" ? t("theme.light") : t("theme.dark"));
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", th === "dark" ? "#0d0e19" : "#d7262f");
  }

  /* ---------- shared renderers (footer, SOS, contacts, social) ---------- */
  function helplineHTML(h, extraClass) {
    return '<a class="helpline' + (h.main ? " main" : "") + (extraClass ? " " + extraClass : "") + '" href="tel:' + esc(h.num) + '">' +
      '<span class="hi">' + icon(h.icon || "phone") + "</span>" +
      "<span><b>" + esc(h.num) + "</b><span>" + esc(tx(h.label)) + "</span></span></a>";
  }
  function JRCHelplines(container, opts) {
    if (!container) return;
    var list = (SITE.helplines || []).slice(0, opts && opts.limit ? opts.limit : 99);
    container.innerHTML = list.map(function (h, i) { return helplineHTML(h, i === 0 ? "first" : ""); }).join("");
  }

  function socialLinks(list) {
    var names = { facebook: "Facebook", instagram: "Instagram", x: "X (Twitter)", youtube: "YouTube", linkedin: "LinkedIn", web: "Website", whatsapp: "WhatsApp" };
    return (list || []).map(function (s) {
      var ic = s.type === "x" ? "x-logo" : s.type;
      return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener" aria-label="' + esc(names[s.type] || s.type) + '" title="' + esc(names[s.type] || s.type) + '">' + icon(ic) + "</a>";
    }).join("");
  }

  function contactCard(kind) {
    var c, avatar, title, roleLine, people = "", addrText, actions = [];
    if (kind === "convener" && SITE.convener) {
      c = SITE.convener;
      var initials = (c.name.en || "").replace(/^(Thiru|Mr|Mrs|Ms|Dr)\.?\s*/i, "").split(/[\s.]+/).filter(Boolean).map(function (w) { return w[0]; }).slice(-2).join("");
      avatar = '<span class="avatar">' + esc(initials || "JRC") + "</span>";
      title = tx(c.name);
      roleLine = tx(c.role);
      addrText = tx(c.org);
    } else if (kind === "district" && SITE.districtBranch) {
      c = SITE.districtBranch;
      avatar = '<span class="avatar">' + icon("home") + "</span>";
      title = tx(c.name);
      roleLine = t("contact.districtRole");
      addrText = tx(c.address);
      if (c.people && c.people.length) {
        people = '<ul class="people">' + c.people.map(function (p) { return "<li>" + esc(tx(p.role)) + ": " + esc(tx(p.name)) + "</li>"; }).join("") + "</ul>";
      }
    } else if (kind === "state" && SITE.stateBranch) {
      c = SITE.stateBranch;
      avatar = '<span class="avatar">' + icon("flag") + "</span>";
      title = tx(c.name);
      roleLine = tx(c.hours);
      addrText = tx(c.address);
    } else return "";

    (c.phones || []).forEach(function (p, i) {
      actions.push('<a class="btn btn-sm ' + (i === 0 && kind === "convener" ? "btn-primary" : "") + '" href="' + telHref(p) + '">' + icon("phone") + "<span>" + esc(fmtPhone(p)) + "</span></a>");
    });
    (c.emails || []).slice(0, 1).forEach(function (m) {
      actions.push('<a class="btn btn-sm" href="mailto:' + esc(m) + '">' + icon("mail") + "<span>" + esc(m) + "</span></a>");
    });
    if (c.map) actions.push('<a class="btn btn-sm btn-ghost" href="' + esc(c.map) + '" target="_blank" rel="noopener">' + icon("pin") + "<span>" + esc(t("contact.map")) + "</span></a>");
    if (c.web) actions.push('<a class="btn btn-sm btn-ghost" href="' + esc(c.web) + '" target="_blank" rel="noopener">' + icon("web") + "<span>ircstnb.org</span></a>");

    return '<article class="card contact-card' + (kind === "convener" ? " featured" : "") + '">' +
      (kind === "convener" ? '<span class="badge badge-red">' + icon("star") + esc(t("contact.mainContact")) + "</span>" : "") +
      '<div class="who">' + avatar + "<div><h3>" + esc(title) + '</h3><div class="role">' + esc(roleLine) + "</div></div></div>" +
      '<div class="addr">' + icon("pin") + "<span>" + esc(addrText) + "</span></div>" + people +
      '<div class="contact-actions">' + actions.join("") + "</div></article>";
  }

  function renderShared() {
    var year = document.querySelectorAll("[data-year]");
    for (var i = 0; i < year.length; i++) year[i].textContent = new Date().getFullYear();

    var fh = document.getElementById("footer-helplines");
    if (fh) {
      fh.innerHTML = (SITE.helplines || []).slice(0, 6).map(function (h) {
        return '<li><a href="tel:' + esc(h.num) + '"><b>' + esc(h.num) + "</b><span>" + esc(tx(h.label)) + "</span></a></li>";
      }).join("");
    }
    var fc = document.getElementById("footer-contact");
    if (fc && SITE.convener) {
      var c = SITE.convener, d = SITE.districtBranch || {};
      fc.innerHTML =
        "<p><strong>" + esc(tx(c.name)) + "</strong><br>" + esc(tx(c.role)) + "<br>" +
        (c.phones && c.phones[0] ? '<a href="' + telHref(c.phones[0]) + '">' + esc(fmtPhone(c.phones[0])) + "</a>" : "") + "</p>" +
        "<p>" + esc(tx(d.name)) + "<br>" + esc(tx(d.address)) + "</p>";
    }
    var fs = document.getElementById("footer-social");
    if (fs) fs.innerHTML = socialLinks((SITE.social.salem || []).concat(SITE.social.tamilnadu || []));

    var sos = document.getElementById("sos-list");
    if (sos) JRCHelplines(sos);

    var cg = document.querySelectorAll("[data-contacts]");
    for (var k = 0; k < cg.length; k++) {
      cg[k].innerHTML = contactCard("convener") + contactCard("district") + contactCard("state");
    }
    var soc = document.querySelectorAll("[data-social]");
    for (var m = 0; m < soc.length; m++) {
      var which = soc[m].getAttribute("data-social");
      soc[m].innerHTML = socialLinks(which === "all" ? (SITE.social.salem || []).concat(SITE.social.tamilnadu || [], SITE.social.national || []) : SITE.social[which]);
    }
  }

  /* ---------- counters ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count")) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    var plain = el.hasAttribute("data-plain");
    var dur = 1600, start = null;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) dur = 1;
    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur), e = 1 - Math.pow(1 - p, 3);
      var v = Math.round(target * e);
      el.textContent = (plain ? String(v) : v.toLocaleString("en-IN")) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------- init ---------- */
  function init() {
    if (Icons) Icons.render(document);
    setTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");
    setLang(lang, true);

    var lt = document.getElementById("lang-toggle");
    if (lt) lt.addEventListener("click", function () { setLang(lang === "ta" ? "en" : "ta"); toast(lang === "ta" ? "தமிழுக்கு மாற்றப்பட்டது" : "Switched to English", "globe"); });
    var tt = document.getElementById("theme-toggle");
    if (tt) tt.addEventListener("click", function () { setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"); });

    // mobile navigation
    var nt = document.getElementById("nav-toggle"), nav = document.getElementById("main-nav");
    if (nt && nav) {
      nt.addEventListener("click", function () {
        var open = nav.classList.toggle("is-open");
        nt.setAttribute("aria-expanded", open ? "true" : "false");
        nt.innerHTML = icon(open ? "x" : "menu");
      });
      nav.addEventListener("click", function (e) { if (e.target.closest("a")) { nav.classList.remove("is-open"); nt.setAttribute("aria-expanded", "false"); nt.innerHTML = icon("menu"); } });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("is-open")) nt.click(); });
    }

    // header shadow + back-to-top
    var header = document.querySelector(".site-header");
    var top = document.createElement("button");
    top.className = "to-top no-print";
    top.type = "button";
    top.setAttribute("aria-label", "Back to top");
    top.innerHTML = icon("arrow-up");
    top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    document.body.appendChild(top);
    function onScroll() {
      var y = window.scrollY || 0;
      if (header) header.classList.toggle("is-scrolled", y > 8);
      top.classList.toggle("show", y > 900);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // reveal on scroll + counters
    var revealEls = document.querySelectorAll(".reveal, [data-count]");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var el = en.target;
          if (el.classList.contains("reveal")) el.classList.add("is-visible");
          if (el.hasAttribute("data-count") && !el.dataset.done) { el.dataset.done = "1"; animateCount(el); }
          io.unobserve(el);
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); if (el.hasAttribute("data-count")) animateCount(el); });
    }

    // emergency dialog
    var sosBtns = document.querySelectorAll("[data-sos]");
    var dlg = document.getElementById("sos-dialog");
    sosBtns.forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.preventDefault();
        if (dlg && dlg.showModal) dlg.showModal(); else window.location.href = "tel:108";
      });
    });
    document.querySelectorAll("dialog.modal").forEach(function (d) {
      d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
      d.querySelectorAll("[data-close]").forEach(function (c) { c.addEventListener("click", function () { d.close(); }); });
    });

    // offline support (only works when served over http/https)
    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () { /* optional */ }); });
    }
  }

  window.JRC = {
    get lang() { return lang; },
    tx: tx, t: t, esc: esc, icon: icon, store: store, toast: toast,
    fmtPhone: fmtPhone, telHref: telHref, fmtDate: fmtDate,
    MONTHS: MONTHS, MONTHS_SHORT: MONTHS_SHORT,
    renderIcons: function (r) { if (Icons) Icons.render(r); },
    applyI18n: applyI18n,
    onLang: function (fn) { listeners.push(fn); },
    helplines: function (el, o) { JRCHelplines(el, o); }
  };
  init();
})();
