/* Join page: tabs, pledge card generator, enquiry form */
(function () {
  "use strict";
  var J = window.JRC, SITE = window.SITE || {};

  /* ---------- Tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('#join-tabs [role="tab"]'));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t); });
    t.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        selectTab(tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length], true);
      }
    });
  });
  function tabFromHash() {
    var h = location.hash.replace("#", "");
    var t = tabs.filter(function (x) { return x.getAttribute("aria-controls") === h; })[0];
    if (t) { selectTab(t); setTimeout(function () { document.getElementById("how").scrollIntoView(); }, 100); }
  }
  tabFromHash();
  window.addEventListener("hashchange", tabFromHash);

  /* ---------- Pledge card ---------- */
  var canvas = document.getElementById("pc-canvas");
  var THEMES = {
    red: { a: "#d7262f", b: "#9f1119", soft: "#fdecec", bg: "#fff8f2", ink: "#1d1b2c" },
    blue: { a: "#2c5fd4", b: "#173a8f", soft: "#e8eefc", bg: "#f6f8ff", ink: "#1d1b2c" },
    green: { a: "#0a7f71", b: "#05514a", soft: "#e3f4f1", bg: "#f3fbf9", ink: "#1d1b2c" }
  };
  var HEAD = '"Baloo Thambi 2", "Noto Sans Tamil", sans-serif';
  var BODY = '"Inter", "Noto Sans Tamil", sans-serif';

  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ""; }

  function wrap(ctx, text, maxW) {
    var words = text.split(/\s+/), lines = [], line = "";
    words.forEach(function (w) {
      var test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
    });
    if (line) lines.push(line);
    return lines;
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  function drawCard() {
    if (!canvas) return;
    var ctx = canvas.getContext("2d"), W = canvas.width, H = canvas.height;
    var lang = val("pc-lang") || "en", th = THEMES[val("pc-color")] || THEMES.red;
    var P = window.JRC_PLEDGE;
    var name = val("pc-name") || (lang === "ta" ? "உங்கள் பெயர்" : "Your Name");
    var school = val("pc-school"), cls = val("pc-class");
    var L = function (en, ta) { return lang === "ta" ? ta : en; };

    // background
    ctx.fillStyle = th.bg; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 0.08; ctx.fillStyle = th.a;
    ctx.beginPath(); ctx.arc(W - 60, H - 80, 300, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(80, 420, 140, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;

    // header band
    var g = ctx.createLinearGradient(0, 0, W, 300);
    g.addColorStop(0, th.a); g.addColorStop(1, th.b);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 280);
    ctx.globalAlpha = 0.12; ctx.strokeStyle = "#fff"; ctx.lineWidth = 46;
    ctx.beginPath(); ctx.arc(W - 40, 40, 170, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
    ctx.fillStyle = "#fff"; ctx.textBaseline = "alphabetic";
    ctx.font = "800 84px " + HEAD; ctx.fillText("JRC Salem", 80, 140);
    ctx.font = "600 34px " + BODY; ctx.globalAlpha = 0.92;
    ctx.fillText(L("Junior Red Cross · Salem District", "இளம் செஞ்சிலுவைச் சங்கம் · சேலம்"), 82, 200);
    ctx.globalAlpha = 1;

    // card panel
    var px = 64, py = 330, pw = W - 128, ph = 760;
    ctx.save(); ctx.shadowColor = "rgba(29,27,44,.12)"; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12;
    ctx.fillStyle = "#fff"; roundRect(ctx, px, py, pw, ph, 36); ctx.fill(); ctx.restore();

    // title pill
    ctx.fillStyle = th.soft; roundRect(ctx, px + 48, py + 46, lang === "ta" ? 420 : 360, 66, 33); ctx.fill();
    ctx.fillStyle = th.a; ctx.font = "700 34px " + HEAD;
    ctx.fillText(L("My JRC Pledge", "என் JRC உறுதிமொழி"), px + 78, py + 92);

    // pledge text (auto-fit)
    var text = (lang === "ta" ? P.ta : P.en).replace("{name}", name);
    var maxW = pw - 96, boxH = 470, size = lang === "ta" ? 34 : 38, lines, lh;
    do {
      ctx.font = "500 " + size + "px " + (lang === "ta" ? BODY : HEAD);
      lines = wrap(ctx, text, maxW); lh = size * (lang === "ta" ? 1.62 : 1.42);
      size -= 1;
    } while (lines.length * lh > boxH && size > 18);
    ctx.fillStyle = th.ink;
    var y = py + 175;
    lines.forEach(function (ln) { ctx.fillText(ln, px + 48, y); y += lh; });

    // signature area
    var sy = py + ph - 120;
    ctx.strokeStyle = "#e8e0da"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px + 48, sy - 34); ctx.lineTo(px + pw - 48, sy - 34); ctx.stroke();
    ctx.fillStyle = th.ink; ctx.font = "800 46px " + HEAD;
    var nm = name.length > 26 ? name.slice(0, 26) + "…" : name;
    ctx.fillText(nm, px + 48, sy + 16);
    ctx.fillStyle = "#5f5d73"; ctx.font = "500 28px " + BODY;
    var meta = [school, cls ? L("Class ", "வகுப்பு ") + cls : ""].filter(Boolean).join(" · ");
    if (meta.length > 60) meta = meta.slice(0, 60) + "…";
    if (meta) ctx.fillText(meta, px + 48, sy + 62);

    // footer
    var d = new Date();
    var dateStr = d.getDate() + " " + J.MONTHS[lang][d.getMonth()] + " " + d.getFullYear();
    ctx.fillStyle = th.ink; ctx.font = "800 64px " + HEAD;
    ctx.fillText("“I Serve”", 80, 1200);
    ctx.fillStyle = th.a; ctx.font = "700 30px " + BODY;
    ctx.fillText(L("Health · Service · Friendship", "உடல்நலம் · சேவை · நட்பு"), 82, 1252);
    ctx.fillStyle = "#5f5d73"; ctx.font = "500 26px " + BODY; ctx.textAlign = "right";
    ctx.fillText(dateStr, W - 80, 1200);
    ctx.fillText(L("A personal keepsake", "தனிப்பட்ட நினைவுச் சின்னம்"), W - 80, 1252);
    ctx.textAlign = "left";
  }

  function fileName() { return "jrc-pledge-" + (val("pc-name") || "card").toLowerCase().replace(/[^a-z0-9஀-௿]+/g, "-").replace(/^-|-$/g, "") + ".png"; }
  function toBlob(cb) { canvas.toBlob(cb, "image/png"); }

  if (canvas) {
    document.getElementById("pc-lang").value = J.lang;
    ["pc-name", "pc-school", "pc-class", "pc-lang", "pc-color"].forEach(function (id) {
      var el = document.getElementById(id);
      el.addEventListener("input", drawCard);
      el.addEventListener("change", drawCard);
    });
    document.getElementById("pc-download").addEventListener("click", function () {
      toBlob(function (b) {
        var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = fileName();
        document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
        J.toast(J.t("pc.saved"), "download");
      });
    });
    var shareBtn = document.getElementById("pc-share");
    shareBtn.addEventListener("click", function () {
      toBlob(function (b) {
        var file = new File([b], fileName(), { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: "My JRC pledge", text: J.t("pc.shareText") }).catch(function () { /* cancelled */ });
        } else {
          J.toast(J.t("pc.noShare"), "info");
        }
      });
    });
    // redraw once the web fonts are ready
    drawCard();
    if (document.fonts && document.fonts.load) {
      Promise.all([document.fonts.load('800 80px "Baloo Thambi 2"'), document.fonts.load('500 30px "Inter"'), document.fonts.load('500 30px "Noto Sans Tamil"'), document.fonts.load('500 30px "Baloo Thambi 2"')])
        .then(drawCard, drawCard);
      document.fonts.ready.then(drawCard);
    }
  }

  /* ---------- Enquiry form ---------- */
  var form = document.getElementById("enq-form");
  var phoneLink = document.getElementById("enq-phone");
  if (phoneLink && SITE.convener && SITE.convener.phones && SITE.convener.phones[0]) {
    phoneLink.href = J.telHref(SITE.convener.phones[0]);
    phoneLink.textContent = J.fmtPhone(SITE.convener.phones[0]);
  }
  function data() {
    var f = new FormData(form), o = {};
    f.forEach(function (v, k) { o[k] = String(v).trim(); });
    return o;
  }
  function validate() {
    var o = data(), errs = {};
    if (!o.name || o.name.length < 2) errs.name = J.t("enq.errName");
    if (!o.role) errs.role = J.t("enq.errRole");
    if (o.phone && !/^[+\d][\d\s-]{6,14}$/.test(o.phone)) errs.phone = J.t("enq.errPhone");
    if (!o.message || o.message.length < 10) errs.message = J.t("enq.errMsg");
    form.querySelectorAll("[data-err]").forEach(function (el) {
      var k = el.getAttribute("data-err");
      el.textContent = errs[k] || "";
      el.closest(".field").classList.toggle("invalid", !!errs[k]);
    });
    var first = Object.keys(errs)[0];
    if (first) { var inp = form.querySelector('[name="' + first + '"]'); if (inp) inp.focus(); }
    return first ? null : o;
  }
  function body(o) {
    return ["Name: " + o.name, "I am a: " + o.role, o.school ? "School / organisation: " + o.school : "", o.phone ? "Phone: " + o.phone : "", "Topic: " + o.topic, "", o.message, "", "— sent from the JRC Salem website"].filter(function (l, i, a) { return l !== "" || a[i - 1] !== ""; }).join("\n");
  }
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var o = validate(); if (!o) return;
      var subject = "JRC Salem enquiry: " + o.topic + " — " + o.name;
      window.location.href = "mailto:" + (SITE.enquiryEmail || "") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body(o));
      J.toast(J.t("enq.opened"), "mail");
    });
    document.getElementById("enq-copy").addEventListener("click", function () {
      var o = validate(); if (!o) return;
      var text = body(o);
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(function () { J.toast(J.t("enq.copied"), "copy"); }, function () {
        var ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); J.toast(J.t("enq.copied"), "copy"); } catch (err) { /* ignore */ }
        ta.remove();
      });
    });
    var wa = document.getElementById("enq-wa");
    if (SITE.enquiryWhatsApp) {
      wa.hidden = false;
      wa.addEventListener("click", function () {
        var o = validate(); if (!o) return;
        window.open("https://wa.me/" + SITE.enquiryWhatsApp.replace(/\D/g, "") + "?text=" + encodeURIComponent(body(o)), "_blank", "noopener");
      });
    }
    form.addEventListener("input", function (e) {
      var f = e.target.closest(".field");
      if (f && f.classList.contains("invalid")) { f.classList.remove("invalid"); var er = f.querySelector(".err"); if (er) er.textContent = ""; }
    });
  }

  J.onLang(function (l) {
    var sel = document.getElementById("pc-lang");
    if (sel) { sel.value = l; drawCard(); }
  });
})();
