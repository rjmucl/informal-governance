/* Page 05 Figure 1: Budapest's three exchanges on a map, with a zoom to each country the page names.
   Country outlines: Natural Earth 1:50m via world-atlas, projected in advance (f5-map.js). */
(function () {
  "use strict";
  var M = window.F5MAP, fig = document.getElementById("figure-1");
  if (!M || !fig) return;
  var NS = "http://www.w3.org/2000/svg";
  var svg = fig.querySelector(".f5-svg"), panel = fig.querySelector(".f5-panel"), tabs = fig.querySelector(".pg-tabs");
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FULL = [0, 0, M.w, M.h];

  // what the page says about each place (Eva's text, Page 05)
  var INFO = {
    all: null,
    hu: { kick: "Hungary", sub: "Budapest", ttl: "The trader at the centre", tag: "Co-optation · camouflage · control",
      body: "The Orbán government sits at the centre of all three exchanges. More than $7 million of the Laundromat payments reached accounts in Budapest. Paks, where Rosatom is to build two reactors, lies to the south of the capital." },
    be: { kick: "Belgium", sub: "Brussels · EU", ttl: "Funds for a lifted veto", tag: "Co-optation · control",
      body: "In December 2022 the EU froze billions of euros, including €6.3 billion under the rule-of-law conditionality mechanism. On 13 December 2023 the Commission released €10.2 billion. The next day Orbán left the room and Ukraine’s accession talks opened." },
    ru: { kick: "Russia", sub: "Moscow", ttl: "Sealed for 30 years", tag: "Camouflage",
      body: "In 2014 Rosatom got the Paks II contract without a tender, on a Russian state loan of up to €10 billion covering 80% of the cost. In 2015 the Hungarian parliament classified the deal’s key details for 30 years." },
    az: { kick: "Azerbaijan", sub: "Baku", ttl: "A favour, money offshore", tag: "Co-optation",
      body: "On 31 August 2012 Hungary transferred Ramil Safarov to Azerbaijan, where he was pardoned on arrival. From 19 July, six weeks before, 27 Laundromat payments worth over $9 million went to Velasco International, which OCCRP linked to the son of deputy prime minister Yaqub Eyyubov." },
    am: { kick: "Armenia", sub: "Yerevan", ttl: "The price of the favour", tag: "Baku exchange",
      body: "In 2004 Safarov killed Gurgen Margaryan, an Armenian officer on the same NATO course in Budapest. Armenia suspended diplomatic relations with Hungary on the day of the transfer. They were not restored until 2022." },
    cy: { kick: "Cyprus", sub: "Nicosia", ttl: "The second account", tag: "Baku exchange",
      body: "Velasco International, the offshore firm that received the Laundromat payments, held accounts in Budapest and Cyprus. It was dissolved in 2015, and where the money went is unknown." },
    ua: { kick: "Ukraine", sub: "Kyiv", ttl: "What the veto was over", tag: "Brussels exchange",
      body: "Orbán was threatening to block Ukraine’s EU accession talks. They opened on 14 December 2023, the day after €10.2 billion was released to Hungary." }
  };
  var CARDS = [
    ["Brussels", "EU", "Funds for a lifted veto", "€10.2bn released 13 Dec 2023; Ukraine’s accession talks opened the next day", "Co-optation · control", "be"],
    ["Moscow", "Russia", "Sealed for 30 years", "Paks II went to Rosatom without a tender, on a Russian state loan of up to €10bn", "Camouflage", "ru"],
    ["Baku", "Azerbaijan", "A favour, money offshore", "Safarov transferred Aug 2012; $9m+ to an offshore firm, starting six weeks before", "Co-optation", "az"]
  ];
  // places: [key, label, country, major]
  var PLACES = [["budapest", "Budapest", "hu", 2], ["brussels", "Brussels", "be", 1], ["moscow", "Moscow", "ru", 1], ["baku", "Baku", "az", 1],
    ["yerevan", "Yerevan", "am", 0], ["nicosia", "Nicosia", "cy", 0], ["kyiv", "Kyiv", "ua", 0], ["paks", "Paks II", "hu", -1]];
  var FLOWS = { brussels: "funds ⇄ veto", moscow: "contract + loan", baku: "favour ⇄ $9m+" };
  // zoom frames: the country's own bounds, Russia cut to its European part
  var BOX = {};
  M.c.forEach(function (c) {
    if (!c.k) return;
    var b = BOX[c.k];
    BOX[c.k] = b ? [[Math.min(b[0][0], c.b[0][0]), Math.min(b[0][1], c.b[0][1])], [Math.max(b[1][0], c.b[1][0]), Math.max(b[1][1], c.b[1][1])]] : c.b;
  });
  BOX.ru = [[440, 20], [960, 380]];

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var gLand = el("g", { class: "land" }, svg), gArcs = el("g", { class: "arcs" }, svg), gMarks = el("g", { class: "marks" }, svg);
  var shapes = {};
  M.c.forEach(function (c) {
    var p = el("path", { d: c.d, class: c.k ? "ctry key" : "ctry" }, gLand);
    if (c.k) {
      (shapes[c.k] = shapes[c.k] || []).push(p);
      p.setAttribute("data-k", c.k);
      p.addEventListener("click", function () { go(cur === c.k ? "all" : c.k); });
    }
  });
  var flows = {};
  Object.keys(M.a).forEach(function (k) {
    el("path", { d: M.a[k], class: "strand" }, gArcs);
    var a = M.p.budapest, b = M.p[k];
    flows[k] = el("text", { class: "flow", "text-anchor": "middle", "data-x": (a[0] + b[0]) / 2, "data-y": (a[1] + b[1]) / 2 }, gMarks);
    flows[k].textContent = FLOWS[k];
  });
  var marks = PLACES.map(function (pl) {
    var p = M.p[pl[0]], g = el("g", { class: "pl pl-" + pl[3] }, gMarks);
    var ring = pl[3] === 2 ? el("circle", { class: "ring", cx: p[0], cy: p[1] }, g) : null;
    var dot = el("circle", { class: pl[3] === 2 ? "hub" : "dot", cx: p[0], cy: p[1] }, g);
    var t = el("text", { class: "plabel", x: p[0], y: p[1] }, g);
    t.textContent = pl[1];
    return { pl: pl, p: p, g: g, ring: ring, dot: dot, t: t };
  });

  // keep dots, labels and strands the same size on screen whatever the zoom
  var vb = FULL.slice(), cur = "all", anim = 0;
  function px() { var w = svg.getBoundingClientRect().width || M.w; return vb[2] / w; }
  function layout() {
    svg.setAttribute("viewBox", vb.join(" "));
    var u = px();
    svg.style.setProperty("--u", u);
    marks.forEach(function (m) {
      var major = m.pl[3], show = cur === "all" ? major >= 0 : (m.pl[2] === cur || major >= 1);
      if (cur === "hu" && m.pl[0] === "paks") show = true;
      m.g.style.display = show ? "" : "none";
      var r = major === 2 ? 5 : major === 1 ? 3.6 : 2.8;
      m.dot.setAttribute("r", r * u);
      if (m.ring) { m.ring.setAttribute("r", 13 * u); m.ring.setAttribute("stroke-width", 7 * u); }
      var fs = (major >= 1 ? 12 : 11) * u;
      m.t.setAttribute("font-size", fs);
      var left = m.pl[0] === "brussels" || m.pl[0] === "yerevan";
      m.t.setAttribute("text-anchor", m.pl[0] === "budapest" ? "middle" : left ? "end" : "start");
      m.t.setAttribute("x", m.p[0] + (m.pl[0] === "budapest" ? 0 : (left ? -9 : 9) * u));
      m.t.setAttribute("y", m.p[1] + (m.pl[0] === "budapest" ? 26 * u : 4 * u));
      if (show && m.pl[0] !== "budapest") {
        var tw = m.t.getComputedTextLength ? m.t.getComputedTextLength() : 0;
        if (left ? m.p[0] - 9 * u - tw < vb[0] + 4 * u : m.p[0] + 9 * u + tw > vb[0] + vb[2] - 4 * u) { m.t.setAttribute("text-anchor", "middle"); m.t.setAttribute("x", m.p[0]); m.t.setAttribute("y", m.p[1] + 18 * u); }
      }
    });
    var wide = svg.getBoundingClientRect().width > 520;
    Object.keys(flows).forEach(function (k) {
      var f = flows[k], a = M.p.budapest, b = M.p[k];
      var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy), nx = dy / l, ny = -dx / l;
      if (ny > 0) { nx = -nx; ny = -ny; }
      f.style.display = cur === "all" && wide ? "" : "none";
      f.setAttribute("font-size", 10.5 * u);
      f.setAttribute("x", +f.getAttribute("data-x") + nx * 10 * u);
      f.setAttribute("y", +f.getAttribute("data-y") + ny * 10 * u + 3 * u);
    });
  }
  function target(k) {
    if (k === "all") return FULL.slice();
    var b = BOX[k], w = b[1][0] - b[0][0], h = b[1][1] - b[0][1];
    var pad = Math.min(Math.max(w, h) * .45, 60) + 18, ar = M.w / M.h;
    var cx = (b[0][0] + b[1][0]) / 2, cy = (b[0][1] + b[1][1]) / 2;
    w += pad * 2; h += pad * 2;
    if (w / h > ar) h = w / ar; else w = h * ar;
    if (w > M.w) { w = M.w; h = M.h; }
    // stay inside the drawn map
    var x = Math.max(0, Math.min(M.w - w, cx - w / 2)), y = Math.max(0, Math.min(M.h - h, cy - h / 2));
    return [x, y, w, h];
  }
  function zoom(to) {
    cancelAnimationFrame(anim);
    if (REDUCED) { vb = to; layout(); return; }
    var from = vb.slice(), t0 = performance.now(), D = 650;
    (function step(now) {
      var t = Math.min(1, (now - t0) / D), e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      // interpolate size on a log scale so the zoom feels even
      vb = from.map(function (v, i) { return i < 2 ? v + (to[i] - v) * e : Math.exp(Math.log(v) + (Math.log(to[i]) - Math.log(v)) * e); });
      layout();
      if (t < 1) anim = requestAnimationFrame(step);
    })(t0);
  }
  function render(k) {
    if (k === "all") {
      panel.innerHTML = '<div class="f5-cards">' + CARDS.map(function (c) {
        return '<button type="button" class="f5-card" data-k="' + c[5] + '"><span class="f5-kick">' + esc(c[0]) + ' <span>· ' + esc(c[1]) + '</span></span>' +
          '<span class="f5-ttl">' + esc(c[2]) + '</span><span class="f5-body">' + esc(c[3]) + '</span><span class="f5-tag">' + esc(c[4]) + '</span></button>';
      }).join("") + '</div>';
      return;
    }
    var i = INFO[k];
    panel.innerHTML = '<div class="f5-detail"><span class="f5-kick">' + esc(i.kick) + ' <span>· ' + esc(i.sub) + '</span></span>' +
      '<span class="f5-ttl">' + esc(i.ttl) + '</span><p class="f5-body">' + esc(i.body) + '</p><span class="f5-tag">' + esc(i.tag) + '</span></div>';
  }
  function go(k) {
    cur = k;
    Object.keys(shapes).forEach(function (s) { shapes[s].forEach(function (p) { p.classList.toggle("on", s === k); }); });
    svg.classList.toggle("zoomed", k !== "all");
    tabs.querySelectorAll("button").forEach(function (b) {
      var on = b.getAttribute("data-k") === k;
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
    });
    render(k);
    zoom(target(k));
  }
  tabs.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) go(b.getAttribute("data-k")); });
  tabs.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var bs = Array.prototype.slice.call(tabs.querySelectorAll("button")), i = bs.indexOf(document.activeElement);
    if (i < 0) return;
    var n = bs[(i + (e.key === "ArrowRight" ? 1 : bs.length - 1)) % bs.length];
    n.focus(); n.click(); e.preventDefault();
  });
  panel.addEventListener("click", function (e) { var b = e.target.closest(".f5-card"); if (b) go(b.getAttribute("data-k")); });
  fig.addEventListener("keydown", function (e) { if (e.key === "Escape" && cur !== "all") go("all"); });
  var ro = new ResizeObserver(layout); ro.observe(svg);
  go("all");
})();
