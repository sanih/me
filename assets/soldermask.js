/* Design 2 (solder mask). Renders everything from window.SITE (data/site.js). */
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
  function pad2(n) { return n < 10 ? "0" + n : String(n); }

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
    var s = svg("svg", { "class": "board-art", viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "Illustrative board drawing", preserveAspectRatio: "xMidYMid slice" });
    s.appendChild(svg("rect", { "class": "e", x: 10, y: 10, width: W - 20, height: H - 20, rx: 4 }));
    var cx = 200, cy = 150, cw = 88, ch = 68;
    var x0 = cx - cw / 2, y0 = cy - ch / 2;
    var g = svg("g", {});
    function trace(pts) { g.appendChild(svg("polyline", { "class": "t", points: pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") })); }
    function pad(x, y) { g.appendChild(svg("circle", { "class": "p", cx: x.toFixed(1), cy: y.toFixed(1), r: 4 })); }
    var n, i;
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
    var t1 = svg("text", { x: cx, y: cy + 4, "text-anchor": "middle", "font-size": 12, "font-weight": 600 });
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
  function icon(dir) {
    var s = svg("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2.5, "stroke-linecap": "square", "aria-hidden": "true" });
    s.appendChild(svg("path", { d: dir < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7" }));
    return s;
  }
  function listOf(items) { return items.map(function (t) { return h("li", {}, t); }); }
  function tagList(items) { return h("div", { "class": "tags" }, items.map(function (t) { return h("span", { "class": "tag" }, t); })); }

  /* One gallery used by the hero and by every project board.
     items: [{src, caption}]; with no items, draws the generated board. */
  function gallery(items, artId, artLabel, startAt, altBase) {
    var gi = startAt || 0;
    var stage = h("div", { "class": "stage" });
    var caption = h("p", { "class": "caption" });
    var thumbs = h("div", { "class": "thumbs" });
    function show(i) {
      gi = (i + items.length) % items.length;
      stage.querySelectorAll("img").forEach(function (n) { n.remove(); });
      stage.prepend(h("img", { src: items[gi].src, alt: items[gi].caption || altBase || "", loading: "lazy", decoding: "async" }));
      caption.textContent = items[gi].caption || "";
      Array.prototype.forEach.call(thumbs.children, function (b, k) { b.setAttribute("aria-current", String(k === gi)); });
    }
    if (items.length) {
      if (items.length > 1) {
        stage.append(
          h("button", { "class": "arrow prev", type: "button", "aria-label": "Previous photo", onclick: function () { show(gi - 1); } }, icon(-1)),
          h("button", { "class": "arrow next", type: "button", "aria-label": "Next photo", onclick: function () { show(gi + 1); } }, icon(1)));
        items.forEach(function (im, k) {
          thumbs.appendChild(h("button", { type: "button", "aria-label": "Photo " + (k + 1), onclick: function () { show(k); } },
            h("img", { src: im.src, alt: "", loading: "lazy", decoding: "async" })));
        });
      }
    } else {
      stage.appendChild(boardArt(artId, artLabel));
      caption.textContent = "Illustrative drawing, not the actual board.";
    }
    var wrap = h("div", { "class": "gallery" }, h("div", { "class": "frame" }, stage), caption, items.length > 1 ? thumbs : null);
    if (items.length) { show(gi); }
    return wrap;
  }

  /* ---------- hero ---------- */
  var hero = $("#hero-gallery");
  if (hero && S.hero && S.hero.length) {
    var heroItems = S.hero.map(function (f) { return { src: f.src, caption: f.caption + " · " + f.part }; });
    var start = 0;
    S.hero.forEach(function (f, i) { if (f.src.indexOf("smartdoor") > -1) { start = i; } });
    var g = gallery(heroItems, "hero", "U1", start, "Board");
    hero.appendChild(g.querySelector(".frame").firstChild);
    hero.append(g.querySelector(".caption"));
    var th = g.querySelector(".thumbs");
    if (th) { hero.append(th); }
  }
  var rev = $("#rev");
  if (rev) { rev.textContent = S.updated; }

  /* ---------- projects ---------- */
  var catLabel = {};
  (S.categories || []).forEach(function (c) { catLabel[c.id] = c.label; });
  var current = "all";
  var total = S.projects.length;
  var count = $("#project-count");
  if (count) { count.textContent = total + " projects"; }
  var bom = $("#bom"), panels = $("#panels"), filters = $("#filters");

  function status(p) { return h("span", { "class": "status", "data-state": p.state }, h("i", {}), p.status); }

  function renderBom(list) {
    bom.textContent = "";
    bom.appendChild(h("div", { "class": "bom-row bom-head" },
      h("span", {}, "Item"), h("span", {}, "Project"), h("span", { "class": "c-org" }, "Company"), h("span", { "class": "c-status" }, "Status"), h("span", { "class": "c-scope" }, "Scope")));
    list.forEach(function (p) {
      var idx = S.projects.indexOf(p) + 1;
      bom.appendChild(h("a", { "class": "bom-row", href: "#" + p.id },
        h("span", { "class": "n" }, pad2(idx)),
        h("span", { "class": "t" }, h("i", { "class": "c-" + p.category }), p.title),
        h("span", { "class": "c c-org" }, p.org || "Client project"),
        h("span", { "class": "c c-status" }, status(p)),
        h("span", { "class": "c c-scope" }, p.scope.join(" · "))));
    });
  }

  function panel(p) {
    var idx = S.projects.indexOf(p);
    var imgs = (p.images || []).map(function (im) { return { src: im.src, caption: im.caption }; });
    var startAt = 0;
    if (p.cover) { imgs.forEach(function (im, i) { if (im.src === p.cover) { startAt = i; } }); }
    var body = h("div", { "class": "panel-body" },
      h("div", { "class": "org label" },
        p.org ? h("span", {}, p.org) : null,
        h("span", {}, p.scope.join(" · ")),
        p.badge ? h("span", { "class": "gold" }, p.badge) : null),
      h("h3", {}, p.title),
      h("p", {}, p.description),
      h("ul", { "class": "hl" }, listOf(p.highlights)),
      h("dl", { "class": "specs" }, p.specs.map(function (kv) { return [h("dt", {}, kv[0]), h("dd", {}, kv[1])]; })),
      tagList(p.tags));
    return h("article", { "class": "panel cat-" + p.category + (idx % 2 ? " flip" : ""), id: p.id, "aria-label": p.title },
      h("div", { "class": "panel-head" },
        h("span", { "class": "label" }, "Item " + pad2(idx + 1) + " / " + pad2(total)),
        h("span", { "class": "label" }, status(p))),
      h("div", { "class": "panel-grid" }, gallery(imgs, p.id, p.art, startAt, p.title), body));
  }

  function render() {
    var list = S.projects.filter(function (p) { return current === "all" || p.category === current; });
    renderBom(list);
    panels.textContent = "";
    list.forEach(function (p) { panels.appendChild(panel(p)); });
    if (!list.length) { panels.appendChild(h("p", { "class": "empty" }, "No projects in this group yet.")); }
  }
  function renderFilters() {
    filters.textContent = "";
    [{ id: "all", label: "All" }].concat(S.categories || []).forEach(function (c) {
      var n = c.id === "all" ? total : S.projects.filter(function (p) { return p.category === c.id; }).length;
      if (!n) { return; }
      var b = h("button", { "class": "chip", type: "button", "aria-pressed": String(current === c.id) },
        h("i", { "class": "c-" + c.id }), c.label, h("span", { "class": "n" }, String(n)));
      b.addEventListener("click", function () { current = c.id; renderFilters(); render(); });
      filters.appendChild(b);
    });
  }
  renderFilters();
  render();
  if (location.hash.length > 1) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) { setTimeout(function () { target.scrollIntoView(); }, 50); }
  }

  /* ---------- services and skills ---------- */
  var caps = $("#caps");
  if (caps) { S.capabilities.forEach(function (c) { caps.appendChild(h("div", { "class": "svc" }, h("h3", {}, c.title), h("p", {}, c.text))); }); }
  var skills = $("#skills");
  if (skills) {
    S.skills.forEach(function (gr) { skills.appendChild(h("div", { "class": "skill-group" }, h("span", { "class": "label" }, gr.group), tagList(gr.items))); });
  }

  /* ---------- experience ---------- */
  function job(j) {
    return h("div", { "class": "job" },
      h("div", { "class": "when" }, fmt(j.start) + " – " + fmt(j.end)),
      h("h3", {}, j.title),
      h("p", { "class": "org" }, j.company + (j.location ? " · " + j.location : "")),
      h("ul", {}, listOf(j.highlights)));
  }
  var tl = $("#timeline");
  if (tl) {
    S.experience.filter(function (j) { return j.primary; }).forEach(function (j) { tl.appendChild(job(j)); });
    var earlier = S.experience.filter(function (j) { return !j.primary; });
    if (earlier.length) {
      var inner = h("div", { "class": "tl" });
      earlier.forEach(function (j) { inner.appendChild(job(j)); });
      tl.parentNode.appendChild(h("details", { "class": "earlier" }, h("summary", {}, "Earlier roles and research (" + earlier.length + ")"), inner));
    }
  }

  /* ---------- recognition ---------- */
  var honors = $("#honors");
  if (honors) {
    S.honors.forEach(function (x) { honors.appendChild(h("li", {}, h("span", { "class": "rank" }, x.rank), h("span", {}, x.title), h("span", { "class": "yr" }, x.year))); });
  }
  var edu = $("#edu");
  if (edu) { S.education.forEach(function (e) { edu.appendChild(h("div", {}, h("b", {}, e.school), h("span", {}, e.degree), h("span", { "class": "label" }, e.years))); }); }
  var pub = $("#pub");
  if (pub && S.publication) { pub.append(h("span", { "class": "label gold" }, "Publication"), h("p", {}, S.publication.title + ". " + S.publication.venue + ".")); }
  var quotes = $("#quotes");
  if (quotes) {
    S.quotes.forEach(function (q) {
      quotes.appendChild(h("figure", { "class": "quote" }, h("blockquote", {}, q.text),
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
