/* Informal Governance — shared script.
   Content for the five pages lives in PAGES below; edit it here and the
   home index, the loop, the page headers and the prev/next links all follow. */

(function () {
  "use strict";

  var ROOT = document.body.getAttribute("data-root") || "";
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function img(id, w, h) {
    return "https://static.wixstatic.com/media/" + id + "/v1/fill/w_" + w + ",h_" + h + ",al_c,q_80,enc_auto/f.jpg";
  }
  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function h(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }
  function pad(n, l) { n = String(n); while (n.length < (l || 2)) n = "0" + n; return n; }
  // id for a section heading; ask.js uses the same rule to link to sections
  function slug(t) { return String(t).toLowerCase().replace(/[^a-z0-9À-ɏ]+/g, "-").replace(/^-+|-+$/g, "") || "section"; }

  var IMG = {
    budapest: "5970d7_da5c58dc28eb4adf8d548ce391222206~mv2.jpg",
    belgrade: "0eb1fd_e7fcc144b6f8481d8ecde811625fe399~mv2.jpg",
    camera: "0eb1fd_8e154d9d19c04bcfbc50fa2388625e81~mv2.jpg",
    slavija: "0eb1fd_c70e9f43b2b74bc5aa7f7fb3809a91c6~mv2.jpg",
    baku: "0eb1fd_a85a079ae5594a85899c0e4a8ad9ac52~mv2.jpg",
    strasbourg: "0eb1fd_6e0d07f0557d4957a84f23188ba844e2~mv2.jpg"
  };

  var PAGES = [
    { id: "who-buys-the-tools", q: "Who buys the tools", title: "Acquisition: who supplies, who profits",
      line: "How surveillance capabilities are acquired, who benefits commercially, and how procurement arrangements facilitate informal governance.",
      focus: "How Pegasus and other tools were bought, who sold them and who profited", countries: "Hungary, Poland", level: "National",
      author: "Kira Li", status: "", img: IMG.camera, cam: "CAM 04", loc: "Street · Unlisted", coords: "--.---N --.---E" },
    { id: "who-gets-watched", q: "Who gets watched", title: "Surveillance of watchdogs",
      line: "Why these capabilities are deployed against watchdogs, what happens to those targeted, and how surveillance potentially protects informal power from scrutiny.",
      focus: "Journalists, opposition figures and civil society under surveillance", countries: "Hungary, Poland", level: "Individual",
      author: "Denise Abdymomunova", status: "", img: IMG.budapest, cam: "CAM 01", loc: "Budapest · Parliament", coords: "47.507N 19.046E" },
    { id: "who-gets-jailed", q: "Who gets jailed", title: "The law as a weapon",
      line: "How legal and judicial instruments may be used to sanction individuals who threaten informal power, and whether those exercising such power face accountability themselves.",
      focus: "Prosecutors, courts and the Sovereignty Protection Office", countries: "Hungary, Azerbaijan", level: "National",
      author: "Robert Marin", status: "", img: IMG.baku, cam: "CAM 06", loc: "Baku", coords: "40.409N 49.867E" },
    { id: "who-resists", q: "Who resists", title: "Civil society against the network",
      line: "How civil society actors challenge these arrangements, disrupt informal networks and seek to restore accountability.",
      focus: "Protest, investigative journalism and civic organisation", countries: "Hungary, Serbia", level: "Civil society",
      author: "Ruby Leng", status: "Draft", img: IMG.slavija, cam: "CAM 05", loc: "Belgrade · Slavija Sq", coords: "44.803N 20.467E" },
    { id: "who-gets-bought-abroad", q: "Who gets bought abroad", title: "Strategic corruption",
      line: "How strategic corruption and transnational relationships may protect domestic informal power from external scrutiny and accountability.",
      focus: "Budapest's relationships with Brussels, Moscow and Baku", countries: "Hungary, EU", level: "Transnational",
      author: "Eva Vidyaeva", status: "", img: IMG.strasbourg, cam: "CAM 07", loc: "Strasbourg · Palais de l'Europe", coords: "48.594N 7.774E" }
  ];
  function pageHref(p) { return ROOT + "pages/" + p.id + ".html"; }

  /* ---------- header + footer ---------- */
  var here = document.body.getAttribute("data-nav") || "";
  var head = h("header", { class: "site-head" },
    '<div class="wrap">' +
      '<a class="brand" href="' + ROOT + 'index.html">' +
        '<svg class="brand-mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M1 12 Q12 2 23 12 Q12 22 1 12Z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="12" r="3.6" fill="#e5484d"/></svg>' +
        '<span>Informal Governance</span></a>' +
      '<span class="rec"><i></i>REC <span data-session>00:00:00</span></span>' +
      '<button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>' +
      '<nav class="nav" id="nav">' +
        '<a href="' + ROOT + 'index.html#pages">Pages</a>' +
        '<a href="' + ROOT + 'index.html#loop">The loop</a>' +
        '<a href="' + ROOT + 'index.html#quiz">Quiz</a>' +
        '<a href="' + ROOT + 'about.html"' + (here === "about" ? ' aria-current="page"' : "") + '>About</a>' +
      '</nav>' +
    '</div>');
  document.body.insertBefore(head, document.body.firstChild);
  document.body.insertBefore(h("div", { class: "rails", "aria-hidden": "true" }), head);

  var btn = $(".menu-btn", head), nav = $("#nav", head);
  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
    btn.textContent = open ? "Close" : "Menu";
  });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); btn.textContent = "Menu"; }); });

  function onScroll() { head.classList.toggle("solid", window.scrollY > 40 || !document.querySelector(".hero, .p-hero")); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var foot = h("footer", { class: "site-foot" },
    '<div class="wrap">' +
      '<div class="cols">' +
        '<div><h5>The project</h5><p>A group research project for SESS0002 Governance and Corruption at the UCL School of Slavonic and East European Studies. Open sources only.</p></div>' +
        '<div><h5>Pages</h5><ul>' + PAGES.map(function (p, i) { return '<li><a href="' + pageHref(p) + '">' + pad(i + 1) + ' &nbsp;' + p.q + '</a></li>'; }).join("") + '</ul></div>' +
        '<div><h5>Contributors</h5><ul>' + PAGES.map(function (p) { return "<li>" + p.author + "</li>"; }).join("") + '</ul></div>' +
      '</div>' +
      '<div class="base"><span>Photographs: Wikimedia Commons · <a href="' + ROOT + 'about.html#credits">credits</a></span><span>Page allocations and titles are provisional</span></div>' +
    '</div>');
  document.body.appendChild(foot);

  /* ---------- clocks ---------- */
  var t0 = Date.now();
  function tick() {
    var s = Math.floor((Date.now() - t0) / 1000);
    var sess = pad(Math.floor(s / 3600)) + ":" + pad(Math.floor(s / 60) % 60) + ":" + pad(s % 60);
    $$("[data-session]").forEach(function (e) { e.textContent = sess; });
    var d = new Date();
    var stamp = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
    $$("[data-clock]").forEach(function (e) { e.textContent = stamp; });
    $$("[data-time]").forEach(function (e) { e.textContent = stamp.slice(11); });
  }
  setInterval(tick, 1000); tick();

  /* ---------- noise canvases ---------- */
  var noises = [];
  function noiseCanvas(canvas, w, hgt, alpha) {
    canvas.width = w; canvas.height = hgt;
    var ctx = canvas.getContext("2d"), frames = [], fi = 0;
    for (var n = 0; n < 4; n++) {
      var id = ctx.createImageData(w, hgt), d = id.data;
      for (var i = 0; i < d.length; i += 4) {
        var v = (Math.random() * 255) | 0;
        d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = alpha;
      }
      frames.push(id);
    }
    ctx.putImageData(frames[0], 0, 0);
    noises.push(function () { fi = (fi + 1) % frames.length; ctx.putImageData(frames[fi], 0, 0); });
  }
  var heroVisible = true, lastN = 0, noiseRunning = false;
  var heroWake = [];
  function startNoise() { if (!noiseRunning && !REDUCED && noises.length) { noiseRunning = true; requestAnimationFrame(noiseLoop); } }
  heroWake.push(startNoise);
  function noiseLoop(t) {
    if (t - lastN > 90) { lastN = t; noises.forEach(function (f) { f(); }); }
    if (heroVisible) requestAnimationFrame(noiseLoop); else noiseRunning = false;
  }

  /* ---------- a CCTV feed tile ---------- */
  function feed(o) {
    var f = h("div", { class: "feed" + (o.kind ? " " + o.kind : "") });
    if (o.img) f.appendChild(h("img", { src: img(o.img, o.w || 900, o.h || 620), alt: "", loading: o.lazy ? "lazy" : "eager", decoding: "async" }));
    f.appendChild(h("div", { class: "hud t" }, "<span>" + o.cam + "</span><span class=\"r\">REC</span>"));
    f.appendChild(h("div", { class: "hud b" }, "<span>" + o.loc + "</span><span " + (o.full ? "data-clock" : "data-time") + "></span>"));
    if (o.img) f.appendChild(h("div", { class: "track" }));
    return f;
  }

  /* ---------- the eye ---------- */
  function eye() {
    var f = h("div", { class: "feed eye" });
    var ticks = "";
    for (var i = 0; i < 60; i++) {
      var a = i / 60 * Math.PI * 2, m = i % 15 === 0, r1 = m ? 118 : 122, r2 = 130;
      ticks += '<line class="tick' + (m ? " m" : "") + '" x1="' + (200 + Math.cos(a) * r1).toFixed(1) + '" y1="' + (150 + Math.sin(a) * r1).toFixed(1) +
        '" x2="' + (200 + Math.cos(a) * r2).toFixed(1) + '" y2="' + (150 + Math.sin(a) * r2).toFixed(1) + '"/>';
    }
    f.innerHTML =
      '<svg viewBox="0 0 400 300" aria-hidden="true">' +
        '<defs><clipPath id="eyeclip"><path id="eyeclipP"/></clipPath></defs>' +
        '<g class="spin"><circle class="ring" cx="200" cy="150" r="130" stroke-dasharray="2 7"/>' + ticks + '</g>' +
        '<g class="spin2"><circle class="ring" cx="200" cy="150" r="108" stroke-dasharray="40 10 4 10"/></g>' +
        '<path class="lid" id="eyelid"/>' +
        '<g clip-path="url(#eyeclip)"><g id="iris">' +
          '<circle class="iris2" cx="200" cy="150" r="38"/><circle class="iris" cx="200" cy="150" r="44"/>' +
          '<circle class="pupil" id="pupil" cx="200" cy="150" r="16"/><circle cx="207" cy="143" r="4" fill="#fff" opacity=".85"/>' +
        '</g></g>' +
      '</svg>' +
      '<div class="hud t"><span>CAM 03 · Observer</span><span class="r">LIVE</span></div>' +
      '<div class="hud b"><span>Subject: you</span><span data-time></span></div>';
    return f;
  }
  function runEye(root) {
    var lid = $("#eyelid", root), clip = $("#eyeclipP", root), iris = $("#iris", root), pupil = $("#pupil", root), svg = $("svg", root);
    var open = 1, target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
    function shape(o) {
      var top = 150 - 92 * o, bot = 150 + 92 * o;
      return "M62 150 Q200 " + top + " 338 150 Q200 " + bot + " 62 150Z";
    }
    function draw() { var d = shape(open); lid.setAttribute("d", d); clip.setAttribute("d", d); }
    var rect = null, running = false;
    function invalidate() { rect = null; }
    window.addEventListener("resize", invalidate, { passive: true });
    window.addEventListener("scroll", invalidate, { passive: true });
    window.addEventListener("pointermove", function (e) {
      if (!heroVisible) return;
      var r = rect || (rect = svg.getBoundingClientRect()), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var dx = e.clientX - cx, dy = e.clientY - cy, dist = Math.hypot(dx, dy) || 1, k = Math.min(1, dist / 500);
      target.x = dx / dist * 62 * k; target.y = dy / dist * 30 * k;
      if (!running) { running = true; requestAnimationFrame(frame); }
    }, { passive: true });
    function frame() {
      cur.x += (target.x - cur.x) * .12; cur.y += (target.y - cur.y) * .12;
      iris.setAttribute("transform", "translate(" + cur.x.toFixed(2) + " " + cur.y.toFixed(2) + ")");
      if (heroVisible && (Math.abs(target.x - cur.x) > .05 || Math.abs(target.y - cur.y) > .05)) requestAnimationFrame(frame);
      else running = false;
    }
    function blink() {
      if (!heroVisible || document.hidden) { setTimeout(blink, 2000); return; }
      var t = 0;
      (function step() {
        t += 1; open = t < 5 ? 1 - t / 5 : Math.min(1, (t - 5) / 6); draw();
        if (t < 11) requestAnimationFrame(step);
      })();
      setTimeout(blink, 2600 + Math.random() * 4200);
    }
    // pupil dilates slowly
    setInterval(function () { if (heroVisible) pupil.setAttribute("r", (13 + Math.random() * 7).toFixed(1)); }, 1800);
    draw(); if (!REDUCED) setTimeout(blink, 1800);
  }

  /* ---------- home hero ---------- */
  var wall = $("#wall");
  if (wall) {
    var FEEDS = [
      { img: IMG.budapest, cam: "CAM 01", loc: "Budapest · Parliament" },
      { img: IMG.belgrade, cam: "CAM 02", loc: "Belgrade · Assembly" },
      "eye",
      { img: IMG.camera, cam: "CAM 04", loc: "Street · Unlisted" },
      { img: IMG.slavija, cam: "CAM 05", loc: "Belgrade · Slavija Sq" },
      { img: IMG.baku, cam: "CAM 06", loc: "Baku" },
      { img: IMG.strasbourg, cam: "CAM 07", loc: "Strasbourg · CoE" },
      { cam: "CAM 08", loc: "Warsaw", kind: "lost" }
    ];
    FEEDS.forEach(function (o) {
      var f = o === "eye" ? eye() : feed(o);
      if (o.kind === "lost") {
        var c = h("canvas", { class: "static" }); f.appendChild(c); noiseCanvas(c, 96, 64, 255);
        f.appendChild(h("div", { class: "lostmsg" }, "NO SIGNAL"));
      }
      wall.appendChild(f);
    });
    runEye(wall);

    // power on one by one
    $$(".feed", wall).forEach(function (f, i) {
      if (REDUCED) { f.style.opacity = 1; return; }
      setTimeout(function () { f.classList.add("on"); }, 120 + i * 110 + Math.random() * 80);
    });

    // full-hero noise
    var hn = $("#hero-noise");
    if (hn) noiseCanvas(hn, innerWidth < 700 ? 240 : 480, innerWidth < 700 ? 160 : 300, 255);
    startNoise();
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        heroVisible = es[0].isIntersecting;
        $(".hero").classList.toggle("paused", !heroVisible);
        if (heroVisible) heroWake.forEach(function (f) { f(); });
      }).observe($(".hero"));
    }

    // motion tracking boxes + glitches
    var photoFeeds = $$(".feed", wall).filter(function (f) { return $("img", f); });
    function trackOne() {
      var f = photoFeeds[(Math.random() * photoFeeds.length) | 0], t = $(".track", f);
      if (!heroVisible || document.hidden || !t || f.offsetParent === null) return;
      var w = 18 + Math.random() * 22, hh = w * (1 + Math.random() * .6);
      t.style.left = (10 + Math.random() * (80 - w)) + "%";
      t.style.top = (22 + Math.random() * (60 - hh / 2)) + "%";
      t.style.width = w + "%"; t.style.height = hh * .6 + "%";
      t.setAttribute("data-l", "ID " + pad((Math.random() * 9999) | 0, 4) + " · MATCH " + (61 + ((Math.random() * 38) | 0)) + "%");
      t.classList.add("on");
      setTimeout(function () { t.classList.remove("on"); }, 1400 + Math.random() * 900);
    }
    function glitchOne() {
      if (!heroVisible || document.hidden) return;
      var f = photoFeeds[(Math.random() * photoFeeds.length) | 0];
      f.classList.add("glitch");
      setTimeout(function () { f.classList.remove("glitch"); }, 90 + Math.random() * 120);
    }
    if (!REDUCED) {
      setTimeout(function () { setInterval(trackOne, 1300); setInterval(glitchOne, 2300); }, 1400);
      // CAM 08 flickers between lost and a dark frame
      var lost = $(".feed.lost", wall); if (lost) lost.classList.add("lost");
    } else {
      var l2 = $(".feed.lost", wall); if (l2) l2.classList.add("lost");
    }

    // reticle that follows the visitor
    var hero = $(".hero"), ret = $("#reticle");
    var subj = "Visitor " + pad((Math.random() * 9999) | 0, 4);
    if (ret && window.matchMedia("(pointer: fine)").matches) {
      var rx = 0, ry = 0, tx = 0, ty = 0, live = false, following = false, over = false;
      var lab = $("span", ret);
      lab.innerHTML = "<b>" + subj + "</b><br>Status: unverified<br><i></i>";
      var coord = $("i", lab), lastTxt = "";
      coord.style.fontStyle = "normal";
      hero.addEventListener("pointermove", function (e) {
        // the hero sits at the top of the page, so page coordinates minus scroll are enough
        tx = e.clientX; ty = e.clientY + window.scrollY - hero.offsetTop;
        if (!live) { rx = tx; ry = ty; live = true; }
        if (!over) { over = true; ret.classList.add("on"); }
        if (!following) { following = true; requestAnimationFrame(follow); }
      }, { passive: true });
      hero.addEventListener("pointerleave", function () { over = false; ret.classList.remove("on"); });
      function follow() {
        rx += (tx - rx) * .18; ry += (ty - ry) * .18;
        ret.style.transform = "translate3d(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px,0)";
        var txt = "X " + pad(Math.round(rx), 4) + " · Y " + pad(Math.round(ry), 4);
        if (txt !== lastTxt) { coord.textContent = txt; lastTxt = txt; }
        if (over && (Math.abs(tx - rx) > .3 || Math.abs(ty - ry) > .3)) requestAnimationFrame(follow);
        else following = false;
      }
    }
  }

  /* ---------- home: numbered index ---------- */
  var idx = $("#index");
  if (idx) {
    idx.innerHTML = PAGES.map(function (p, i) {
      return '<li class="rv"><a href="' + pageHref(p) + '">' +
        '<span class="n">' + pad(i + 1) + '</span>' +
        '<span class="t"><h3>' + p.q + '</h3><p>' + p.line + '</p><span class="ml">' + p.countries + ' · ' + p.level + (p.status ? ' · <b>' + p.status + '</b>' : '') + '</span></span>' +
        '<dl><dt>Cases</dt><dd>' + p.countries + '</dd><dt>Level</dt><dd>' + p.level + '</dd><dt>By</dt><dd>' + p.author + '</dd>' + (p.status ? '<dt>Status</dt><dd class="st">' + p.status + '</dd>' : '') + '</dl>' +
        '<span class="go" aria-hidden="true">&rarr;</span>' +
        '<span class="thumb" data-cam="' + p.cam + ' · ' + p.loc + '"><img src="' + img(p.img, 440, 276) + '" alt="" loading="lazy"></span>' +
      '</a></li>';
    }).join("");
  }

  /* ---------- home: the loop, as a small network ----------
     Pages sit on the inner ring; EVIDENCE nodes sit outside and link to the pages
     that use them. deg is the position on the outer ring (270 = top). */
  var EVIDENCE = [
    { name: "Pegasus purchase", deg: 292, pages: [1], c: ["Hungary", "Poland"],
      text: "Hungary bought Pegasus for approximately €6 million under a procurement exemption that a parliamentary committee approved unanimously and without questioning. Poland's Central Anti-Corruption Bureau bought it with PLN 25 million from the Justice Fund, originally established to assist victims of crime.",
      src: "Panyi (2022); PAP (2025)", url: "https://www.direkt36.hu/en/feltarulnak-a-pegasus-kemszoftver-beszerzesenek-rejtelyei/" },
    { name: "The middlemen", deg: 300, pages: [1], c: ["Hungary", "Poland"],
      text: "Both purchases went through domestic intermediaries tied to the security establishment. Two former security officials took shares in Hungary's Communication Technologies Ltd., whose revenue rose from HUF 150 million in 2017 to HUF 3.5 billion in 2018. In Poland, Matic held exclusive distribution rights from NSO and pitched Pegasus to the bureau.",
      src: "Panyi (2022); Onet (2022); Sejm (2026)", url: "https://www.onet.pl/informacje/onetwiadomosci/kto-stoi-za-firma-matic-ktora-kupila-dla-cba-pegasusa/7gdzvk6,79cfc278" },
    { name: "Justice Fund", deg: 310, pages: [1], c: ["Poland"],
      text: "Poland's justice ministry classified the PLN 25 million under 'other activities', concealing both the recipient and the purpose. A parliamentary committee called this 'deliberately misleading the Minister of Finance'. The deputy minister who signed it off said: 'I gave an opinion on a different application.'",
      src: "NIK (2021); Sejm (2026)", url: "https://www.sejm.gov.pl/Sejm10.nsf/druk.xsp?nr=3319" },
    { name: "Pegasus targets", deg: 328, pages: [2, 3], c: ["Hungary", "Azerbaijan"],
      text: "Journalists at Direkt36, lawyers and opposition figures in Hungary, and Khadija Ismayilova in Azerbaijan, were on the Pegasus target list. Hungary's data protection authority found no violation of domestic law, and the investigation behind that finding is classified until 2050. Prosecutors closed their own inquiry in June 2022.",
      src: "Pegasus Project (2021); NAIH (2022); Direkt36 (2023)", url: "https://www.direkt36.hu/en/igy-hullottak-az-igazsag-morzsai-a-pegasus-ugy-ket-eve-alatt/" },
    { name: "Panyi recording", deg: 340, pages: [2, 3], c: ["Hungary"],
      text: "In March 2026 a recording of the journalist Szabolcs Panyi talking to a confidential source appeared in the pro-Fidesz newspaper Mandiner. Three days later the government accused him of espionage, which he denies and which carries up to 15 years. Police dismissed the complaint on 28 April, after the election.",
      src: "Telex (2026); CPJ (2026); Human Rights Watch (2026)", url: "https://cpj.org/2026/04/hungary-files-espionage-charges-against-investigative-journalist-szabolcs-panyi/" },
    { name: "Women's Strike", deg: 4, pages: [2], c: ["Poland"],
      text: "Poland's internal security agency sought permission to monitor leaders of the Women's Strike on suspicion of espionage. A court reportedly granted one such request.",
      src: "Polskie Radio (2024)", url: "https://www.polskieradio.pl/395/7789/Artykul/3434045,polish-security-services-used-pegasus-spyware-to-target-feminist-protest-leaders" },
    { name: "Chilling effect", deg: 14, pages: [2], c: ["Hungary", "Poland"],
      text: "In testimony from 26 journalists, civil society actors and lawyers, psychological responses appear in 21 accounts and concerns about professional relationships in nine. Explicit restrictions on speech are far rarer. Panyi reports that sources are 'increasingly afraid of the trouble I might bring into their life'.",
      src: "Page 02, Figure 1; CPJ (2021)", url: "" },
    { name: "Sovereignty office", deg: 40, pages: [3, 4], c: ["Hungary"],
      text: "Created by Act LXXXVIII of 2023, the Sovereignty Protection Office could not jail anyone. It could only demand information and publish its conclusions. Its first targets, in June 2024, were Transparency International Hungary and Átlátszó. Parliament abolished it on 30 June 2026 by 135 votes to 44, and the justice ministry later admitted that it had made six false statements about Átlátszó.",
      src: "Telex (2024); Hungarian Conservative (2026); Átlátszó (2026)", url: "https://telex.hu/english/2024/06/25/transparency-international-hungary-and-investigative-news-portal-atlatszo-become-first-targets-of-sovereignty-protection-office" },
    { name: "Pride charge", deg: 52, pages: [3, 4], c: ["Hungary"],
      text: "In January 2026 prosecutors charged Budapest's mayor, Gergely Karácsony, with organising the Pride march that parliament had banned the year before. He never went to prison: the open case did the work. Prosecutors dropped the charges on 4 June 2026, after the change of government.",
      src: "Al Jazeera (2026); PinkNews (2026)", url: "https://www.aljazeera.com/news/2026/1/28/hungary-charges-budapest-mayor-for-allowing-banned-pride-march" },
    { name: "Elios case", deg: 64, pages: [3], c: ["Hungary", "EU"],
      text: "OLAF examined 35 street-lighting projects worth €43.7 million (about US$50 million) won by a company once co-owned by Orbán's son-in-law, and found an organised fraud mechanism in 17. Hungarian police closed the case in November 2018 as no crime. The chief prosecutor reopened it on 3 December 2026.",
      src: "Átlátszó (2026)", url: "https://english.atlatszo.hu/2026/12/04/hungary-reopens-investigation-into-street-lighting-scandal-involving-orbans-son-in-law/" },
    { name: "Baku's prisoners", deg: 76, pages: [3], c: ["Azerbaijan"],
      text: "Khadija Ismayilova received seven and a half years in 2015; in January 2026 the European Court of Human Rights ruled that the real purpose was to silence and punish her. Seven Abzas Media journalists received up to nine years in June 2025, and nine people linked to Toplum TV received 12 to 15 years in July 2026.",
      src: "ECtHR (2026); CPJ (2025); CPJ (2026)", url: "https://cpj.org/2026/07/azerbaijan-cpj-condemns-shocking-sentences-handed-down-in-toplum-tv-case/" },
    { name: "Student protests", deg: 112, pages: [4], c: ["Serbia"],
      text: "The protest movement that followed the Novi Sad railway station canopy collapse in November 2024, the largest Serbia has seen since 2000.",
      src: "Balkan Insight (2024–25)", url: "https://balkaninsight.com/" },
    { name: "Pride ban defied", deg: 148, pages: [4], c: ["Hungary"],
      text: "Budapest Pride went ahead in June 2025 despite a ban under the amended assembly law, with the largest crowd in its history.",
      src: "Reuters (2025)", url: "https://www.reuters.com/" },
    { name: "Laundromat", deg: 184, pages: [5, 3], c: ["Azerbaijan", "Hungary"],
      text: "On 31 August 2012 Hungary transferred the convicted killer Ramil Safarov to Baku, where he was pardoned on arrival. Six weeks earlier an Azerbaijani Laundromat shell company had begun 27 payments, totalling over $9 million, to an offshore firm with accounts in Budapest. Nothing shows that a Hungarian official was paid, and the government denied any link.",
      src: "OCCRP (2017); Átlátszó (2017); RFE/RL (2017)", url: "https://www.occrp.org/en/project/the-azerbaijani-laundromat/azerbaijans-high-profile-beneficiaries" },
    { name: "Frozen EU funds", deg: 220, pages: [5], c: ["Hungary", "EU"],
      text: "The EU froze billions of euros for Hungary in December 2022 over corruption and judicial independence, then released €10.2 billion a year later, the day before Orbán let Ukraine's accession talks open. Hungary stayed outside the European Public Prosecutor's Office until August 2026.",
      src: "eucrim (2022); Teczár (2024); EUobserver (2026)", url: "https://eucrim.eu/news/council-adopted-historic-decision-on-budget-protection-vis-a-vis-hungary-conditions-also-for-rrf-payments/" },
    { name: "Paks II", deg: 256, pages: [5], c: ["Hungary", "Russia"],
      text: "In 2014 Hungary gave Rosatom the contract for two new reactors at Paks without a tender, financed by a Russian state loan of up to €10 billion. Parliament classified the deal's key details for 30 years. In 2025 the EU Court of Justice annulled the Commission's approval of state aid for the project.",
      src: "World Nuclear News (2021); Moscow Times (2015); CJEU (2025)", url: "https://curia.europa.eu/jcms/upload/docs/application/pdf/2025-09/cp250116en.pdf" }
  ];

  /* Links between the countries that different pages draw on. Strong links are
     the ones with a documented transaction or shared instrument; they are shown
     under the loop and select the evidence that carries them. */
  var LINKS = [
    { a: "Hungary", b: "Azerbaijan", strong: true, pages: [3, 5], ev: ["Laundromat", "Pegasus targets", "Baku's prisoners"],
      text: "Laundromat money and the Safarov transfer in 2012; Pegasus used on critics in both; the law used against critics, quietly in Budapest and loudly in Baku." },
    { a: "Hungary", b: "Poland", strong: true, pages: [1, 2], ev: ["Pegasus purchase", "The middlemen", "Justice Fund", "Women's Strike", "Chilling effect"],
      text: "Both governments bought the same spyware through well-connected middlemen, and both saw it turned on journalists and activists; Poland's parliament has since investigated the purchase." },
    { a: "Hungary", b: "EU", strong: true, pages: [3, 5], ev: ["Frozen EU funds", "Elios case"],
      text: "EU money is the prize, the frozen funds are the sanction and the veto is Budapest's answer. Until Hungary joined the EPPO in August 2026, fraud cases stayed at home." },
    { a: "Hungary", b: "Serbia", strong: false, pages: [4], ev: ["Student protests", "Pride ban defied"],
      text: "Belgrade copies Budapest's media playbook, and both now face the largest street protests in a generation." },
    { a: "Hungary", b: "Russia", strong: false, pages: [5], ev: ["Paks II"],
      text: "The reference model: a reactor contract awarded without a tender, a Russian state loan and thirty years of secrecy tie Budapest to Moscow." }
  ];


  var loopSvg = $("#loop-svg");
  if (loopSvg) {
    var C = 300, R = 150, RE = 262, NR = 26, N = PAGES.length, svg = "";
    var PDEG = PAGES.map(function (_, i) { return 270 + i * 72; });
    function pt(deg, r) { var a = deg * Math.PI / 180; return [C + Math.cos(a) * r, C + Math.sin(a) * r]; }
    function f1(n) { return n.toFixed(1); }

    // Each piece of evidence sits in the sector of the first page it belongs to,
    // so the diagram reads page by page; links to its other pages are drawn
    // across the ring only when the evidence or that page is selected.
    var groups = PAGES.map(function () { return []; });
    EVIDENCE.forEach(function (e, ei) { groups[e.pages[0] - 1].push(ei); });
    var EDEG = [];
    groups.forEach(function (g, pi) {
      var n = g.length, step = n > 1 ? Math.min(26, 52 / (n - 1)) : 0;
      g.forEach(function (ei, k) { EDEG[ei] = PDEG[pi] + (k - (n - 1) / 2) * step; });
    });

    svg += '<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10" fill="none" stroke="currentColor" stroke-width="1.5"/></marker></defs>';
    svg += '<circle class="orbit" cx="' + C + '" cy="' + C + '" r="' + RE + '"/>';

    // spokes (evidence to its own page) and cross-links (to its other pages)
    EVIDENCE.forEach(function (e, ei) {
      var a = pt(EDEG[ei], RE - 9);
      e.pages.forEach(function (pn, k) {
        var b = pt(PDEG[pn - 1], R + NR + 2);
        if (k === 0) {
          svg += '<line class="edge spoke" data-e="' + ei + '" data-p="' + (pn - 1) + '" x1="' + f1(a[0]) + '" y1="' + f1(a[1]) + '" x2="' + f1(b[0]) + '" y2="' + f1(b[1]) + '"/>';
        } else {
          var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, cx = mx + (C - mx) * .55, cy = my + (C - my) * .55;
          svg += '<path class="edge xlink" data-e="' + ei + '" data-p="' + (pn - 1) + '" d="M' + f1(a[0]) + " " + f1(a[1]) + " Q" + f1(cx) + " " + f1(cy) + " " + f1(b[0]) + " " + f1(b[1]) + '"/>';
        }
      });
    });
    // the loop itself
    var gap = (NR + 8) / R * 180 / Math.PI;
    for (var i = 0; i < N; i++) {
      var p1 = pt(PDEG[i] + gap, R), p2 = pt(PDEG[i] + 72 - gap, R);
      svg += '<path class="arc" data-i="' + i + '" marker-end="url(#ah)" d="M' + f1(p1[0]) + " " + f1(p1[1]) + " A" + R + " " + R + " 0 0 1 " + f1(p2[0]) + " " + f1(p2[1]) + '"/>';
    }
    svg += '<text class="core1" x="' + C + '" y="' + (C + 14) + '"><tspan class="r">&#8644;</tspan></text>';

    // page labels sit inside the ring, on up to two lines
    function label(x, y, text, cls) {
      var words = text.split(" "), lines = [text];
      if (text.length > 12) { var cut = Math.ceil(words.length / 2); lines = [words.slice(0, cut).join(" "), words.slice(cut).join(" ")]; }
      var lh = 20, y0 = y + 5 - (lines.length - 1) * lh / 2;
      return '<text class="' + cls + '" x="' + f1(x) + '" y="' + f1(y0) + '" text-anchor="middle">' +
        lines.map(function (t, k) { return '<tspan x="' + f1(x) + '" dy="' + (k ? lh : 0) + '">' + t + '</tspan>'; }).join("") + '</text>';
    }
    // evidence labels sit outside the ring, one line, pointing away from it
    function elabel(deg, text) {
      var cos = Math.cos(deg * Math.PI / 180), sin = Math.sin(deg * Math.PI / 180), p = pt(deg, RE + 18);
      var anchor = Math.abs(cos) < .08 ? "middle" : cos > 0 ? "start" : "end";
      var dy = sin < -.85 ? -2 : sin > .85 ? 14 : 5;
      return '<text class="evl" x="' + f1(p[0]) + '" y="' + f1(p[1] + dy) + '" text-anchor="' + anchor + '">' + text + '</text>';
    }
    EVIDENCE.forEach(function (e, ei) {
      var c = pt(EDEG[ei], RE);
      svg += '<g class="ev" tabindex="0" role="button" data-e="' + ei + '" aria-label="' + e.name + '">' +
        '<circle cx="' + f1(c[0]) + '" cy="' + f1(c[1]) + '" r="9"/>' + elabel(EDEG[ei], e.name) + '</g>';
    });
    PAGES.forEach(function (p, i) {
      var c = pt(PDEG[i], R), l = pt(PDEG[i], R - 50 - Math.abs(Math.cos(PDEG[i] * Math.PI / 180)) * 30);
      svg += '<g class="node" tabindex="0" role="button" data-i="' + i + '" aria-label="Page ' + (i + 1) + ': ' + p.q + '">' +
        '<circle cx="' + f1(c[0]) + '" cy="' + f1(c[1]) + '" r="' + NR + '"/>' +
        '<text class="num" x="' + f1(c[0]) + '" y="' + f1(c[1] + 6) + '" text-anchor="middle">' + pad(i + 1) + '</text>' +
        label(l[0], l[1], p.q, "pl") + '</g>';
    });
    loopSvg.innerHTML = svg;
    if (window.matchMedia("(max-width: 700px)").matches) loopSvg.setAttribute("viewBox", "-10 -10 620 620");

    // page tabs: the plainest way round the loop
    var tabs = $("#loop-tabs");
    if (tabs) {
      tabs.innerHTML = PAGES.map(function (p, i) {
        return '<button data-i="' + i + '" aria-pressed="false"><b>' + pad(i + 1) + '</b><span>' + p.q + '</span></button>';
      }).join("");
    }

    // country filter
    var COUNTRIES = ["Hungary", "Poland", "Serbia", "Azerbaijan", "EU", "Russia"], country = null;
    var fl = $("#loop-filters");
    fl.innerHTML = '<span class="label">Filter</span><button data-c="" aria-pressed="true">All</button>' +
      COUNTRIES.map(function (c) { return '<button data-c="' + c + '" aria-pressed="false">' + c + '</button>'; }).join("");

    var det = $("#loop-detail"), sel = { t: "p", i: 0 }, auto = true;
    function pageHas(i, c) { return PAGES[i].countries.indexOf(c) > -1; }

    // Only the selection (or the country filter) is drawn in full; everything
    // else stays quiet so the ring reads at a glance.
    function paint() {
      var linkedP = {}, linkedE = {};
      if (sel.t === "p") {
        linkedP[sel.i] = 1;
        EVIDENCE.forEach(function (e, ei) { if (e.pages.indexOf(sel.i + 1) > -1) linkedE[ei] = 1; });
      } else {
        linkedE[sel.i] = 1;
        EVIDENCE[sel.i].pages.forEach(function (pn) { linkedP[pn - 1] = 1; });
      }
      function pMatch(i) { return !country || pageHas(i, country); }
      function eMatch(i) { return !country || EVIDENCE[i].c.indexOf(country) > -1; }

      $$(".node", loopSvg).forEach(function (n) {
        var i = +n.getAttribute("data-i");
        n.classList.toggle("on", sel.t === "p" && sel.i === i);
        n.classList.toggle("lit", !!linkedP[i]);
        n.classList.toggle("dim", !pMatch(i));
      });
      $$(".ev", loopSvg).forEach(function (n) {
        var i = +n.getAttribute("data-e");
        n.classList.toggle("on", sel.t === "e" && sel.i === i);
        n.classList.toggle("lit", !!linkedE[i] && eMatch(i));
        n.classList.toggle("match", !!country && eMatch(i));
        n.classList.toggle("dim", !eMatch(i));
      });
      $$(".edge", loopSvg).forEach(function (ed) {
        var e = +ed.getAttribute("data-e"), p = +ed.getAttribute("data-p");
        var hot = (sel.t === "e" ? e === sel.i : p === sel.i) && eMatch(e) && pMatch(p);
        ed.classList.toggle("hot", hot);
        ed.classList.toggle("show", !hot && !!country && eMatch(e) && pMatch(p));
      });
      $$(".arc", loopSvg).forEach(function (a) {
        var i = +a.getAttribute("data-i");
        a.classList.toggle("hot", sel.t === "p" && i === sel.i);
      });
      if (tabs) $$("button", tabs).forEach(function (b) {
        var i = +b.getAttribute("data-i");
        b.setAttribute("aria-pressed", sel.t === "p" && sel.i === i);
        b.classList.toggle("lit", !!linkedP[i] && !(sel.t === "p" && sel.i === i));
      });
    }

    function chip(t, i) {
      var name = t === "p" ? pad(i + 1) + " " + PAGES[i].q : EVIDENCE[i].name;
      return '<button class="chip" data-t="' + t + '" data-i="' + i + '">' + name + '</button>';
    }
    function detail() {
      var html;
      if (sel.t === "p") {
        var p = PAGES[sel.i], ev = [];
        EVIDENCE.forEach(function (e, ei) { if (e.pages.indexOf(sel.i + 1) > -1) ev.push(chip("e", ei)); });
        html =
          '<div class="ld-top label"><span><b>Page ' + pad(sel.i + 1) + '</b> / ' + pad(N) + '</span><span class="loop-steps"><button data-d="-1">&larr; prev</button><button data-d="1">next &rarr;</button></span></div>' +
          '<h3>' + p.q + '</h3><p class="ld-line">' + p.line + ' ' + p.focus + '.</p>' +
          '<table><tr><th>Cases</th><td>' + p.countries + '</td></tr><tr><th>Level</th><td>' + p.level + '</td></tr>' +
          '<tr><th>Evidence</th><td class="chips">' + ev.join("") + '</td></tr>' +
          '<tr><th>Feeds into</th><td class="chips">' + chip("p", (sel.i + 1) % N) + '</td></tr></table>' +
          '<a class="textlink" href="' + pageHref(p) + '">Open page ' + pad(sel.i + 1) + ' &rarr;</a>';
      } else {
        var e = EVIDENCE[sel.i];
        html =
          '<div class="ld-top label"><span><b>Evidence</b></span><span class="loop-steps"><button data-d="-1">&larr; prev</button><button data-d="1">next &rarr;</button></span></div>' +
          '<h3>' + e.name + '</h3><p class="ld-line">' + e.text + '</p>' +
          '<table><tr><th>Countries</th><td>' + e.c.join(", ") + '</td></tr>' +
          '<tr><th>On pages</th><td class="chips">' + e.pages.map(function (pn) { return chip("p", pn - 1); }).join("") + '</td></tr>' +
          '<tr><th>Source</th><td>' + e.src + '</td></tr></table>' +
          (e.url ? '<a class="textlink" href="' + e.url + '" target="_blank" rel="noopener">Go to source &#8599;</a>' : '<a class="textlink" href="' + pageHref(PAGES[e.pages[0] - 1]) + '">Read page ' + pad(e.pages[0]) + ' &rarr;</a>');
      }
      det.innerHTML = html;
      $$(".chip", det).forEach(function (b) { b.addEventListener("click", function () { auto = false; select(b.getAttribute("data-t"), +b.getAttribute("data-i")); }); });
      $$(".loop-steps button", det).forEach(function (b) {
        b.addEventListener("click", function () {
          auto = false;
          var len = sel.t === "p" ? N : EVIDENCE.length;
          select(sel.t, (sel.i + +b.getAttribute("data-d") + len) % len);
        });
      });
    }
    function select(t, i) { sel = { t: t, i: i }; paint(); detail(); }

    function bind(g, t, attr) {
      var i = +g.getAttribute(attr);
      g.addEventListener("mouseenter", function () { g.classList.add("hov"); });
      g.addEventListener("mouseleave", function () { g.classList.remove("hov"); });
      g.addEventListener("focus", function () { auto = false; select(t, i); });
      g.addEventListener("click", function () { auto = false; select(t, i); });
      g.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && t === "p") location.href = pageHref(PAGES[i]);
        if (e.key === "Enter" && t === "e" && EVIDENCE[i].url) window.open(EVIDENCE[i].url, "_blank", "noopener");
      });
    }
    $$(".node", loopSvg).forEach(function (g) { bind(g, "p", "data-i"); });
    $$(".ev", loopSvg).forEach(function (g) { bind(g, "e", "data-e"); });
    if (tabs) $$("button", tabs).forEach(function (b) {
      b.addEventListener("click", function () { auto = false; select("p", +b.getAttribute("data-i")); });
    });

    $$("button", fl).forEach(function (b) {
      b.addEventListener("click", function () {
        country = b.getAttribute("data-c") || null; auto = false;
        $$("button", fl).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        // jump to the first page that covers the country
        if (country) { var first = PAGES.findIndex(function (_, i) { return pageHas(i, country); }); if (first > -1) return select("p", first); }
        paint();
      });
    });

    var links = $("#country-links");
    if (links) {
      links.innerHTML = '<thead><tr><th>Countries</th><th>Link</th><th>Through</th><th>Pages</th></tr></thead><tbody>' + LINKS.map(function (l) {
        return '<tr><td>' + l.a + ' <span class="red">&#8644;</span> ' + l.b + '</td><td class="role' + (l.strong ? " core" : "") + '">' + (l.strong ? "Strong" : "Weaker") + '</td>' +
          '<td><p class="lt">' + l.text + '</p><span class="chips">' + l.ev.map(function (name) {
            var ei = EVIDENCE.findIndex(function (e) { return e.name === name; });
            return ei > -1 ? chip("e", ei) : "";
          }).join("") + '</span></td>' +
          '<td><span class="pg">' + l.pages.map(function (n) { return '<a href="' + pageHref(PAGES[n - 1]) + '" title="' + PAGES[n - 1].q + '">' + n + '</a>'; }).join("") + '</span></td></tr>';
      }).join("") + '</tbody>';
      $$(".chip", links).forEach(function (b) {
        b.addEventListener("click", function () {
          auto = false; select("e", +b.getAttribute("data-i"));
          $("#loop-svg").scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "center" });
        });
      });
    }

    select("p", 0);
    setInterval(function () { if (auto && !document.hidden) select("p", (sel.t === "p" ? sel.i + 1 : 0) % N); }, 7000);
  }

  /* ---------- home: pinned scroll story ---------- */
  var story = $("#story");
  if (story) {
    var steps = $$(".step", story), S = steps.length, bg = $("#story-bg"), ring = $("#story-ring");
    var imgs = steps.map(function (s) {
      var im = h("img", { src: img(IMG[s.getAttribute("data-img")], 1600, 1000), alt: "", loading: "lazy", decoding: "async" });
      bg.appendChild(im); return im;
    });
    // ring that draws itself
    var RC = 200, RR = 150, CIRC = 2 * Math.PI * RR, rs = "";
    rs += '<circle class="sr-track" cx="200" cy="200" r="' + RR + '"/>';
    rs += '<circle class="sr-draw" id="sr-draw" cx="200" cy="200" r="' + RR + '" transform="rotate(-90 200 200)" stroke-dasharray="' + CIRC.toFixed(1) + '" stroke-dashoffset="' + CIRC.toFixed(1) + '"/>';
    for (var k = 0; k < 5; k++) {
      var a = (-90 + k * 72) * Math.PI / 180, x = RC + Math.cos(a) * RR, y = RC + Math.sin(a) * RR;
      rs += '<g class="sr-node" data-k="' + k + '"><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="17"/><text x="' + x.toFixed(1) + '" y="' + (y + 4.5).toFixed(1) + '">' + pad(k + 1) + '</text></g>';
    }
    rs += '<circle class="sr-dot" id="sr-dot" r="6" cx="200" cy="50"/>';
    rs += '<text class="sr-big" id="sr-big" x="200" y="222">00</text>';
    ring.innerHTML = rs;
    var draw = $("#sr-draw", ring), dot = $("#sr-dot", ring), big = $("#sr-big", ring), nodes = $$(".sr-node", ring), counter = $("#story-n");

    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    var lastP = -1;
    function update() {
      var r = story.getBoundingClientRect(), vh = window.innerHeight;
      var p = clamp(-r.top / (r.height - vh), 0, 1);
      if (p === lastP && (p === 0 || p === 1)) return;
      lastP = p;
      var pos = p * (S - 1), cur = Math.round(pos);
      steps.forEach(function (s, i) {
        var d = pos - i, ad = Math.abs(d);
        var o = clamp(1 - (ad - .18) / .3, 0, 1);
        s.style.opacity = o.toFixed(3);
        s.style.transform = "translateY(calc(-50% + " + (-d * 70).toFixed(1) + "px)) scale(" + (1 - Math.min(ad, 1) * .04).toFixed(3) + ")";
        s.style.visibility = o > 0 ? "visible" : "hidden";
        var io = clamp(1.15 - ad * 1.3, 0, 1);
        imgs[i].style.opacity = io.toFixed(3);
        imgs[i].style.transform = "scale(" + (1.14 - io * .1 + p * .02).toFixed(3) + ")";
      });
      // ring: draws from step 1 to step 6
      var rp = clamp((pos - .5) / (S - 1.5), 0, 1);
      draw.setAttribute("stroke-dashoffset", (CIRC * (1 - rp)).toFixed(1));
      var ang = (-90 + rp * 360) * Math.PI / 180;
      dot.setAttribute("cx", (200 + Math.cos(ang) * RR).toFixed(1));
      dot.setAttribute("cy", (200 + Math.sin(ang) * RR).toFixed(1));
      nodes.forEach(function (n, k) { n.classList.toggle("lit", pos >= k + .6); n.classList.toggle("now", cur === k + 1); });
      storyCur = cur;
      var label = cur === 0 ? CUR[ci] : cur === S - 1 ? "⇄" : pad(cur);
      big.textContent = label;
      counter.textContent = pad(cur);
    }

    // On the opening step the money in the centre of the ring changes currency,
    // one at a time: the currencies of the cases, the EU and the reference model.
    var CUR = ["$", "€", "Ft", "zł", "din", "₼", "₽", "£"], ci = 0, storyCur = 0;
    if (!REDUCED) setInterval(function () {
      if (storyCur !== 0 || document.hidden) return;
      ci = (ci + 1) % CUR.length;
      big.classList.remove("flip"); void big.getBBox();
      big.textContent = CUR[ci];
      big.classList.add("flip");
    }, 2200);

    // hero shrinks back into the console as the story starts
    var heroEl = $(".hero"), wallEl = $("#wall"), copy = $(".hero .hero-copy");
    function heroOut() {
      var vh = window.innerHeight, hp = clamp(window.scrollY / vh, 0, 1);
      if (hp >= 1 && heroEl._done) return;
      heroEl._done = hp >= 1;
      wallEl.style.transform = "scale(" + (1 - hp * .1).toFixed(4) + ")";
      wallEl.style.opacity = (1 - hp * .7).toFixed(3);
      copy.style.transform = "translateY(" + (-hp * 90).toFixed(1) + "px)";
      copy.style.opacity = clamp(1 - hp * 1.5, 0, 1).toFixed(3);
    }

    var ticking = false;
    function onS() {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () { ticking = false; update(); if (wallEl) heroOut(); });
    }
    window.addEventListener("scroll", onS, { passive: true });
    window.addEventListener("resize", onS);
    update();
  }

  /* ---------- home: cases ---------- */
  var cases = $("#cases");
  if (cases) {
    var CASES = [
      ["Hungary", "Core", [1, 2, 3, 4, 5]], ["Poland", "Paired case", [1, 2]], ["Serbia", "Paired case", [4]],
      ["Azerbaijan", "Paired case", [3]], ["EU", "Receiving end", [5]], ["Russia", "Reference model", []]
    ];
    cases.innerHTML = '<thead><tr><th>Case</th><th>Role</th><th>Pages</th></tr></thead><tbody>' + CASES.map(function (c) {
      return '<tr><td>' + c[0] + '</td><td class="role' + (c[1] === "Core" ? " core" : "") + '">' + c[1] + '</td><td><span class="pg">' +
        (c[2].length ? c[2].map(function (n) { return '<a href="' + pageHref(PAGES[n - 1]) + '" title="' + PAGES[n - 1].q + '">' + n + '</a>'; }).join("") : '<span class="dim">&mdash;</span>') +
        '</span></td></tr>';
    }).join("") + '</tbody>';
  }

  /* ---------- home: quiz ---------- */
  var quiz = $("#qpanel");
  if (quiz) {
    var QS = [
      { q: "The project argues that corruption and information control form a…",
        o: ["One-way chain", "Self-reinforcing loop", "Coincidence", "Purely foreign import"], a: 1,
        e: "Informal money pays for propaganda and surveillance, and that control protects the money." },
      { q: "Every case on this site must show an informal practice. Which of these counts?",
        o: ["A criminal conviction", "A leaked memo", "A hidden payment, a favour, or selective law enforcement", "Coverage on state TV"], a: 2,
        e: "That is the analytical test. Cases where none can be shown are dropped." },
      { q: "Baez-Camargo and Ledeneva's three modalities of informal governance are co-optation, control and…",
        o: ["Coercion", "Capture", "Clientelism", "Camouflage"], a: 3,
        e: "Co-optation, control and camouflage (Baez-Camargo & Ledeneva 2017) frame every page." },
      { q: "'Caviar diplomacy' (2012) describes how which country silenced the Council of Europe?",
        o: ["Azerbaijan", "Hungary", "Serbia", "Poland"], a: 0,
        e: "From the European Stability Initiative's 2012 report. It is the start of the project's period." },
      { q: "Which spyware led Poland to charge its former intelligence chiefs?",
        o: ["Predator", "Pegasus", "FinFisher", "Candiru"], a: 1,
        e: "Israel's Pegasus. See page 01, Who buys the tools." },
      { q: "Which EU body did Hungary stay outside until August 2026, leaving fraud with EU money to its own prosecutors?",
        o: ["OLAF", "The European Public Prosecutor's Office", "Europol", "The Court of Auditors"], a: 1,
        e: "The EPPO. Hungary joined in August 2026, after the change of government. See page 05, Who gets bought abroad." },
      { q: "Which country is used as the reference model rather than a core case?",
        o: ["Poland", "Russia", "Serbia", "Azerbaijan"], a: 1,
        e: "Russia is the reference model; Hungary is the primary case on every page, paired with Poland, Serbia, Azerbaijan and the EU." }
    ];
    var qi = 0, score = 0, log = [];
    function ticksHtml() { return QS.map(function (_, i) { return '<i class="' + (log[i] === true ? "ok" : log[i] === false ? "no" : i === qi ? "cur" : "") + '"></i>'; }).join(""); }
    function renderQ() {
      var Q = QS[qi];
      quiz.innerHTML =
        '<div class="qbar"><span>Question ' + pad(qi + 1) + ' / ' + pad(QS.length) + '</span><span class="qticks">' + ticksHtml() + '</span></div>' +
        '<p class="qtext">' + Q.q + '</p>' +
        '<ul class="qopts">' + Q.o.map(function (o, i) { return '<li><button data-i="' + i + '"><span class="k">' + "ABCD"[i] + '</span><span>' + o + '</span><span class="m"></span></button></li>'; }).join("") + '</ul>' +
        '<div class="qfeed" aria-live="polite"></div>' +
        '<div class="qnav"><button disabled>' + (qi === QS.length - 1 ? "See result" : "Next question") + ' &rarr;</button></div>';
      $$(".qopts button", quiz).forEach(function (b) {
        b.addEventListener("click", function () {
          var pick = +b.getAttribute("data-i"), ok = pick === Q.a;
          log[qi] = ok; if (ok) score++;
          $$(".qopts button", quiz).forEach(function (x, i) {
            x.disabled = true;
            if (i === Q.a) { x.classList.add("right"); $(".m", x).textContent = "Correct"; }
            else if (i === pick) { x.classList.add("wrong"); $(".m", x).textContent = "No"; }
          });
          $(".qfeed", quiz).innerHTML = "<b>" + (ok ? "Logged." : "Not quite.") + "</b> " + Q.e;
          $(".qticks", quiz).innerHTML = ticksHtml();
          var n = $(".qnav button", quiz); n.disabled = false; n.focus({ preventScroll: true });
        });
      });
      $(".qnav button", quiz).addEventListener("click", function () { qi++; qi < QS.length ? renderQ() : result(); });
    }
    function result() {
      var v = score === QS.length ? ["Cleared", "Full marks. You read the file."]
        : score >= 5 ? ["Under review", "Most of the loop is mapped. Reopen a page or two."]
        : score >= 3 ? ["Flagged", "Some links in the loop are missing. Start with the About page."]
        : ["File opened", "A good reason to read the five pages."];
      quiz.innerHTML =
        '<div class="qbar"><span>Debrief</span><span class="qticks">' + ticksHtml() + '</span></div>' +
        '<div class="qresult"><div class="score">' + score + '<small> / ' + QS.length + '</small></div>' +
        '<div class="verdict">Status: ' + v[0] + '</div><p>' + v[1] + '</p></div>' +
        '<div class="qnav" style="justify-content:space-between"><a class="textlink" href="#pages">Back to the pages</a><button>Retake &#8635;</button></div>';
      $(".qnav button", quiz).addEventListener("click", function () { qi = 0; score = 0; log = []; renderQ(); });
    }
    renderQ();
  }

  /* ---------- topic page ---------- */
  var pid = document.body.getAttribute("data-page");
  if (pid) {
    var pi = PAGES.findIndex(function (p) { return p.id === pid; }), P = PAGES[pi];
    var ph = $("#p-hero");
    var f = feed({ img: P.img, cam: P.cam + " · " + P.coords, loc: P.loc, w: 1800, h: 1100, full: true });
    ph.appendChild(f);
    ph.appendChild(h("div", { class: "hero-scrim" }));
    ph.appendChild(h("div", { class: "hero-copy" },
      '<div class="wrap"><div class="label"><b>Page ' + pad(pi + 1) + '</b><span>of 05</span>' + (P.status ? '<span>&middot; ' + P.status + '</span>' : '') + '<span>&middot; By ' + P.author + '</span></div>' +
      '<h1><span class="q">' + P.q + '</span>' + P.title + '</h1></div>'));
    // tracking box on the page hero too
    var tb = $(".track", f);
    if (!REDUCED) setInterval(function () {
      tb.style.left = (12 + Math.random() * 60) + "%"; tb.style.top = (18 + Math.random() * 28) + "%";
      tb.style.width = (8 + Math.random() * 10) + "%"; tb.style.height = (14 + Math.random() * 12) + "%";
      tb.setAttribute("data-l", "ID " + pad((Math.random() * 9999) | 0, 4) + " · MATCH " + (61 + ((Math.random() * 38) | 0)) + "%");
      tb.classList.add("on"); setTimeout(function () { tb.classList.remove("on"); }, 1600);
    }, 2600);

    $("#p-meta").innerHTML =
      '<dl><dt>Cases</dt><dd>' + P.countries + '</dd><dt>Focus</dt><dd>' + P.focus + '</dd><dt>Level</dt><dd>' + P.level + '</dd>' +
      '<dt>Author</dt><dd>' + P.author + '</dd>' + (P.status ? '<dt>Status</dt><dd class="st">' + P.status + '</dd>' : '') + '</dl>' +
      '<div class="pager" aria-label="Pages">' + PAGES.map(function (p, i) { return '<a href="' + pageHref(p) + '" title="' + pad(i + 1) + " " + p.q + '"' + (i === pi ? ' aria-current="page"' : "") + '></a>'; }).join("") + '</div>';

    // "On this page": section links in the sidebar of a finished essay (pages with data-essay)
    var essay = $(".article[data-essay]");
    var heads = essay ? $$("h2", essay).filter(function (el) {
      return el.parentNode === essay && !/^\s*the question\b/i.test(el.textContent);
    }) : [];
    if (heads.length > 1) {
      var used = {};
      var toc = h("nav", { class: "toc", "aria-label": "On this page" },
        '<div class="label">On this page</div><ol>' + heads.map(function (el, i) {
          var id = el.id || slug(el.textContent);
          while (used[id]) id += "-" + (i + 1);
          used[id] = true; el.id = id;
          return '<li><a href="#' + id + '">' + el.textContent.replace(/&/g, "&amp;").replace(/</g, "&lt;") + '</a></li>';
        }).join("") + '</ol>');
      $("#p-meta").appendChild(toc);
      if ("IntersectionObserver" in window) {
        var links = $$("a", toc);
        var spy = new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            if (!e.isIntersecting) return;
            links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); });
          });
        }, { rootMargin: "-15% 0px -75% 0px" });
        heads.forEach(function (el) { spy.observe(el); });
      }
    }

    var prev = PAGES[pi - 1], next = PAGES[pi + 1];
    $("#p-next").innerHTML =
      (prev ? '<a href="' + pageHref(prev) + '"><div class="label">&larr; Page ' + pad(pi) + '</div><h3>' + prev.q + '</h3></a>' : '<a href="' + ROOT + 'index.html#loop"><div class="label">&larr; Back</div><h3>The loop</h3></a>') +
      (next ? '<a href="' + pageHref(next) + '"><div class="label">Page ' + pad(pi + 2) + ' &rarr;</div><h3>' + next.q + '</h3></a>' : '<a href="' + ROOT + 'index.html#quiz"><div class="label">Finish &rarr;</div><h3>Take the quiz</h3></a>');
  }

  /* ---------- embedded figures ---------- */
  // A figure is a self-contained HTML file shown in a frame (iframe.fig-frame), so its own styles and
  // scripts cannot collide with the page's. The file itself is left as its author made it. Here the frame
  // is sized to its content, switched to its dark theme and given the site's fonts and background, and a
  // side drawer inside it (if it has one with id "drawer") is kept within the visible part of the window.
  // the figure's own mark colours (#1f5f8b light, #7fb3e0 dark) are drawn before the frame is themed
  var FIG_INK = "#d9d4c8", FIG_OLD = ["#1f5f8b", "#7fb3e0"];
  $$("iframe.fig-frame").forEach(function (frame) {
    function setup() {
      var doc;
      try { doc = frame.contentDocument; } catch (e) { return; }
      if (!doc || !doc.body || !doc.head || doc.documentElement.getAttribute("data-ig")) return;
      var root = doc.documentElement;
      root.setAttribute("data-ig", "1");
      root.setAttribute("data-theme", "dark");
      var fonts = doc.createElement("link");
      fonts.rel = "stylesheet";
      fonts.href = "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=Newsreader:opsz,wght@6..72,400&display=swap";
      doc.head.appendChild(fonts);
      var st = doc.createElement("style");
      st.textContent =
        ':root[data-theme="dark"]{--bg:#0b0b0a;--panel:#111110;--fg:#ece9e2;--mute:#b3afa5;--line:rgba(236,233,226,.16);--rule:rgba(236,233,226,.5);--doc:#e5484d;' +
        '--font:"IBM Plex Sans",system-ui,-apple-system,sans-serif;--disp:"IBM Plex Sans",system-ui,sans-serif}' +
        'html{overflow:hidden}html,body{background:transparent!important}body{margin:0;padding:2px 0 8px!important}' +
        '#fig{background:transparent!important}' +
        '#fig h2.ttl{font:400 30px/1.15 "Newsreader","Iowan Old Style",Georgia,serif!important;letter-spacing:-.01em}' +
        // data marks in the site's bone colour; red stays for labels and the title rule
        ':root[data-theme="dark"]{--fc:' + FIG_INK + ';--ev:' + FIG_INK + ';--accent:#e5484d}' +
        '#fig .bseg.change{color:#0b0b0a!important}';
      doc.head.appendChild(st);
      // marks the figure already drew (before the theme above existed) still carry its own blues: recolour them
      Array.prototype.forEach.call(doc.querySelectorAll("svg [fill], svg [stroke]"), function (n) {
        ["fill", "stroke"].forEach(function (a) {
          var v = (n.getAttribute(a) || "").toLowerCase();
          if (FIG_OLD.indexOf(v) > -1) n.setAttribute(a, FIG_INK);
        });
      });

      var drawer = doc.getElementById("drawer");
      function fit() {
        var hgt = Math.ceil(doc.body.getBoundingClientRect().height);
        if (hgt > 50) frame.style.height = hgt + "px";
        place();
      }
      // the drawer is fixed to the frame, which is as tall as the whole figure: keep it where the reader is looking
      function place() {
        if (!drawer) return;
        var r = frame.getBoundingClientRect(), head = 58;
        var visTop = Math.max(0, head - r.top), visBottom = Math.min(r.height, window.innerHeight - r.top);
        if (visBottom - visTop < 120) return;
        drawer.style.top = visTop + "px";
        drawer.style.bottom = "auto";
        drawer.style.height = (visBottom - visTop) + "px";
      }
      if ("ResizeObserver" in window) new ResizeObserver(fit).observe(doc.body);
      Array.prototype.forEach.call(doc.querySelectorAll("details"), function (d) { d.addEventListener("toggle", fit); });
      window.addEventListener("resize", fit);
      window.addEventListener("scroll", place, { passive: true });
      if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(fit);
      fit();
      frame.classList.add("ready");
    }
    frame.addEventListener("load", setup);
    if (frame.contentDocument && frame.contentDocument.readyState === "complete") setup();
  });

  /* ---------- word count for finished essays ---------- */
  // Counts the essay text only: section headings and paragraphs. Leaves out the draft notice,
  // the brief's question, everything from the References (or Further reading) heading on, placeholder slots and the photo credit.
  $$(".article[data-essay]").forEach(function (art) {
    var words = 0, skip = false;
    Array.prototype.forEach.call(art.children, function (el) {
      if (el.tagName === "H2") skip = skip || /^\s*(references|further reading)\b/i.test(el.textContent);
      if (skip || el.matches(".notice, .lede, .refs, .slot, .credit, .wc, .fig")) return;
      if (el.tagName === "H2" && /^\s*the question\b/i.test(el.textContent)) return;
      words += el.textContent.split(/\s+/).filter(function (w) { return /[A-Za-z0-9\u00C0-\u024F]/.test(w); }).length;
    });
    var credit = $(".credit", art);
    var line = h("p", { class: "wc" }, '<b>Word count</b> ' + words.toLocaleString("en-GB") + ' <span>essay text only, excluding references</span>');
    credit ? art.insertBefore(line, credit) : art.appendChild(line);
  });

  /* ---------- pause looping SVG/CSS animations while off screen ---------- */
  if ("IntersectionObserver" in window) {
    $$("#loop, .p-hero").forEach(function (el) {
      new IntersectionObserver(function (es) { el.classList.toggle("paused", !es[0].isIntersecting); }).observe(el);
    });
  }

  /* ---------- reveal on scroll ---------- */
  if ("IntersectionObserver" in window && !REDUCED) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    $$(".rv").forEach(function (e, i) { e.style.transitionDelay = (e.closest("#index") ? (i % 5) * 60 : 0) + "ms"; io.observe(e); });
  } else {
    $$(".rv").forEach(function (e) { e.classList.add("in"); });
  }

  /* ---------- "Ask the site": FAQ and question box (assets/ask.js) ---------- */
  window.IG = { ROOT: ROOT, PAGES: PAGES, slug: slug };
  document.body.appendChild(h("script", { src: ROOT + "assets/ask.js" }));
})();
