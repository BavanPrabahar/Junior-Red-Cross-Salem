/* Learn & play: quiz, handwash timer, blood group explorer, go-bag game */
(function () {
  "use strict";
  var J = window.JRC;

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ================= QUIZ ================= */
  var QZ = { state: "start", cat: null, qs: [], i: 0, score: 0, answered: false, picked: -1 };
  var box = document.getElementById("quiz-box");
  var best = J.store.getJSON("jrc-quiz-best", {});

  function startQuiz(cat) {
    var pool = (window.QUIZ || []).filter(function (q) { return cat === "mixed" || q.c === cat; });
    QZ.qs = shuffle(pool).slice(0, 10).map(function (q) {
      var order = shuffle(q.o.map(function (_, k) { return k; }));
      return { q: q, order: order };
    });
    QZ.cat = cat; QZ.i = 0; QZ.score = 0; QZ.answered = false; QZ.picked = -1; QZ.state = "play";
    renderQuiz();
    box.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function catName(id) { var c = (window.QUIZ_CATS || []).filter(function (x) { return x.id === id; })[0]; return c ? J.tx(c.name) : ""; }

  function renderQuiz() {
    if (!box) return;
    if (QZ.state === "start") {
      box.innerHTML = "<h3>" + J.esc(J.t("quiz.pick")) + '</h3><div class="quiz-cats">' + (window.QUIZ_CATS || []).map(function (c) {
        var n = c.id === "mixed" ? 10 : (window.QUIZ || []).filter(function (q) { return q.c === c.id; }).length;
        var b = best[c.id];
        return '<button class="quiz-cat" type="button" data-cat="' + c.id + '"><span class="card-icon ' + c.cls + '">' + J.icon(c.icon) + "</span><b>" + J.esc(J.tx(c.name)) + "</b><small>" +
          J.esc(b != null ? J.t("quiz.best", { n: b }) : J.t("quiz.count", { n: n })) + "</small></button>";
      }).join("") + "</div>";
      return;
    }
    if (QZ.state === "play") {
      var cur = QZ.qs[QZ.i], q = cur.q;
      var opts = cur.order.map(function (k, pos) {
        var cls = "";
        if (QZ.answered) { if (k === q.a) cls = " correct"; else if (k === QZ.picked) cls = " wrong"; }
        return '<button class="quiz-opt' + cls + '" type="button" data-k="' + k + '"' + (QZ.answered ? " disabled" : "") + '><span class="k">' + "ABCD"[pos] + "</span><span>" + J.esc(J.tx(q.o[k])) + "</span></button>";
      }).join("");
      var right = QZ.picked === q.a;
      box.innerHTML =
        '<div class="quiz-top"><span class="badge">' + J.esc(catName(QZ.cat)) + '</span><span class="badge badge-gold">' + J.icon("star") + J.esc(J.t("quiz.score", { n: QZ.score })) + "</span></div>" +
        '<div class="qbar"><span style="width:' + (100 * (QZ.i + (QZ.answered ? 1 : 0)) / QZ.qs.length) + '%"></span></div>' +
        '<p class="muted small" style="margin:10px 0 0">' + J.esc(J.t("quiz.of", { n: QZ.i + 1, total: QZ.qs.length })) + "</p>" +
        '<p class="quiz-q">' + J.esc(J.tx(q.q)) + "</p>" +
        '<div class="quiz-opts">' + opts + "</div>" +
        '<div class="quiz-feedback ' + (QZ.answered ? "show " + (right ? "good" : "bad") : "") + '">' + J.icon(right ? "check-circle" : "info") +
        "<p><strong>" + J.esc(right ? J.t("quiz.correct") : J.t("quiz.notQuite")) + "</strong> " + (QZ.answered ? J.esc(J.tx(q.e)) : "") + "</p></div>" +
        '<div class="quiz-actions"><button class="btn btn-ghost btn-sm" type="button" data-quit>' + J.icon("x") + J.esc(J.t("quiz.quit")) + "</button>" +
        (QZ.answered ? '<button class="btn btn-primary" type="button" data-next>' + J.esc(QZ.i === QZ.qs.length - 1 ? J.t("quiz.finish") : J.t("common.next")) + J.icon("arrow-right") + "</button>" : "") + "</div>";
      return;
    }
    // result
    var total = QZ.qs.length, pct = QZ.score / total, stars = pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : pct >= 0.3 ? 1 : 0;
    var circ = 2 * Math.PI * 70;
    var msg = J.t(stars === 3 ? "quiz.r3" : stars === 2 ? "quiz.r2" : stars === 1 ? "quiz.r1" : "quiz.r0");
    box.innerHTML = '<div class="quiz-result">' +
      '<div class="score-ring"><svg viewBox="0 0 170 170"><circle class="bg" cx="85" cy="85" r="70"/><circle class="fg" id="score-fg" cx="85" cy="85" r="70" stroke-dasharray="' + circ + '" stroke-dashoffset="' + circ + '"/></svg><b>' + QZ.score + "/" + total + "</b></div>" +
      '<div class="stars">' + [0, 1, 2].map(function (s) { return J.icon("star", s < stars ? "on" : ""); }).join("") + "</div>" +
      "<h3>" + J.esc(msg) + "</h3>" +
      '<p class="muted">' + J.esc(J.t("quiz.best", { n: best[QZ.cat] })) + "</p>" +
      '<div class="btn-row" style="justify-content:center"><button class="btn btn-primary" type="button" data-again>' + J.icon("refresh") + J.esc(J.t("quiz.again")) + '</button><button class="btn" type="button" data-quit>' + J.esc(J.t("quiz.other")) + "</button></div></div>";
    requestAnimationFrame(function () { setTimeout(function () { var fg = document.getElementById("score-fg"); if (fg) fg.style.strokeDashoffset = circ * (1 - pct); }, 60); });
    if (stars === 3 && QZ.celebrate) { QZ.celebrate = false; confetti(); }
  }

  if (box) box.addEventListener("click", function (e) {
    var c = e.target.closest("[data-cat]");
    if (c) { startQuiz(c.getAttribute("data-cat")); return; }
    var o = e.target.closest("[data-k]");
    if (o && !QZ.answered) {
      QZ.picked = +o.getAttribute("data-k"); QZ.answered = true;
      if (QZ.picked === QZ.qs[QZ.i].q.a) QZ.score++;
      renderQuiz();
      var nb = box.querySelector("[data-next]"); if (nb) nb.focus({ preventScroll: true });
      return;
    }
    if (e.target.closest("[data-next]")) {
      if (QZ.i < QZ.qs.length - 1) { QZ.i++; QZ.answered = false; QZ.picked = -1; }
      else {
        QZ.state = "result"; QZ.celebrate = true;
        if (best[QZ.cat] == null || QZ.score > best[QZ.cat]) { best[QZ.cat] = QZ.score; J.store.setJSON("jrc-quiz-best", best); }
      }
      renderQuiz(); return;
    }
    if (e.target.closest("[data-again]")) { startQuiz(QZ.cat); return; }
    if (e.target.closest("[data-quit]")) { QZ.state = "start"; renderQuiz(); }
  });

  function confetti() {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var cv = document.createElement("canvas");
    cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:400";
    document.body.appendChild(cv);
    var ctx = cv.getContext("2d"), W = cv.width = innerWidth, H = cv.height = innerHeight;
    var colors = ["#d7262f", "#2c5fd4", "#0a7f71", "#f2a20c", "#ffffff"];
    var parts = Array.from({ length: 140 }, function () {
      return { x: Math.random() * W, y: -20 - Math.random() * H * 0.5, vx: (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 4, r: 4 + Math.random() * 5, c: colors[Math.floor(Math.random() * colors.length)], a: Math.random() * 6 };
    });
    var t0 = performance.now();
    (function frame(t) {
      ctx.clearRect(0, 0, W, H);
      parts.forEach(function (p) { p.x += p.vx; p.y += p.vy; p.a += 0.1; ctx.fillStyle = p.c; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore(); });
      if (t - t0 < 3200) requestAnimationFrame(frame); else cv.remove();
    })(t0);
  }

  /* ================= HANDWASH ================= */
  var HW = [
    { s: 5, t: { en: "Wet your hands and apply soap", ta: "கைகளை நனைத்து சோப்பு போடுங்கள்" }, tip: { en: "Use clean running water.", ta: "சுத்தமான ஓடும் நீரைப் பயன்படுத்துங்கள்." } },
    { s: 4, t: { en: "Rub palm to palm", ta: "உள்ளங்கைகளைத் தேயுங்கள்" }, tip: { en: "Make a good lather.", ta: "நன்றாக நுரை வரட்டும்." } },
    { s: 4, t: { en: "Back of each hand", ta: "ஒவ்வொரு புறங்கையும்" }, tip: { en: "Right palm over left back, then swap.", ta: "வலது உள்ளங்கையை இடது புறங்கையின் மேல் தேய்த்து, பிறகு மாற்றுங்கள்." } },
    { s: 4, t: { en: "Between the fingers", ta: "விரல் இடுக்குகள்" }, tip: { en: "Lock fingers together and rub.", ta: "விரல்களைக் கோர்த்துத் தேயுங்கள்." } },
    { s: 4, t: { en: "Backs of the fingers", ta: "விரல்களின் பின்புறம்" }, tip: { en: "Hook fingers into the other palm.", ta: "விரல்களை மடக்கி மற்ற உள்ளங்கையில் தேயுங்கள்." } },
    { s: 4, t: { en: "Thumbs", ta: "கட்டைவிரல்கள்" }, tip: { en: "Twist each thumb inside the other hand.", ta: "ஒவ்வொரு கட்டைவிரலையும் மற்ற கைக்குள் சுழற்றித் தேயுங்கள்." } },
    { s: 4, t: { en: "Fingertips and nails", ta: "விரல் நுனிகள், நகங்கள்" }, tip: { en: "Rub them in circles on your palm.", ta: "உள்ளங்கையில் வட்டமாகத் தேயுங்கள்." } },
    { s: 4, t: { en: "Wrists", ta: "மணிக்கட்டுகள்" }, tip: { en: "Don't forget the wrists!", ta: "மணிக்கட்டை மறக்காதீர்கள்!" } },
    { s: 7, t: { en: "Rinse and dry with a clean cloth", ta: "கழுவி, சுத்தமான துணியால் துடையுங்கள்" }, tip: { en: "Turn off the tap with the cloth.", ta: "துணியால் குழாயை மூடுங்கள்." } }
  ];
  var HW_TOTAL = HW.reduce(function (a, b) { return a + b.s; }, 0);
  var hw = { running: false, t: 0, timer: null };
  function hwStepAt(t) { var acc = 0; for (var i = 0; i < HW.length; i++) { acc += HW[i].s; if (t < acc) return i; } return HW.length - 1; }
  function renderHW() {
    var ring = document.getElementById("hw-ring");
    if (!ring) return;
    var idx = hw.t >= HW_TOTAL ? -1 : hwStepAt(hw.t);
    var C = 603.2;
    ring.style.strokeDashoffset = C * (1 - hw.t / HW_TOTAL);
    document.getElementById("hw-sec").textContent = Math.max(0, Math.ceil(HW_TOTAL - hw.t));
    if (hw.t >= HW_TOTAL) {
      document.getElementById("hw-now").textContent = J.t("hw.done");
      document.getElementById("hw-tip").textContent = J.t("hw.doneTip");
      document.getElementById("hw-stepno").textContent = "";
    } else if (!hw.running && hw.t === 0) {
      document.getElementById("hw-now").textContent = J.t("hw.ready");
      document.getElementById("hw-tip").textContent = J.t("hw.readyTip");
      document.getElementById("hw-stepno").textContent = "";
    } else {
      document.getElementById("hw-now").textContent = J.tx(HW[idx].t);
      document.getElementById("hw-tip").textContent = J.tx(HW[idx].tip);
      document.getElementById("hw-stepno").textContent = J.t("hw.step", { n: idx + 1, total: HW.length });
    }
    document.getElementById("hw-dots").innerHTML = HW.map(function (_, i) {
      var cls = hw.t >= HW_TOTAL || (idx > i) ? "done" : (idx === i && (hw.running || hw.t > 0) ? "now" : "");
      return '<span class="' + cls + '"></span>';
    }).join("");
  }
  function hwStart() {
    if (hw.running) { hwPause(); return; }
    if (hw.t >= HW_TOTAL) hw.t = 0;
    hw.running = true;
    var last = performance.now(), prevIdx = hwStepAt(hw.t);
    setHWBtn();
    hw.timer = setInterval(function () {
      var now = performance.now(); hw.t += (now - last) / 1000; last = now;
      var idx = hwStepAt(hw.t);
      if (idx !== prevIdx && navigator.vibrate) navigator.vibrate(60);
      prevIdx = idx;
      if (hw.t >= HW_TOTAL) { hw.t = HW_TOTAL; hwPause(); J.toast(J.t("hw.done"), "sparkles"); }
      renderHW();
    }, 100);
  }
  function hwPause() { hw.running = false; clearInterval(hw.timer); setHWBtn(); }
  function setHWBtn() {
    var b = document.getElementById("hw-start");
    b.innerHTML = J.icon(hw.running ? "pause" : "play") + "<span>" + J.esc(J.t(hw.running ? "hw.pause" : (hw.t > 0 && hw.t < HW_TOTAL ? "hw.resume" : "hw.start"))) + "</span>";
  }
  var hs = document.getElementById("hw-start");
  if (hs) {
    hs.addEventListener("click", hwStart);
    document.getElementById("hw-reset").addEventListener("click", function () { hwPause(); hw.t = 0; renderHW(); setHWBtn(); });
  }

  /* ================= BLOOD GROUPS ================= */
  var GROUPS = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];
  function canGive(d, r) {
    var dAB = d.replace(/[+-]/, ""), rAB = r.replace(/[+-]/, "");
    var aboOk = dAB === "O" || dAB === rAB || rAB === "AB";
    var rhOk = d.slice(-1) === "-" || r.slice(-1) === "+";
    return aboOk && rhOk;
  }
  var bgSel = J.store.get("jrc-bg", "O+");
  function renderBG() {
    var pick = document.getElementById("bg-picker"), res = document.getElementById("bg-result");
    if (!pick) return;
    pick.innerHTML = GROUPS.map(function (g) {
      return '<button class="bg-btn" type="button" data-g="' + g + '" aria-pressed="' + (g === bgSel) + '">' + J.icon("droplet") + g + "</button>";
    }).join("");
    var give = GROUPS.filter(function (r) { return canGive(bgSel, r); });
    var get = GROUPS.filter(function (d) { return canGive(d, bgSel); });
    var note = bgSel === "O-" ? J.t("bg.universalDonor") : bgSel === "AB+" ? J.t("bg.universalRecipient") : "";
    res.innerHTML =
      '<div class="bg-row give"><h4>' + J.icon("arrow-right") + J.esc(J.t("bg.give", { g: bgSel })) + '</h4><div class="bg-tags">' + give.map(function (g) { return '<span class="bg-tag">' + g + "</span>"; }).join("") + "</div></div>" +
      '<div class="bg-row get"><h4>' + J.icon("heart") + J.esc(J.t("bg.get", { g: bgSel })) + '</h4><div class="bg-tags">' + get.map(function (g) { return '<span class="bg-tag">' + g + "</span>"; }).join("") + "</div></div>" +
      (note ? '<p class="bg-note"><strong>' + J.esc(note) + "</strong></p>" : "") +
      '<p class="bg-note">' + J.esc(J.t("bg.note")) + "</p>";
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("#bg-picker [data-g]");
    if (b) { bgSel = b.getAttribute("data-g"); J.store.set("jrc-bg", bgSel); renderBG(); }
  });

  /* ================= GO-BAG ================= */
  var ITEMS = [
    { e: "💧", ok: true, n: { en: "Drinking water", ta: "குடிநீர்" }, w: { en: "Clean water may not be available.", ta: "சுத்தமான நீர் கிடைக்காமல் போகலாம்." } },
    { e: "🍪", ok: true, n: { en: "Dry food (biscuits, rusk, dates)", ta: "உலர் உணவு (பிஸ்கட், ரஸ்க், பேரீச்சை)" }, w: { en: "Food that doesn't need cooking.", ta: "சமைக்கத் தேவையில்லாத உணவு." } },
    { e: "🩹", ok: true, n: { en: "First aid kit & medicines", ta: "முதலுதவிப் பெட்டி & மருந்துகள்" }, w: { en: "For injuries and regular medicines.", ta: "காயங்களுக்கும் வழக்கமான மருந்துகளுக்கும்." } },
    { e: "🔦", ok: true, n: { en: "Torch with spare batteries", ta: "டார்ச் & கூடுதல் பேட்டரிகள்" }, w: { en: "Power often fails in disasters.", ta: "பேரிடரில் மின்சாரம் அடிக்கடி துண்டிக்கப்படும்." } },
    { e: "📱", ok: true, n: { en: "Mobile phone & power bank", ta: "கைபேசி & பவர் பேங்க்" }, w: { en: "To call 108/112 and family.", ta: "108/112 மற்றும் குடும்பத்தை அழைக்க." } },
    { e: "📄", ok: true, n: { en: "Documents in a waterproof bag", ta: "நீர்புகாப் பையில் ஆவணங்கள்" }, w: { en: "Aadhaar, ration card, certificates.", ta: "ஆதார், குடும்ப அட்டை, சான்றிதழ்கள்." } },
    { e: "📣", ok: true, n: { en: "Whistle", ta: "விசில்" }, w: { en: "To call for help if trapped.", ta: "சிக்கிக்கொண்டால் உதவிக்கு அழைக்க." } },
    { e: "💵", ok: true, n: { en: "Some cash", ta: "சிறிது பணம்" }, w: { en: "ATMs may not work.", ta: "ஏடிஎம்கள் வேலை செய்யாமல் போகலாம்." } },
    { e: "👕", ok: true, n: { en: "Spare clothes & towel", ta: "மாற்று உடை & துண்டு" }, w: { en: "To stay dry and warm.", ta: "ஈரமின்றி, கதகதப்பாக இருக்க." } },
    { e: "🧼", ok: true, n: { en: "Soap, sanitiser & masks", ta: "சோப்பு, சானிடைசர், முகக்கவசம்" }, w: { en: "Prevents infections in shelters.", ta: "முகாம்களில் தொற்றுகளைத் தடுக்கும்." } },
    { e: "🥤", ok: true, n: { en: "ORS packets", ta: "ORS பாக்கெட்டுகள்" }, w: { en: "For diarrhoea and dehydration.", ta: "வயிற்றுப்போக்கு, நீரிழப்புக்கு." } },
    { e: "📻", ok: true, n: { en: "Battery radio", ta: "பேட்டரி ரேடியோ" }, w: { en: "For official warnings and news.", ta: "அதிகாரப்பூர்வ எச்சரிக்கைகள், செய்திகளுக்கு." } },
    { e: "📺", ok: false, n: { en: "Television", ta: "தொலைக்காட்சி" }, w: { en: "Heavy and useless without power.", ta: "கனமானது; மின்சாரம் இன்றிப் பயனில்லை." } },
    { e: "🎮", ok: false, n: { en: "Video game console", ta: "வீடியோ கேம் கருவி" }, w: { en: "Not needed to stay safe.", ta: "பாதுகாப்புக்குத் தேவையில்லை." } },
    { e: "💐", ok: false, n: { en: "Glass flower vase", ta: "கண்ணாடிப் பூச்சாடி" }, w: { en: "Breakable and heavy.", ta: "உடையக்கூடியது, கனமானது." } },
    { e: "🧴", ok: false, n: { en: "Perfume bottles", ta: "வாசனைத் திரவியங்கள்" }, w: { en: "Not an essential.", ta: "அத்தியாவசியம் அல்ல." } },
    { e: "🪑", ok: false, n: { en: "A chair", ta: "நாற்காலி" }, w: { en: "Far too big to carry.", ta: "எடுத்துச் செல்ல மிகப் பெரியது." } },
    { e: "🎉", ok: false, n: { en: "Party decorations", ta: "விழா அலங்காரப் பொருட்கள்" }, w: { en: "Leave them behind.", ta: "விட்டுவிடுங்கள்." } }
  ];
  var gb = { picked: {}, checked: false, order: shuffle(ITEMS.map(function (_, i) { return i; })) };
  function renderGB() {
    var el = document.getElementById("gb-items");
    if (!el) return;
    el.innerHTML = gb.order.map(function (i) {
      var it = ITEMS[i], p = !!gb.picked[i], cls = "";
      if (gb.checked) cls = p ? (it.ok ? " res-good" : " res-bad") : (it.ok ? " res-miss" : "");
      return '<button class="gb-item' + cls + '" type="button" data-gb="' + i + '" aria-pressed="' + p + '"' + (gb.checked ? " disabled" : "") + '><span class="emo" aria-hidden="true">' + it.e + "</span><span>" + J.esc(J.tx(it.n)) + "</span>" +
        (gb.checked && (p || it.ok) ? '<span class="why">' + J.esc(J.tx(it.w)) + "</span>" : "") + "</button>";
    }).join("");
    document.getElementById("gb-count").textContent = Object.keys(gb.picked).filter(function (k) { return gb.picked[k]; }).length;
    var res = document.getElementById("gb-result");
    if (!gb.checked) { res.innerHTML = ""; return; }
    var good = ITEMS.filter(function (it, i) { return it.ok && gb.picked[i]; }).length;
    var bad = ITEMS.filter(function (it, i) { return !it.ok && gb.picked[i]; }).length;
    var need = ITEMS.filter(function (it) { return it.ok; }).length;
    var perfect = good === need && bad === 0;
    res.innerHTML = '<div class="callout ' + (perfect ? "" : "blue") + '">' + J.icon(perfect ? "award" : "info") + "<p><strong>" +
      J.esc(J.t("gb.result", { good: good, need: need, bad: bad })) + "</strong> " + J.esc(perfect ? J.t("gb.perfect") : J.t("gb.tip")) + "</p></div>";
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-gb]");
    if (b && !gb.checked) { var i = b.getAttribute("data-gb"); gb.picked[i] = !gb.picked[i]; renderGB(); }
  });
  var gc = document.getElementById("gb-check");
  if (gc) {
    gc.addEventListener("click", function () { gb.checked = true; renderGB(); document.getElementById("gb-result").scrollIntoView({ behavior: "smooth", block: "nearest" }); });
    document.getElementById("gb-reset").addEventListener("click", function () { gb = { picked: {}, checked: false, order: shuffle(ITEMS.map(function (_, i) { return i; })) }; renderGB(); });
  }

  function renderAll() { renderQuiz(); renderHW(); setHWBtn(); renderBG(); renderGB(); }
  renderAll();
  J.onLang(renderAll);
})();
