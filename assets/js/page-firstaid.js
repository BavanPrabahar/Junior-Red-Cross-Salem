/* First aid page: helplines, DRSABC stepper, guide + dialog, CPR trainer, myths, kit checklist */
(function () {
  "use strict";
  var J = window.JRC, FA = window.FIRST_AID || [], CATS = window.FIRST_AID_CATS || {};

  /* ---------- Helplines ---------- */
  function renderHelplines() { J.helplines(document.getElementById("helplines")); }

  /* ---------- DRSABC ---------- */
  var DR = [
    { l: "D", w: { en: "Danger", ta: "ஆபத்து" }, d: { en: "Is it safe? Check for traffic, fire, electricity, water or falling objects before you go near. Your safety comes first.", ta: "பாதுகாப்பானதா? அருகில் செல்லும் முன் போக்குவரத்து, தீ, மின்சாரம், நீர், விழும் பொருட்கள் உள்ளனவா எனப் பாருங்கள். உங்கள் பாதுகாப்பே முதலில்." } },
    { l: "R", w: { en: "Response", ta: "பதில்" }, d: { en: "Tap both shoulders and ask loudly, “Can you hear me?” No answer means they are unresponsive.", ta: "இரு தோள்களையும் தட்டி, “கேட்கிறதா?” என்று சத்தமாகக் கேளுங்கள். பதில் இல்லையென்றால் நினைவிழந்துள்ளார்." } },
    { l: "S", w: { en: "Send for help", ta: "உதவிக்கு அழை" }, d: { en: "Call 108 or 112 — or point at one person and say, “You, call 108!” Ask for the first aid kit.", ta: "108 அல்லது 112 அழையுங்கள் — அல்லது ஒருவரைச் சுட்டிக்காட்டி “நீங்கள் 108 அழையுங்கள்!” என்று சொல்லுங்கள். முதலுதவிப் பெட்டியைக் கேளுங்கள்." } },
    { l: "A", w: { en: "Airway", ta: "சுவாசப்பாதை" }, d: { en: "Open the airway: one hand on the forehead, two fingers under the chin, tilt the head gently back.", ta: "சுவாசப்பாதையைத் திறங்கள்: ஒரு கை நெற்றியில், இரண்டு விரல்கள் தாடைக்கு அடியில் — தலையை மெதுவாகப் பின்னால் சாய்க்கவும்." } },
    { l: "B", w: { en: "Breathing", ta: "சுவாசம்" }, d: { en: "Look at the chest, listen and feel for normal breathing for up to 10 seconds. Gasping is not normal breathing.", ta: "10 விநாடிகள் வரை மார்பைப் பார்த்து, கேட்டு, உணர்ந்து இயல்பான சுவாசத்தைச் சரிபார்க்கவும். மூச்சுத் திணறல் இயல்பான சுவாசம் அல்ல." } },
    { l: "C", w: { en: "CPR", ta: "CPR" }, d: { en: "Not breathing normally? Start chest compressions at once — 100 to 120 a minute, 5–6 cm deep. Breathing? Use the recovery position.", ta: "இயல்பான சுவாசம் இல்லையா? உடனே மார்பு அழுத்தம் தொடங்குங்கள் — நிமிடத்துக்கு 100–120, 5–6 செ.மீ. ஆழம். சுவாசிக்கிறாரா? மீட்பு நிலையில் வையுங்கள்." } }
  ];
  var drIndex = 0;
  function renderDR() {
    var tabs = document.getElementById("dr-tabs"), panel = document.getElementById("dr-panel");
    if (!tabs) return;
    tabs.innerHTML = DR.map(function (s, i) {
      return '<button class="step-pill" type="button" role="tab" aria-selected="' + (i === drIndex) + '" data-i="' + i + '"><b>' + s.l + "</b><span>" + J.esc(J.tx(s.w)) + "</span></button>";
    }).join("");
    var s = DR[drIndex];
    panel.innerHTML = '<div class="big">' + s.l + "</div><div><h3>" + J.esc(J.tx(s.w)) + "</h3><p>" + J.esc(J.tx(s.d)) + "</p></div>" +
      '<div class="btn-row"><button class="btn btn-sm" type="button" data-dr="-1" ' + (drIndex === 0 ? "disabled" : "") + ' aria-label="Previous">' + J.icon("chevron-left") + '</button><button class="btn btn-sm btn-primary" type="button" data-dr="1" ' + (drIndex === DR.length - 1 ? "disabled" : "") + ">" + J.esc(J.t("common.next")) + J.icon("chevron-right") + "</button></div>";
  }
  document.addEventListener("click", function (e) {
    var p = e.target.closest("#dr-tabs [data-i]");
    if (p) { drIndex = +p.getAttribute("data-i"); renderDR(); return; }
    var n = e.target.closest("[data-dr]");
    if (n) { drIndex = Math.max(0, Math.min(DR.length - 1, drIndex + (+n.getAttribute("data-dr")))); renderDR(); }
  });

  /* ---------- Guide ---------- */
  var cat = "all", query = "", current = -1, done = {};
  var CAT_STYLE = { critical: "ic-service", injury: "ic-gold", bites: "ic-health", environment: "ic-friend", everyday: "ic-health" };

  function matches(item) {
    if (cat !== "all" && item.cat !== cat) return false;
    if (!query) return true;
    var hay = [item.title.en, item.title.ta, item.summary.en, item.summary.ta].concat(item.steps.map(function (s) { return s.en + " " + s.ta; })).join(" ").toLowerCase();
    return query.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }
  function visible() { return FA.filter(matches); }

  function renderCats() {
    var el = document.getElementById("fa-cats");
    if (!el) return;
    el.innerHTML = Object.keys(CATS).map(function (k) {
      return '<button class="chip" type="button" data-cat="' + k + '" aria-pressed="' + (k === cat) + '">' + J.esc(J.tx(CATS[k])) + "</button>";
    }).join("");
  }
  function renderGrid() {
    var el = document.getElementById("fa-grid");
    if (!el) return;
    var list = visible();
    el.innerHTML = list.map(function (item) {
      var idx = FA.indexOf(item);
      return '<button class="fa-card" type="button" data-fa="' + idx + '">' +
        '<span class="row"><span class="card-icon ' + (CAT_STYLE[item.cat] || "") + '">' + J.icon(item.icon) + "</span>" +
        (item.cat === "critical" ? '<span class="badge badge-red">' + J.esc(J.tx(CATS.critical)) + "</span>" : '<span class="badge">' + J.esc(J.tx(CATS[item.cat])) + "</span>") + "</span>" +
        "<h3>" + J.esc(J.tx(item.title)) + "</h3><p>" + J.esc(J.tx(item.summary)) + "</p>" +
        '<span class="open">' + J.esc(J.t("fa.steps", { n: item.steps.length })) + J.icon("arrow-right") + "</span></button>";
    }).join("");
    document.getElementById("fa-empty").hidden = list.length > 0;
  }

  function detailHTML(item, forPrint) {
    var d = done[item.id] || {};
    var count = Object.keys(d).length;
    return '<div class="fa-head"><span class="card-icon ' + (CAT_STYLE[item.cat] || "") + '">' + J.icon(item.icon) + '</span><h2 id="fa-d-title">' + J.esc(J.tx(item.title)) + "</h2></div>" +
      '<div class="callout red" style="margin-bottom:18px">' + J.icon("phone") + "<p>" + J.esc(J.tx(item.call)) + "</p></div>" +
      '<h3 class="fa-sub">' + J.icon("check-circle") + J.esc(J.t("fa.do")) + "</h3>" +
      (forPrint ? "" : '<div class="fa-progress"><span style="width:' + Math.round(100 * count / item.steps.length) + '%"></span></div>') +
      '<ol class="fa-steps">' + item.steps.map(function (s, i) {
        return '<li><button type="button" data-step="' + i + '" aria-pressed="' + (!!d[i]) + '"><span>' + J.esc(J.tx(s)) + "</span></button></li>";
      }).join("") + "</ol>" +
      '<h3 class="fa-sub">' + J.icon("x-circle") + J.esc(J.t("fa.dont")) + "</h3>" +
      '<ul class="crosses">' + item.donts.map(function (s) { return "<li>" + J.esc(J.tx(s)) + "</li>"; }).join("") + "</ul>";
  }

  var dlg = document.getElementById("fa-dialog");
  function openItem(idx) {
    current = idx;
    var item = FA[idx];
    document.getElementById("fa-d-cat").innerHTML = J.icon("kit") + "<span>" + J.esc(J.tx(CATS[item.cat])) + "</span>";
    document.getElementById("fa-detail").innerHTML = detailHTML(item);
    var list = visible(), pos = list.indexOf(item);
    document.getElementById("fa-prev").disabled = pos <= 0;
    document.getElementById("fa-next").disabled = pos === -1 || pos >= list.length - 1;
    if (dlg && !dlg.open) dlg.showModal();
    document.getElementById("fa-detail").scrollTop = 0;
    if (history.replaceState) history.replaceState(null, "", "#" + item.id);
  }
  if (dlg) dlg.addEventListener("close", function () {
    stopSpeech();
    current = -1;
    if (history.replaceState && FA.some(function (f) { return "#" + f.id === location.hash; })) history.replaceState(null, "", location.pathname + "#guide");
  });

  document.addEventListener("click", function (e) {
    var c = e.target.closest("#fa-cats [data-cat]");
    if (c) { cat = c.getAttribute("data-cat"); renderCats(); renderGrid(); return; }
    var card = e.target.closest("[data-fa]");
    if (card) { openItem(+card.getAttribute("data-fa")); return; }
    var st = e.target.closest("#fa-detail [data-step]");
    if (st && current >= 0) {
      var id = FA[current].id, i = +st.getAttribute("data-step");
      done[id] = done[id] || {};
      if (done[id][i]) delete done[id][i]; else done[id][i] = true;
      document.getElementById("fa-detail").innerHTML = detailHTML(FA[current]);
      if (Object.keys(done[id]).length === FA[current].steps.length) J.toast(J.t("fa.allDone"), "award");
    }
  });
  var search = document.getElementById("fa-search");
  if (search) search.addEventListener("input", function () { query = search.value.trim().toLowerCase(); renderGrid(); });
  function step(dir) {
    var list = visible(), pos = list.indexOf(FA[current]);
    var next = list[pos + dir];
    if (next) { stopSpeech(); openItem(FA.indexOf(next)); }
  }
  document.getElementById("fa-prev").addEventListener("click", function () { step(-1); });
  document.getElementById("fa-next").addEventListener("click", function () { step(1); });

  /* print */
  function printHTML(html) {
    var area = document.getElementById("print-area");
    if (!area) { area = document.createElement("div"); area.id = "print-area"; document.body.appendChild(area); }
    area.innerHTML = '<h1 style="font-size:20pt">JRC Salem — ' + J.esc(J.t("fa.printTitle")) + "</h1>" + html +
      '<p style="margin-top:16pt;font-size:9pt">' + J.esc(J.t("fa.printNote")) + "</p>";
    document.body.classList.add("printing");
    setTimeout(function () { window.print(); }, 50);
  }
  window.addEventListener("afterprint", function () { document.body.classList.remove("printing"); });
  document.getElementById("fa-print").addEventListener("click", function () {
    var item = FA[current];
    if (dlg) dlg.close();
    printHTML('<div class="fa-detail print-topic">' + detailHTML(item, true) + "</div>");
  });
  document.getElementById("print-all").addEventListener("click", function () {
    printHTML(FA.map(function (f) { return '<div class="fa-detail print-topic">' + detailHTML(f, true) + "</div>"; }).join(""));
  });

  /* speech */
  var speaking = false;
  function stopSpeech() { if ("speechSynthesis" in window) speechSynthesis.cancel(); speaking = false; }
  var speakBtn = document.getElementById("fa-speak");
  if (!("speechSynthesis" in window)) speakBtn.hidden = true;
  speakBtn.addEventListener("click", function () {
    if (speaking) { stopSpeech(); return; }
    var item = FA[current];
    var text = [J.tx(item.title)].concat(item.steps.map(function (s, i) { return (i + 1) + ". " + J.tx(s); }), [J.tx(item.call)]).join(". ");
    var u = new SpeechSynthesisUtterance(text);
    var want = J.lang === "ta" ? "ta" : "en";
    var voices = speechSynthesis.getVoices();
    var v = voices.filter(function (x) { return x.lang && x.lang.toLowerCase().indexOf(want) === 0; });
    var inV = v.filter(function (x) { return /IN/i.test(x.lang); });
    if (inV.length || v.length) u.voice = (inV[0] || v[0]);
    else if (want === "ta") { J.toast(J.t("fa.noTamilVoice"), "info"); }
    u.lang = want === "ta" ? "ta-IN" : "en-IN";
    u.rate = 0.95;
    u.onend = function () { speaking = false; };
    speaking = true;
    speechSynthesis.speak(u);
  });

  /* ---------- CPR trainer ---------- */
  var cpr = { mode: "hands", running: false, count: 0, total: 0, start: 0, timer: null, clock: null, taps: [] };
  var BPM = 110, beatMs = 60000 / BPM;
  var audioCtx = null;
  function click(accent) {
    if (!document.getElementById("cpr-sound").checked) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.frequency.value = accent ? 1320 : 880;
      g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.35, audioCtx.currentTime + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.08);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + 0.09);
    } catch (e) { /* audio not available */ }
  }
  var btn = document.getElementById("cpr-btn"), cnt = document.getElementById("cpr-count"), lbl = document.getElementById("cpr-label");
  function pulse() { btn.classList.add("beat"); setTimeout(function () { btn.classList.remove("beat"); }, 120); }
  function fmtTime(ms) { var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function setLabel(key) { lbl.textContent = J.t(key); lbl.removeAttribute("data-i18n"); }
  function helpText() {
    var h = document.getElementById("cpr-help");
    h.textContent = J.t(cpr.mode === "tap" ? "cpr.helpTap" : cpr.mode === "30:2" ? "cpr.help302" : "cpr.helpHands");
    document.getElementById("tap-zone").hidden = cpr.mode !== "tap";
    document.getElementById("cpr-start").hidden = cpr.mode === "tap";
  }
  function tick() {
    if (!cpr.running) return;
    cpr.count++; cpr.total++;
    cnt.textContent = cpr.count;
    pulse(); click(cpr.count % 10 === 0);
    document.getElementById("cpr-total").textContent = cpr.total;
    if (cpr.mode === "30:2" && cpr.count >= 30) {
      btn.classList.add("breaths"); setLabel("cpr.breaths");
      cpr.timer = setTimeout(function () {
        if (!cpr.running) return;
        btn.classList.remove("breaths"); cpr.count = 0; cnt.textContent = "0"; setLabel("cpr.push");
        cpr.timer = setTimeout(tick, beatMs);
      }, 4000);
      return;
    }
    if (cpr.mode === "hands" && cpr.count >= 30) cpr.count = 0;
    cpr.timer = setTimeout(tick, beatMs);
  }
  function startCPR() {
    cpr.running = true; cpr.count = 0; cpr.start = Date.now();
    setLabel("cpr.push");
    var sb = document.getElementById("cpr-start");
    sb.innerHTML = J.icon("pause") + "<span>" + J.esc(J.t("cpr.stop")) + "</span>";
    cpr.clock = setInterval(function () { document.getElementById("cpr-time").textContent = fmtTime(Date.now() - cpr.start); }, 250);
    tick();
  }
  function stopCPR() {
    cpr.running = false; clearTimeout(cpr.timer); clearInterval(cpr.clock);
    btn.classList.remove("breaths");
    var sb = document.getElementById("cpr-start");
    sb.innerHTML = J.icon("play") + "<span>" + J.esc(J.t("cpr.start")) + "</span>";
    setLabel(cpr.mode === "tap" ? "cpr.tapHere" : "cpr.ready");
  }
  function resetCPR() {
    stopCPR(); cpr.total = 0; cpr.count = 0; cpr.taps = [];
    cnt.textContent = "0";
    document.getElementById("cpr-total").textContent = "0";
    document.getElementById("cpr-time").textContent = "0:00";
    document.getElementById("cpr-rate").textContent = cpr.mode === "tap" ? "–" : BPM;
    document.getElementById("tap-feedback").textContent = "";
    document.getElementById("meter-needle").style.left = "50%";
  }
  function tap() {
    if (cpr.mode !== "tap") return;
    var now = performance.now();
    if (!cpr.start || !cpr.taps.length) { cpr.start = Date.now(); clearInterval(cpr.clock); cpr.clock = setInterval(function () { document.getElementById("cpr-time").textContent = fmtTime(Date.now() - cpr.start); }, 250); }
    cpr.taps.push(now);
    if (cpr.taps.length > 9) cpr.taps.shift();
    cpr.total++; cnt.textContent = cpr.total;
    document.getElementById("cpr-total").textContent = cpr.total;
    pulse(); click(false);
    if (cpr.taps.length >= 4) {
      var gaps = [];
      for (var i = 1; i < cpr.taps.length; i++) gaps.push(cpr.taps[i] - cpr.taps[i - 1]);
      var avg = gaps.reduce(function (a, b) { return a + b; }, 0) / gaps.length;
      var rate = Math.round(60000 / avg);
      if (avg > 2000) { cpr.taps = [now]; return; }
      document.getElementById("cpr-rate").textContent = rate;
      var pct = Math.max(0, Math.min(100, (rate - 70) / 80 * 100));
      document.getElementById("meter-needle").style.left = pct + "%";
      var fb = document.getElementById("tap-feedback");
      if (rate < 100) { fb.textContent = J.t("cpr.faster"); fb.className = "tap-feedback bad"; }
      else if (rate > 120) { fb.textContent = J.t("cpr.slower"); fb.className = "tap-feedback bad"; }
      else { fb.textContent = J.t("cpr.good"); fb.className = "tap-feedback good"; }
    }
  }
  document.getElementById("cpr-start").addEventListener("click", function () { if (cpr.running) stopCPR(); else startCPR(); });
  document.getElementById("cpr-reset").addEventListener("click", resetCPR);
  btn.addEventListener("pointerdown", function (e) { if (cpr.mode === "tap") { e.preventDefault(); tap(); } else if (!cpr.running) startCPR(); });
  document.addEventListener("keydown", function (e) {
    if (cpr.mode === "tap" && (e.code === "Space" || e.key === " ") && !/INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement.tagName)) { e.preventDefault(); tap(); }
  });
  document.getElementById("cpr-mode").addEventListener("click", function (e) {
    var b = e.target.closest("[data-mode]");
    if (!b) return;
    cpr.mode = b.getAttribute("data-mode");
    this.querySelectorAll("[data-mode]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    resetCPR(); helpText();
  });

  /* ---------- Myths ---------- */
  function renderMyths() {
    var el = document.getElementById("myth-grid");
    if (!el) return;
    el.innerHTML = (window.FIRST_AID_MYTHS || []).map(function (m) {
      return '<button class="flip myth" type="button" aria-pressed="false"><span class="flip-inner">' +
        '<span class="flip-face flip-front"><span class="tag">' + J.icon("x-circle") + J.esc(J.t("myth.myth")) + "</span><p>" + J.esc(J.tx(m.myth)) + '</p><span class="hint">' + J.icon("refresh") + J.esc(J.t("common.flip")) + "</span></span>" +
        '<span class="flip-face flip-back"><span class="tag">' + J.icon("check-circle") + J.esc(J.t("myth.fact")) + "</span><p>" + J.esc(J.tx(m.fact)) + "</p></span></span></button>";
    }).join("");
  }
  document.addEventListener("click", function (e) {
    var f = e.target.closest("#myth-grid .flip");
    if (f) f.setAttribute("aria-pressed", f.getAttribute("aria-pressed") === "true" ? "false" : "true");
  });

  /* ---------- Kit ---------- */
  var kit = J.store.getJSON("jrc-kit", {});
  function renderKit() {
    var el = document.getElementById("kit-list"), items = window.FIRST_AID_KIT || [];
    if (!el) return;
    el.innerHTML = items.map(function (k, i) {
      return '<label class="check-item"><input type="checkbox" data-k="' + i + '"' + (kit[i] ? " checked" : "") + "><span>" + J.esc(J.tx(k)) + "</span></label>";
    }).join("");
    updateKit();
  }
  function updateKit() {
    var n = (window.FIRST_AID_KIT || []).length, c = Object.keys(kit).filter(function (k) { return kit[k]; }).length;
    document.getElementById("kit-bar").style.width = (100 * c / n) + "%";
    document.getElementById("kit-count").textContent = c + " / " + n;
  }
  document.addEventListener("change", function (e) {
    var cb = e.target.closest("#kit-list [data-k]");
    if (!cb) return;
    kit[cb.getAttribute("data-k")] = cb.checked;
    J.store.setJSON("jrc-kit", kit);
    updateKit();
    var n = (window.FIRST_AID_KIT || []).length;
    if (Object.keys(kit).filter(function (k) { return kit[k]; }).length === n) J.toast(J.t("kit.full"), "award");
  });
  document.getElementById("kit-clear").addEventListener("click", function () { kit = {}; J.store.setJSON("jrc-kit", kit); renderKit(); });

  /* ---------- init ---------- */
  function renderAll() {
    renderHelplines(); renderDR(); renderCats(); renderGrid(); renderMyths(); renderKit(); helpText();
    if (!cpr.running) setLabel(cpr.mode === "tap" ? "cpr.tapHere" : "cpr.ready");
    if (current >= 0) openItem(current);
  }
  renderAll();
  J.onLang(renderAll);

  // open a topic from the address, e.g. first-aid.html#snakebite
  var h = location.hash.replace("#", "");
  var idx = FA.map(function (f) { return f.id; }).indexOf(h);
  if (idx >= 0) setTimeout(function () { openItem(idx); }, 300);
})();
