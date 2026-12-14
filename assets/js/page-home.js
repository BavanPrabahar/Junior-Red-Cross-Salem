/* Home page: moments carousel, gallery, next important day */
(function () {
  "use strict";
  var J = window.JRC, SITE = window.SITE || {}, U = window.DAYS_UTIL;

  function renderMoments() {
    var list = document.getElementById("moments-list");
    if (!list) return;
    list.innerHTML = (SITE.moments || []).map(function (m) {
      var tag = m.tag === "salem" ? '<span class="badge badge-red">' + J.esc(J.t("tag.salem")) + "</span>" : '<span class="badge badge-friend">' + J.esc(J.t("tag.tn")) + "</span>";
      return '<article class="card moment">' +
        '<div class="moment-top"><span class="moment-when">' + J.icon(m.icon || "calendar") + J.esc(J.tx(m.when)) + "</span>" + tag + "</div>" +
        "<h3>" + J.esc(J.tx(m.title)) + "</h3><p>" + J.esc(J.tx(m.text)) + "</p>" +
        (m.source ? '<a class="source-link" href="' + J.esc(m.source.url) + '" target="_blank" rel="noopener">' + J.icon("external") + J.esc(J.t("common.source")) + ": " + J.esc(m.source.label) + "</a>" : "") +
        "</article>";
    }).join("");
  }

  function setupCarousel() {
    var list = document.getElementById("moments-list");
    var prev = document.getElementById("mom-prev"), next = document.getElementById("mom-next");
    if (!list || !prev || !next) return;
    function step() { var c = list.firstElementChild; return c ? c.getBoundingClientRect().width + 18 : 300; }
    prev.addEventListener("click", function () { list.scrollBy({ left: -step(), behavior: "smooth" }); });
    next.addEventListener("click", function () { list.scrollBy({ left: step(), behavior: "smooth" }); });
  }

  function renderGallery() {
    var items = SITE.gallery || [];
    var sec = document.getElementById("gallery"), grid = document.getElementById("gallery-grid");
    if (!sec || !grid || !items.length) return;
    sec.hidden = false;
    grid.innerHTML = items.map(function (g, i) {
      return '<button type="button" data-i="' + i + '"><img src="' + J.esc(g.src) + '" alt="' + J.esc(J.tx(g.caption)) + '" loading="lazy"><figcaption>' + J.esc(J.tx(g.caption)) + "</figcaption></button>";
    }).join("");
    var box = document.getElementById("lightbox");
    grid.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-i]");
      if (!b || !box) return;
      var g = items[+b.getAttribute("data-i")];
      document.getElementById("lightbox-img").src = g.src;
      document.getElementById("lightbox-img").alt = J.tx(g.caption);
      document.getElementById("lightbox-cap").textContent = J.tx(g.caption);
      box.showModal();
    });
  }

  function renderNextDay() {
    var card = document.getElementById("next-day"), list = document.getElementById("up-list");
    if (!card || !U) return;
    var up = U.upcoming(4);
    var first = up[0], d = U.daysUntil(first.date);
    var cat = window.DAYS_CAT[first.day.cat];
    card.innerHTML =
      '<span class="badge">' + J.icon(first.day.icon) + J.esc(J.tx(cat)) + "</span>" +
      "<h3>" + J.esc(J.tx(first.day.name)) + "</h3>" +
      '<p class="why">' + J.esc(J.tx(first.day.why)) + "</p>" +
      '<div class="cd-boxes">' +
      '<div class="cd-box"><b>' + (d === 0 ? "🎉" : d) + "</b><small>" + J.esc(d === 0 ? J.t("cd.today") : (d === 1 ? J.t("cd.day") : J.t("cd.days"))) + "</small></div>" +
      '<div class="cd-box"><b>' + first.date.getDate() + "</b><small>" + J.esc(J.MONTHS[J.lang][first.date.getMonth()]) + "</small></div>" +
      "</div>" +
      '<div class="btn-row"><button class="btn btn-light btn-sm" type="button" id="ics-next">' + J.icon("calendar") + "<span>" + J.esc(J.t("cd.add")) + "</span></button>" +
      '<a class="btn btn-outline-light btn-sm" href="calendar.html#' + first.day.id + '">' + J.esc(J.t("cd.ideas")) + J.icon("arrow-right") + "</a></div>";
    document.getElementById("ics-next").addEventListener("click", function () {
      U.download("jrc-" + first.day.id + ".ics", U.icsFile([first.day]));
    });
    list.innerHTML = up.slice(1).map(function (u) {
      var n = U.daysUntil(u.date);
      return '<a class="up-item" href="calendar.html#' + u.day.id + '" style="text-decoration:none;color:inherit">' +
        '<span class="date-badge"><small>' + J.esc(J.MONTHS_SHORT[J.lang][u.date.getMonth()]) + "</small><b>" + u.date.getDate() + "</b></span>" +
        "<span><h4>" + J.esc(J.tx(u.day.name)) + "</h4><p>" + J.esc(J.t("cd.inDays", { n: n })) + "</p></span></a>";
    }).join("");
  }

  function renderAll() { renderMoments(); renderNextDay(); }
  renderAll();
  setupCarousel();
  renderGallery();
  J.onLang(function () { renderAll(); renderGallery(); });
})();
