/* Important days page: countdown, filters, list, calendar downloads */
(function () {
  "use strict";
  var J = window.JRC, U = window.DAYS_UTIL, DAYS = window.DAYS || [], CAT = window.DAYS_CAT || {};
  var cat = "all", month = "all";

  function renderNext() {
    var card = document.getElementById("next-day");
    if (!card) return;
    var first = U.upcoming(1)[0], d = U.daysUntil(first.date);
    card.innerHTML =
      '<span class="badge">' + J.icon("clock") + J.esc(J.t("days.next")) + "</span>" +
      "<h3>" + J.esc(J.tx(first.day.name)) + "</h3>" +
      '<p class="why">' + J.esc(J.fmtDate(first.date, true)) + "</p>" +
      '<div class="cd-boxes"><div class="cd-box"><b>' + (d === 0 ? "🎉" : d) + "</b><small>" + J.esc(d === 0 ? J.t("cd.today") : d === 1 ? J.t("cd.day") : J.t("cd.days")) + "</small></div></div>" +
      '<div class="btn-row"><a class="btn btn-light btn-sm" href="#' + first.day.id + '">' + J.esc(J.t("cd.ideas")) + J.icon("arrow-down") + "</a></div>";
  }

  function renderChips() {
    var cc = document.getElementById("cat-chips"), mc = document.getElementById("month-chips");
    cc.innerHTML = ['<button class="chip" type="button" data-c="all" aria-pressed="' + (cat === "all") + '">' + J.esc(J.t("common.all")) + "</button>"].concat(
      Object.keys(CAT).map(function (k) { return '<button class="chip" type="button" data-c="' + k + '" aria-pressed="' + (cat === k) + '">' + J.esc(J.tx(CAT[k])) + "</button>"; })).join("");
    mc.innerHTML = ['<button class="chip" type="button" data-m="all" aria-pressed="' + (month === "all") + '">' + J.esc(J.t("common.all")) + "</button>"].concat(
      J.MONTHS_SHORT[J.lang].map(function (m, i) { return '<button class="chip" type="button" data-m="' + (i + 1) + '" aria-pressed="' + (String(month) === String(i + 1)) + '">' + J.esc(m) + "</button>"; })).join("");
  }

  function renderList() {
    var el = document.getElementById("days-list");
    if (!el) return;
    var year = new Date().getFullYear(), nextId = U.upcoming(1)[0].day.id;
    var rows = DAYS.map(function (d) { return { day: d, date: U.dateIn(d, year), next: U.next(d) }; })
      .filter(function (r) { return (cat === "all" || r.day.cat === cat) && (month === "all" || r.date.getMonth() + 1 === +month); })
      .sort(function (a, b) { return a.date - b.date; });
    document.getElementById("days-empty").hidden = rows.length > 0;
    var groups = {};
    rows.forEach(function (r) { (groups[r.date.getMonth()] = groups[r.date.getMonth()] || []).push(r); });
    el.innerHTML = Object.keys(groups).map(function (m) {
      return '<div class="month-group"><h3>' + J.icon("calendar") + J.esc(J.MONTHS[J.lang][m]) + '</h3><div class="day-list">' + groups[m].map(function (r) {
        var d = r.day, c = CAT[d.cat] || {}, n = U.daysUntil(r.next);
        return '<article class="day-item' + (d.id === nextId ? " is-next" : "") + '" id="' + d.id + '">' +
          '<span class="date-badge"><small>' + J.esc(J.MONTHS_SHORT[J.lang][r.date.getMonth()]) + "</small><b>" + r.date.getDate() + "</b></span>" +
          "<div><h4>" + (d.star ? '<span title="Red Cross key day">★</span>' : "") + J.esc(J.tx(d.name)) + ' <span class="badge ' + (c.cls || "") + '">' + J.esc(J.tx(c)) + "</span></h4>" +
          '<p class="why">' + J.esc(J.tx(d.why)) + "</p>" +
          '<ul class="ideas">' + d.ideas.map(function (i) { return "<li>" + J.esc(J.tx(i)) + "</li>"; }).join("") + "</ul>" +
          '<p class="when" style="margin:8px 0 0">' + J.icon("clock") + " " + J.esc(n === 0 ? J.t("cd.today") : J.t("days.nextOn", { date: J.fmtDate(r.next), n: n })) + "</p></div>" +
          '<div class="act"><button class="btn btn-sm" type="button" data-ics="' + d.id + '">' + J.icon("calendar") + "<span>" + J.esc(J.t("cd.add")) + "</span></button></div></article>";
      }).join("") + "</div></div>";
    }).join("");
  }

  document.addEventListener("click", function (e) {
    var c = e.target.closest("#cat-chips [data-c]");
    if (c) { cat = c.getAttribute("data-c"); renderChips(); renderList(); return; }
    var m = e.target.closest("#month-chips [data-m]");
    if (m) { month = m.getAttribute("data-m"); renderChips(); renderList(); return; }
    var i = e.target.closest("[data-ics]");
    if (i) {
      var day = DAYS.filter(function (d) { return d.id === i.getAttribute("data-ics"); })[0];
      U.download("jrc-" + day.id + ".ics", U.icsFile([day]));
      J.toast(J.t("days.saved"), "calendar");
    }
  });
  document.getElementById("ics-all").addEventListener("click", function () { U.download("jrc-salem-important-days.ics", U.icsFile(DAYS)); J.toast(J.t("days.saved"), "calendar"); });
  document.getElementById("print-days").addEventListener("click", function () { cat = "all"; month = "all"; renderChips(); renderList(); setTimeout(function () { window.print(); }, 50); });

  function renderAll() { renderNext(); renderChips(); renderList(); }
  renderAll();
  J.onLang(renderAll);
  if (location.hash) setTimeout(function () { var t = document.querySelector(location.hash); if (t) t.scrollIntoView({ block: "center" }); }, 200);
})();
