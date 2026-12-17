/* Renders everything from window.SITE (data/site.js). No build step, no dependencies. */
(function () {
  "use strict";
  var S = window.SITE;
  if (!S) { return; }

  var NS = "http://www.w3.org/2000/svg";
  function $(sel, root) { return (root || document).querySelector(sel); }
  function h(tag, attrs) {
    var el = document.createElement(tag);
    var a = attrs || {};
    Object.keys(a).forEach(function (k) {
      var v = a[k];
      if (v === null || v === undefined || v === false) { return; }
      if (k === "class") { el.className = v; }
      else if (k.indexOf("on") === 0) { el.addEventListener(k.slice(2), v); }
      else { el.setAttribute(k, v === true ? "" : v); }
    });
    for (var i = 2; i < arguments.length; i++) { append(el, arguments[i]); }
    return el;
  }
  function append(el, kid) {
    if (kid === null || kid === undefined || kid === false) { return; }
    if (Array.isArray(kid)) { kid.forEach(function (k) { append(el, k); }); return; }
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  function svg(tag, attrs) {
    var el = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    return el;
  }

  /* ---------- theme ---------- */
  var root = document.documentElement;
  try { var saved = localStorage.getItem("na-theme"); if (saved) { root.setAttribute("data-theme", saved); } } catch (e) {}
  var toggle = $("#theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var cur = root.getAttribute("data-theme") ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      var next = cur === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("na-theme", next); } catch (e) {}
    });
  }

  /* ---------- generated board drawing for projects without photos ---------- */
  function hashStr(s) {
    var x = 1779033703 ^ s.length;
    for (var i = 0; i < s.length; i++) { x = Math.imul(x ^ s.charCodeAt(i), 3432918353); x = (x << 13) | (x >>> 19); }
    return x >>> 0;
  }
  function rng(seed) {
    var a = seed;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function boardArt(id, label) {
    var r = rng(hashStr(id));
    var W = 400, H = 300;
    var s = svg("svg", { "class": "board-art", viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "Generated board drawing", preserveAspectRatio: "xMidYMid slice" });
    s.appendChild(svg("rect", { "class": "e", x: 10, y: 10, width: W - 20, height: H - 20, rx: 4 }));
    var cx = 200, cy = 150, cw = 88, ch = 68;
    var x0 = cx - cw / 2, y0 = cy - ch / 2;
    var g = svg("g", {});
    function trace(pts) { g.appendChild(svg("polyline", { "class": "t", points: pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") })); }
    function pad(x, y) { g.appendChild(svg("circle", { "class": "p", cx: x.toFixed(1), cy: y.toFixed(1), r: 4 })); }
    var n, i;
    // left and right pins fan out with a 45 degree bend, order preserved so traces never cross
    [-1, 1].forEach(function (side) {
      n = 5;
      for (i = 0; i < n; i++) {
        var py = y0 + (i + 0.5) * (ch / n);
        var ty = 70 + (i + 0.5) * ((H - 140) / n) + (r() - 0.5) * 4;
        var sx = cx + side * (cw / 2);
        var ex = sx + side * 9;
        var x1 = ex + side * (10 + r() * 16);
        var x2 = x1 + side * Math.abs(ty - py);
        var edge = side < 0 ? 26 : W - 26;
        if ((side < 0 && x2 < edge + 8) || (side > 0 && x2 > edge - 8)) { x2 = edge + side * -8; }
        trace([[sx, py], [ex, py], [x1, py], [x2, ty], [edge, ty]]);
        pad(edge, ty);
      }
    });
    // top and bottom pins
    [-1, 1].forEach(function (side) {
      n = 4;
      for (i = 0; i < n; i++) {
        var px = x0 + (i + 0.5) * (cw / n);
        var tx = 130 + (i + 0.5) * (140 / n) + (r() - 0.5) * 6;
        var sy = cy + side * (ch / 2);
        var ey = sy + side * 9;
        var y1 = ey + side * (8 + r() * 8);
        var y2 = y1 + side * Math.abs(tx - px);
        var edgeY = side < 0 ? 24 : H - 24;
        if ((side < 0 && y2 < edgeY + 6) || (side > 0 && y2 > edgeY - 6)) { y2 = edgeY - side * 6; }
        trace([[px, sy], [px, ey], [px, y1], [tx, y2], [tx, edgeY]]);
        pad(tx, edgeY);
      }
    });
    s.appendChild(g);
    s.appendChild(svg("rect", { "class": "c", x: x0, y: y0, width: cw, height: ch, rx: 3 }));
    s.appendChild(svg("circle", { "class": "p", cx: x0 + 9, cy: y0 + 9, r: 2.5 }));
    var t1 = svg("text", { x: cx, y: cy + 4, "text-anchor": "middle", "font-size": 12, "font-weight": 500 });
    t1.textContent = label || "U1";
    s.appendChild(t1);
    return s;
  }

  /* ---------- helpers ---------- */
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmt(d) {
    if (!d) { return ""; }
    if (d === "present") { return "Present"; }
    var p = String(d).split("-");
    return p.length === 2 ? MONTHS[+p[1] - 1] + " " + p[0] : p[0];
  }
  function cover(p) { return p.cover || (p.images && p.images[0] && p.images[0].src) || null; }
  function img(src, alt, extra) {
    return h("img", Object.assign({ src: src, alt: alt || "", loading: "lazy", decoding: "async" }, extra || {}));
  }

  /* ---------- hero mosaic ---------- */
  var mosaic = $("#mosaic");
  if (mosaic && S.hero) {
    S.hero.forEach(function (f) {
      var shot = h("div", { "class": "shot" }, img(f.src, f.caption, f.pos ? { style: "object-position:" + f.pos } : {}));
      mosaic.appendChild(h("figure", {}, shot,
        h("figcaption", {}, h("b", {}, f.caption), h("span", { "class": "label" }, f.part))));
    });
  }

  /* ---------- projects ---------- */
  var catLabel = {};
  (S.categories || []).forEach(function (c) { catLabel[c.id] = c.label; });
  var current = "all";
  var grid = $("#project-grid");
  var filters = $("#filters");
  var count = $("#project-count");
  if (count) { count.textContent = S.projects.length + " projects"; }

  function card(p) {
    var src = cover(p);
    var media = h("div", { "class": "media" },
      src ? img(src, p.title, p.pos ? { style: "object-position:" + p.pos } : {}) : boardArt(p.id, p.art),
      p.badge ? h("span", { "class": "badge" }, p.badge) : null);
    var a = h("a", { "class": "card", href: "#" + p.id, "data-id": p.id, "data-cat": p.category },
      media,
      h("div", { "class": "body" },
        h("div", { "class": "meta label" },
          h("span", { "class": "status", "data-state": p.state }, h("i", {}), p.status),
          p.org ? h("span", {}, p.org) : null),
        h("h3", {}, p.title),
        h("p", {}, p.summary),
        h("div", { "class": "foot" },
          h("div", { "class": "tags" }, p.tags.slice(0, 4).map(function (t) { return h("span", { "class": "tag" }, t); })),
          h("span", { "class": "label scope" }, p.scope.join(" · ")))));
    a.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) { return; }
      e.preventDefault();
      openProject(p.id, true);
    });
    return a;
  }
  function renderGrid() {
    grid.textContent = "";
    var list = S.projects.filter(function (p) { return current === "all" || p.category === current; });
    list.forEach(function (p) { grid.appendChild(card(p)); });
    if (!list.length) { grid.appendChild(h("p", { "class": "empty" }, "No projects in this group yet.")); }
  }
  function renderFilters() {
    filters.textContent = "";
    var items = [{ id: "all", label: "All" }].concat(S.categories || []);
    items.forEach(function (c) {
      var n = c.id === "all" ? S.projects.length : S.projects.filter(function (p) { return p.category === c.id; }).length;
      if (!n) { return; }
      var b = h("button", { "class": "chip-btn", type: "button", "aria-pressed": String(current === c.id) },
        c.label, h("span", { "class": "n" }, String(n)));
      b.addEventListener("click", function () { current = c.id; renderFilters(); renderGrid(); });
      filters.appendChild(b);
    });
  }
  renderFilters();
  renderGrid();

  /* ---------- project dialog ---------- */
  var dlg = $("#project-dialog");
  var gi = 0, gp = null, lastFocus = null;

  function buildDialog(p) {
    var imgs = p.images || [];
    gi = 0; gp = p;
    var stage = h("div", { "class": "stage" });
    var caption = h("p", { "class": "caption" });
    var thumbs = h("div", { "class": "thumbs" });
    function show(i) {
      gi = (i + imgs.length) % imgs.length;
      stage.querySelectorAll("img").forEach(function (n) { n.remove(); });
      stage.prepend(h("img", { src: imgs[gi].src, alt: imgs[gi].caption || p.title }));
      caption.textContent = imgs[gi].caption || "";
      Array.prototype.forEach.call(thumbs.children, function (b, k) { b.setAttribute("aria-current", String(k === gi)); });
    }
    if (imgs.length) {
      if (imgs.length > 1) {
        stage.append(
          h("button", { "class": "icon-btn nav-btn prev", type: "button", "aria-label": "Previous photo", onclick: function () { show(gi - 1); } }, chevron(-1)),
          h("button", { "class": "icon-btn nav-btn next", type: "button", "aria-label": "Next photo", onclick: function () { show(gi + 1); } }, chevron(1)));
        imgs.forEach(function (im, k) {
          thumbs.appendChild(h("button", { type: "button", "aria-label": "Photo " + (k + 1), onclick: function () { show(k); } }, img(im.src, "")));
        });
      }
    } else {
      stage.appendChild(boardArt(p.id, p.art));
      caption.textContent = "Illustrative drawing, not the actual board.";
    }
    var gallery = h("div", { "class": "gallery" }, stage, caption, imgs.length > 1 ? thumbs : null);
    var body = h("div", { "class": "dlg-body" },
      h("div", { "class": "meta label" },
        h("span", { "class": "status", "data-state": p.state }, h("i", {}), p.status),
        p.org ? h("span", {}, p.org) : null,
        p.badge ? h("span", { style: "color:var(--amber)" }, p.badge) : null),
      h("h3", { id: "dlg-title" }, p.title),
      h("p", {}, p.description),
      h("h4", { "class": "label" }, "What I did"),
      h("ul", {}, p.highlights.map(function (t) { return h("li", {}, t); })),
      h("h4", { "class": "label" }, "At a glance"),
      h("dl", { "class": "specs" }, p.specs.map(function (kv) { return [h("dt", {}, kv[0]), h("dd", {}, kv[1])]; })),
      h("div", { "class": "tags" }, p.tags.map(function (t) { return h("span", { "class": "tag" }, t); })),
      h("span", { "class": "label scope" }, p.scope.join(" · ")));
    dlg.textContent = "";
    dlg.setAttribute("aria-labelledby", "dlg-title");
    dlg.append(
      h("div", { "class": "dlg-top" }, h("button", { "class": "icon-btn dlg-close", type: "button", "aria-label": "Close", onclick: function () { dlg.close(); } }, xIcon())),
      h("div", { "class": "dlg" }, gallery, body));
    if (imgs.length) { show(0); }
  }
  function chevron(dir) {
    var s = svg("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" });
    s.appendChild(svg("path", { d: dir < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7" }));
    return s;
  }
  function xIcon() {
    var s = svg("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "aria-hidden": "true" });
    s.appendChild(svg("path", { d: "M6 6l12 12M18 6L6 18" }));
    return s;
  }
  function findProject(id) { return S.projects.filter(function (p) { return p.id === id; })[0]; }
  function openProject(id, setHash) {
    var p = findProject(id);
    if (!p || !dlg || typeof dlg.showModal !== "function") { return; }
    lastFocus = document.activeElement;
    buildDialog(p);
    if (!dlg.open) { dlg.showModal(); }
    dlg.scrollTop = 0;
    document.body.classList.add("modal-open");
    if (setHash && location.hash !== "#" + id) { try { location.hash = id; } catch (e) {} }
  }
  if (dlg) {
    dlg.addEventListener("close", function () {
      document.body.classList.remove("modal-open");
      if (findProject(location.hash.slice(1))) {
        try { history.replaceState(null, "", location.pathname + location.search + "#projects"); } catch (e) { location.hash = "projects"; }
      }
      if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
    });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) { dlg.close(); } });
    dlg.addEventListener("keydown", function (e) {
      if (!gp || !gp.images || gp.images.length < 2) { return; }
      var nav = dlg.querySelectorAll(".nav-btn");
      if (e.key === "ArrowLeft" && nav[0]) { nav[0].click(); }
      if (e.key === "ArrowRight" && nav[1]) { nav[1].click(); }
    });
  }
  window.addEventListener("hashchange", function () {
    var id = location.hash.slice(1);
    if (findProject(id)) { openProject(id, false); }
    else if (dlg && dlg.open) { dlg.close(); }
  });
  if (findProject(location.hash.slice(1))) { openProject(location.hash.slice(1), false); }

  /* ---------- capabilities and skills ---------- */
  var caps = $("#caps");
  if (caps) { S.capabilities.forEach(function (c) { caps.appendChild(h("div", { "class": "cap" }, h("h3", {}, c.title), h("p", {}, c.text))); }); }
  var skills = $("#skills");
  if (skills) {
    S.skills.forEach(function (g) {
      skills.appendChild(h("div", { "class": "skill-group" }, h("span", { "class": "label" }, g.group),
        h("div", { "class": "tags" }, g.items.map(function (t) { return h("span", { "class": "tag" }, t); }))));
    });
  }

  /* ---------- experience ---------- */
  function job(j) {
    return h("div", { "class": "job" },
      h("div", { "class": "when" }, fmt(j.start) + " – " + fmt(j.end)),
      h("div", {}, h("h3", {}, j.title), h("p", { "class": "org" }, j.company + (j.location ? " · " + j.location : "")),
        h("ul", {}, j.highlights.map(function (t) { return h("li", {}, t); }))));
  }
  var tl = $("#timeline");
  if (tl) {
    S.experience.filter(function (j) { return j.primary; }).forEach(function (j) { tl.appendChild(job(j)); });
    var earlier = S.experience.filter(function (j) { return !j.primary; });
    if (earlier.length) {
      var d = h("details", { "class": "earlier" }, h("summary", {}, "Earlier roles and research (" + earlier.length + ")"));
      earlier.forEach(function (j) { d.appendChild(job(j)); });
      tl.appendChild(d);
    }
  }

  /* ---------- recognition ---------- */
  var honors = $("#honors");
  if (honors) {
    S.honors.forEach(function (x) {
      honors.appendChild(h("li", {}, h("span", { "class": "rank" }, x.rank), h("span", {}, x.title), h("span", { "class": "yr" }, x.year)));
    });
  }
  var edu = $("#edu");
  if (edu) {
    S.education.forEach(function (e) { edu.appendChild(h("div", {}, h("b", {}, e.school), h("span", {}, e.degree), h("span", { "class": "label" }, e.years))); });
  }
  var pub = $("#pub");
  if (pub && S.publication) {
    pub.append(h("span", { "class": "label" }, "Publication"), h("p", {}, S.publication.title + ". " + S.publication.venue + "."));
  }
  var quotes = $("#quotes");
  if (quotes) {
    S.quotes.forEach(function (q) {
      quotes.appendChild(h("figure", { "class": "quote" },
        h("blockquote", {}, q.text),
        h("figcaption", {}, h("a", { href: q.url, target: "_blank", rel: "noopener" }, q.name), h("span", { "class": "label" }, q.context))));
    });
  }

  /* ---------- copy email ---------- */
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var text = b.getAttribute("data-copy");
      var orig = b.textContent;
      function done() { b.textContent = "Copied"; setTimeout(function () { b.textContent = orig; }, 1600); }
      function fallback() {
        var el = document.getElementById("email-text");
        if (el && window.getSelection) { var r = document.createRange(); r.selectNodeContents(el); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); }
      }
      try { navigator.clipboard.writeText(text).then(done, fallback); } catch (e) { fallback(); }
    });
  });
  var upd = $("#updated");
  if (upd) { upd.textContent = "Updated " + S.updated; }
})();
