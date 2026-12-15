/* Informal Governance: "Ask the site" helper.
   A question box with a short FAQ. It answers by finding the closest passage in the
   site's own pages and quoting it with a link to its section. For concepts it also
   holds prepared notes on Global Informality Project entries (assets/gip.json).
   Nothing is generated and nothing the reader types leaves the browser.
   Loaded by site.js, which passes ROOT, PAGES and slug() in window.IG.
   To edit the FAQ, change the FAQ list below. */

(function () {
  "use strict";

  var IG = window.IG || {};
  var ROOT = IG.ROOT || "";
  var PAGES = IG.PAGES || [];
  var slug = IG.slug || function (t) { return String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); };
  if (!PAGES.length) return;

  function pad(n) { n = String(n); return n.length < 2 ? "0" + n : n; }
  function pageHref(i, hash) { return ROOT + "pages/" + PAGES[i].id + ".html" + (hash ? "#" + hash : ""); }
  function pageName(i) { return "Page " + pad(i + 1) + ", " + PAGES[i].q; }
  function pageIndex(id) { for (var i = 0; i < PAGES.length; i++) if (PAGES[i].id === id) return i; return -1; }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* ---------- FAQ: short answers taken from the pages, each with a link to its source ---------- */
  var P1 = pageIndex("who-buys-the-tools"), P2 = pageIndex("who-gets-watched"), P3 = pageIndex("who-gets-jailed"), P5 = pageIndex("who-gets-bought-abroad");
  var FAQ = [
    { q: "What is this project arguing?",
      a: "That corruption and information control form a self-reinforcing loop. Informal money pays for propaganda and surveillance, and that control protects the money. Each of the five pages tests one link in the loop, with Hungary as the primary case.",
      href: ROOT + "about.html", src: "About the project", k: "argument thesis claim loop about project" },
    { q: "What counts as an informal practice here?",
      a: "Every case must show a hidden payment, a favour, or selective law enforcement. Cases where none can be shown are dropped.",
      href: ROOT + "about.html", src: "About the project", k: "analytical test criteria" },
    { q: "Which countries does the site cover?",
      a: "Hungary is the primary case on every page. It is paired with Poland on acquisition and surveillance, Serbia on resistance, Azerbaijan on the courts, and the EU itself on the money from abroad. Russia is the reference model.",
      href: ROOT + "about.html", src: "About the project", k: "cases covered where" },
    { q: "How did Hungary and Poland pay for Pegasus?",
      a: "Both bought it through domestic commercial intermediaries. Hungary paid approximately €6 million through Communication Technologies Ltd. In Poland, PLN 25 million came from the Justice Fund, which was originally established to assist victims of crime.",
      page: P1, k: "cost price spyware bought" },
    { q: "Why are watchdogs put under surveillance?",
      a: "Because knowing what investigators know protects those in power. Surveillance lets governing elites recover the informational advantage that accountability erodes. In March 2026 a recording of the Hungarian journalist Szabolcs Panyi talking to a confidential source appeared in the pro-Fidesz newspaper Mandiner. Three days later the government accused him of espionage, which he denies.",
      page: P2, head: "Why watchdogs are being watched", k: "journalists spied monitored targets Panyi kompromat reason" },
    { q: "Does surveillance silence journalists?",
      a: "Mostly not. In testimony from 26 journalists, civil society actors and lawyers in Hungary and Poland, psychological responses appear in 21 accounts, while explicit restrictions on speech and investigation are far less frequent. The work continues but is impeded, largely because sources grow afraid. The watchdog retains its voice but loses some of its bite.",
      page: P2, head: "Effect on watchdogs", k: "chilling effect self-censorship sources testimony figure impact" },
    { q: "Did Hungary jail its critics?",
      a: "Almost none of them. The law was still used as a weapon: it investigated, charged and smeared people who threatened the network around Viktor Orbán, and it looked away from those inside it.",
      page: P3, head: "Almost nobody", k: "journalists opponents prison" },
    { q: "What does control mean on this site?",
      a: "Baez-Camargo and Ledeneva (2017, p. 53) describe control as the practice that keeps a power network disciplined. On Page 03 it means using the law against people who threaten the network and looking away from those inside it.",
      page: P3, head: "Almost nobody", k: "definition define meaning concept" },
    { q: "What happened to the Elios case?",
      a: "The EU's anti-fraud office, OLAF, examined 35 street-lighting projects worth €43.7 million (about US$50 million) and found an organised fraud mechanism in 17. Hungarian police closed the case in November 2018, saying there was no crime. The chief prosecutor reopened it on 3 December 2026.",
      page: P3, head: "Hungary: where it did not look", k: "OLAF street lighting Tiborcz fraud reopened" },
    { q: "How does Azerbaijan differ from Hungary?",
      a: "Azerbaijan uses the loud form of control: journalists receive long prison sentences, such as 12 to 15 years in the Toplum TV case. Hungary's courts kept some independence and EU law applied. Azerbaijan has neither restraint.",
      page: P3, head: "Azerbaijan: the same practice without limits", k: "compare comparison difference" },
    { q: "What is strategic corruption?",
      a: "Zelikow et al. (2020) describe it as graft used as foreign policy: one state uses bribes, favours or preferential deals to sway another's decisions. Page 05 applies two tests: each case must cross a border in pursuit of a state aim and show an informal practice. Orbán's Hungary was a target, but also a trader.",
      page: P5, head: "A market in favours", k: "definition define meaning foreign policy bribes abroad Zelikow" },
    { q: "Did the EU trade frozen funds for Hungary's veto?",
      a: "Officially, no. On 13 December 2023 the Commission released €10.2 billion, saying Hungary's judicial reforms met its conditions. The next day Orbán left the room so that the other leaders could open Ukraine's accession talks without him. Officially, the money rewarded reforms. The timing suggested a trade.",
      page: P5, head: "Brussels: funds and vetoes", k: "Brussels Commission Ukraine accession blackmail release billion conditionality" },
    { q: "What was the Safarov transfer?",
      a: "In August 2012 Hungary sent Ramil Safarov, an Azerbaijani officer serving life for killing an Armenian officer in Budapest, back to Azerbaijan, where he was pardoned on arrival. Six weeks earlier a Laundromat shell company had begun payments of over $9 million to an offshore firm with accounts in Budapest. Nothing shows that a Hungarian official was paid, and the government denied any link.",
      page: P5, head: "Baku: the Safarov transfer", k: "Azerbaijan Laundromat Armenia pardon Velasco payments Baku" },
    { q: "Which pages are finished?", dynamic: "status", k: "written draft ready status" },
    { q: "Who wrote this site?", dynamic: "authors", href: ROOT + "about.html", src: "About the project", k: "author students group contributors made" },
    { q: "Where do the sources come from?",
      a: "Open sources only: international and regional press, investigative archives such as OCCRP, Forbidden Stories and Direkt36, comparative indicators from Freedom House, RSF and Transparency International, and the Global Encyclopaedia of Informality for concepts. Each finished page ends with its own reference list.",
      href: ROOT + "about.html", src: "About the project", k: "references evidence data" },
    { q: "What is the Global Informality Project?", viaSearch: true }
  ].filter(function (f) { return f.page === undefined || f.page >= 0; });

  FAQ.forEach(function (f) {
    if (f.page !== undefined) {
      f.href = pageHref(f.page, f.head ? slug(f.head) : "");
      f.src = pageName(f.page) + (f.head ? " · " + f.head : "");
    }
  });

  function statusAnswer() {
    var done = [], draft = [];
    PAGES.forEach(function (p, i) { (p.status ? draft : done).push(pad(i + 1) + " (" + p.q + ")"); });
    function list(a) { return a.length > 1 ? a.slice(0, -1).join(", ") + " and " + a[a.length - 1] : a[0]; }
    var s = "";
    if (done.length) s += (done.length > 1 ? "Pages " : "Page ") + list(done) + (done.length > 1 ? " are" : " is") + " written. ";
    if (draft.length) s += (draft.length > 1 ? "Pages " : "Page ") + list(draft) + (draft.length > 1 ? " are" : " is") + " still in draft, so only the outline is online.";
    return s.trim();
  }

  function authorsAnswer() {
    return "It is a group research project for SESS0002 Governance and Corruption at the UCL School of Slavonic and East European Studies. " +
      PAGES.map(function (p, i) { return "Page " + pad(i + 1) + " is by " + p.author; }).join(", ") + ".";
  }
  function dynamicAnswer(f) { return f.dynamic === "status" ? statusAnswer() : f.dynamic === "authors" ? authorsAnswer() : f.a; }

  /* ---------- text handling ---------- */
  var STOP = {};
  ("a an the and or but if of in on at to for from by with without about into over under between through during before after as than then so " +
   "is are was were be been being am do does did done has have had having can could should would may might must will shall " +
   "i me my we our us you your he she it its they them their this that these those there here " +
   "what which who whom whose when where why how " +
   "not no nor only also very more most much many any some such own same other each every all both few " +
   "tell explain describe give show say said mean means meant please thanks thank " +
   "get gets got happen happens happened thing things page pages site website").split(" ").forEach(function (w) { STOP[w] = 1; });

  var ALIAS = {
    hungarian: "hungary", hungarians: "hungary", azerbaijani: "azerbaijan", azeri: "azerbaijan", polish: "poland", serbian: "serbia",
    russian: "russia", european: "eu", europe: "eu",
    prison: "jail", imprison: "jail", imprisoned: "jail", imprisonment: "jail", jailed: "jail", sentenced: "jail", sentences: "jail", sentence: "jail",
    hide: "camouflage", hid: "camouflage", hidden: "camouflage", conceal: "camouflage", concealed: "camouflage", concealing: "camouflage", disguise: "camouflage",
    camouflaging: "camouflage", camouflaged: "camouflage", write: "author", accountable: "accountability", held: "hold",
    bought: "buy", buying: "buy", purchase: "buy", purchased: "buy", purchasing: "buy", acquired: "buy", acquire: "buy", acquisition: "buy",
    paid: "pay", payment: "pay", payments: "pay", paying: "pay", cost: "pay", costs: "pay", price: "pay",
    found: "find", finding: "find", corruption: "corrupt", prosecutors: "prosecutor", prosecution: "prosecutor", prosecuted: "prosecutor", prosecute: "prosecutor",
    journalists: "journalist", reporters: "journalist", reporter: "journalist", press: "journalist", media: "journalist",
    spo: "sovereignty", critics: "critic", opponents: "critic", opponent: "critic", opposition: "critic",
    courts: "court", judges: "court", judge: "court", judiciary: "court", judicial: "court", legal: "law", laws: "law",
    reopened: "reopen", closed: "close", investigated: "investigate", investigation: "investigate", investigations: "investigate",
    surveillance: "surveil", watched: "surveil", spied: "surveil", spying: "surveil", spy: "surveil",
    money: "fund", funds: "fund", funding: "fund", funded: "fund", financing: "fund", financed: "fund", finance: "fund",
    sources: "source", references: "source", countries: "country", cases: "case", argument: "argue", arguing: "argue", argues: "argue",
    authors: "author", wrote: "author", writes: "author", contributors: "author", finished: "written", complete: "written", completed: "written", done: "written"
  };

  function stem(w) {
    if (ALIAS[w]) return ALIAS[w];
    var s = w;
    if (s.length > 4 && /ies$/.test(s)) s = s.slice(0, -3) + "y";
    else if (s.length > 3 && /s$/.test(s) && !/(ss|us|is)$/.test(s)) s = s.slice(0, -1);
    else if (s.length > 5 && /ing$/.test(s)) s = s.slice(0, -3);
    else if (s.length > 4 && /ed$/.test(s)) s = s.slice(0, -2);
    return ALIAS[s] || s;
  }
  function fold(t) {
    t = String(t).toLowerCase();
    if (t.normalize) t = t.normalize("NFD").replace(/[̀-ͯ]/g, "");
    return t.replace(/ş/g, "s").replace(/ı/g, "i");
  }
  function tokens(t) {
    return fold(t).replace(/[^a-z0-9]+/g, " ").split(" ").filter(function (w) {
      return w.length > 1 && !STOP[w];
    }).map(stem).filter(function (w) { return !STOP[w]; });
  }
  function clean(t) { return String(t).replace(/\s+/g, " ").trim(); }
  function sentences(t) {
    return t.replace(/([.!?][”"’)]*)\s+(?=[A-ZÀ-ž“‘"(])/g, "$1\u0001").split("\u0001");
  }

  /* ---------- the passages the helper can quote ---------- */
  var DOCS = [], DF = {}, AVG = 1, ready = null;

  function addDoc(d) {
    d.tok = tokens(d.text).concat(tokens(d.boost || ""));
    if (d.kind === "faq" || d.kind === "meta" || d.kind === "gip") d.tok = d.tok.concat(tokens(d.boost || ""));
    d.tf = {};
    d.tok.forEach(function (w) { d.tf[w] = (d.tf[w] || 0) + 1; });
    DOCS.push(d);
  }

  function readPage(i, doc) {
    var art = doc.querySelector(".article");
    if (!art) return;
    var p = PAGES[i];
    if (!art.hasAttribute("data-essay")) {
      addDoc({ kind: "draft", page: i, text: p.q + ". " + p.title + ". " + p.line + " " + p.focus + ". " + p.countries, boost: p.q + " " + p.title });
      return;
    }
    var head = "", headId = "", stop = false;
    Array.prototype.forEach.call(art.children, function (c) {
      if (stop) return;
      if (c.tagName === "H2") {
        head = clean(c.textContent);
        if (/^references\b/i.test(head)) { stop = true; return; }
        if (/^the question\b/i.test(head)) { head = ""; headId = ""; } else headId = slug(head);
        return;
      }
      if (c.tagName !== "P" || /\b(credit|wc|notice|method)\b/.test(c.className)) return;
      var text = clean(c.textContent);
      if (!text) return;
      addDoc({ kind: "essay", page: i, head: head, headId: headId, text: text, boost: head + " " + p.q + " " + p.title,
               lede: /\blede\b/.test(c.className) });
    });
  }

  function readAbout(doc) {
    Array.prototype.forEach.call(doc.querySelectorAll("dl.facts > div"), function (row) {
      var dt = row.querySelector("dt"), dd = row.querySelector("dd");
      if (dt && dd) addDoc({ kind: "about", head: clean(dt.textContent), text: clean(dd.textContent), boost: clean(dt.textContent) });
    });
  }

  function getDoc(url) {
    return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) { return new DOMParser().parseFromString(t, "text/html"); });
  }

  // Concept notes from the Global Informality Project (assets/gip.json): a short quoted phrase,
  // a summary written for this site, and a link to the entry on in-formality.com.
  var GIP = null;
  function shortName(t) { return t.replace(/\s*\([^)]*\)\s*$/, ""); }
  function readGip(data) {
    GIP = data;
    function add(e, cluster, general) {
      var name = shortName(e.t);
      addDoc({ kind: "gip", gip: e, cluster: cluster, general: general, text: e.s + " " + e.q + " " + (e.k || ""), boost: name + " " + (e.k || ""),
               // a question "names" the entry when it contains every word of one part of its title
               parts: name.split(/\s*[,\/]\s*|\s+and\s+/).map(tokens).filter(function (p) { return p.length; }) });
    }
    (data.about || []).forEach(function (e) { add(e, false, true); });
    (data.clusters || []).forEach(function (e) { add(e, true, false); });
    (data.entries || []).forEach(function (e) { add(e, false, false); });
  }
  function gipSearchLink(q) {
    // search for the subject of the question, not the whole sentence
    q = q.replace(/[?.!]+$/, "").replace(/^(what('s| is| are| was| does| do)|define|definition of|meaning of|explain|who (is|are))\s+((an?|the)\s+)?/i, "").replace(/\s+mean$/i, "") || q;
    return GIP && GIP.search ? { href: GIP.search + encodeURIComponent(q), label: "Search the Global Informality Project for “" + q + "”", ext: true } : null;
  }

  function build() {
    if (ready) return ready;
    FAQ.forEach(function (f) {
      if (!f.viaSearch) addDoc({ kind: "faq", faq: f, text: f.k || "", boost: f.q });
    });
    PAGES.forEach(function (p, i) {
      addDoc({ kind: "meta", page: i, text: "author wrote by " + p.author + ". " + p.q + ". " + p.title + ". " + p.countries, boost: p.author });
    });
    var jobs = PAGES.map(function (p, i) {
      return getDoc(pageHref(i)).then(function (d) { readPage(i, d); }).catch(function () {});
    });
    jobs.push(getDoc(ROOT + "about.html").then(readAbout).catch(function () {}));
    jobs.push(fetch(ROOT + "assets/gip.json").then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(readGip).catch(function () {}));
    ready = Promise.all(jobs).then(function () {
      var total = 0;
      DF = {};
      DOCS.forEach(function (d) {
        total += d.tok.length;
        Object.keys(d.tf).forEach(function (w) { DF[w] = (DF[w] || 0) + 1; });
      });
      AVG = total / Math.max(1, DOCS.length);
    });
    return ready;
  }

  function idf(w) {
    var n = DF[w] || 0;
    return Math.log(1 + (DOCS.length - n + 0.5) / (n + 0.5));
  }

  // BM25 over the passages. Returns the ranked hits plus the question words the site never uses.
  function search(q) {
    var seen = {}, terms = tokens(q).filter(function (w) { if (seen[w]) return false; seen[w] = 1; return true; });
    var known = terms.filter(function (w) { return DF[w]; });
    var missing = terms.filter(function (w) { return !DF[w]; });
    if (!known.length) return { hits: [], terms: terms, missing: missing };
    var maxIdf = Math.log(1 + (DOCS.length + 0.5) / 0.5), want = 0;
    terms.forEach(function (w) { want += DF[w] ? idf(w) : maxIdf; });
    var pn = /\bpage\s*0?([1-9])\b/.exec(fold(q)), onPage = pn ? +pn[1] - 1 : -1;
    var hits = DOCS.map(function (d) {
      var s = 0, got = 0;
      known.forEach(function (w) {
        var f = d.tf[w];
        if (!f) return;
        s += idf(w) * (f * 2.4) / (f + 1.4 * (0.4 + 0.6 * d.tok.length / AVG));
        got += idf(w);
      });
      if (d.lede) s *= 0.6;
      if (onPage > -1 && d.page === onPage) s *= 2.5;
      var named = false;
      if (d.kind === "gip") {
        named = d.parts.some(function (p) { return p.every(function (w) { return seen[w]; }); });
        // cluster names (Control, Camouflage, ...) are everyday words on these pages, so naming one earns no bonus
        s *= d.cluster ? (named ? 1 : 0.6) : (named ? 2 : 0.8);
      }
      return { d: d, score: s, cover: want ? got / want : 0, named: named };
    }).filter(function (h) { return h.score > 0; }).sort(function (a, b) { return b.score - a.score; });
    return { hits: hits, terms: terms, known: known, missing: missing };
  }

  // The run of up to three neighbouring sentences that best matches the question.
  function excerpt(d, known) {
    var ss = sentences(d.text);
    if (ss.length <= 3) return d.text;
    var sc = ss.map(function (s) {
      var t = tokens(s), v = 0;
      known.forEach(function (w) { if (t.indexOf(w) > -1) v += idf(w); });
      return v;
    });
    var best = 0, at = 0;
    for (var i = 0; i < ss.length; i++) {
      var v = sc[i] * 1.5 + (sc[i + 1] || 0) + (sc[i - 1] || 0);
      if (v > best) { best = v; at = i; }
    }
    var from = Math.max(0, Math.min(at - 1, ss.length - 3));
    if (at === 0) from = 0;
    return (from > 0 ? "… " : "") + ss.slice(from, from + 3).join(" ") + (from + 3 < ss.length ? " …" : "");
  }

  /* ---------- answers ---------- */
  function faqAnswer(f) {
    return { text: dynamicAnswer(f),
             links: [{ href: f.href || ROOT + "index.html#pages", label: f.src || "The five pages" }] };
  }

  function answer(q) {
    var raw = fold(q);
    if (/^\s*(hi|hello|hey|good (morning|afternoon|evening))\b/.test(raw) && tokens(q).length < 3) {
      return { text: "Hello. Ask about the project, its cases or its sources, or pick one of the questions below.", suggest: true };
    }
    if (/\b(are|r) (you|u)\b.*\b(ai|bot|robot|human|real|chatgpt|gpt|claude)\b|\bwho are you\b|\bwhat are you\b|\bhow do you work\b/.test(raw)) {
      return { text: "I am a search helper for this site. I answer by finding the closest passage in its pages and quoting it with a link. For concepts I also hold prepared notes on entries from the Global Informality Project. I do not write new text when you ask, and nothing you type leaves your browser." };
    }
    var r = search(q);
    var top = r.hits[0];
    var pn = /\bpage\s*0?([1-9])\b/.exec(raw);
    if (!top && pn && PAGES[+pn[1] - 1]) top = { d: { kind: "meta", page: +pn[1] - 1 }, score: 1, cover: 1 };
    if (top && top.d.kind === "faq" && top.cover < 0.6) {
      top = r.hits.filter(function (h) { return h.d.kind !== "faq" && h.cover >= 0.34; })[0] || top;
    }
    // "What is kompromat?" or a bare term: the encyclopaedia entry leads. Clusters (Control, Camouflage, ...) share
    // their names with words the pages use all the time, so they compete on score like any other passage.
    var namedHit = r.hits.filter(function (h) { return h.named; })[0];
    var nameSet = {};
    if (namedHit) namedHit.d.parts.forEach(function (p) { p.forEach(function (w) { nameSet[w] = 1; }); });
    var bare = (r.terms || []).length > 0 && r.terms.every(function (w) { return nameSet[w]; });
    var defining = bare || /^\s*(what('s| is| are| was| does| do)|define|definition|meaning|explain|who (is|are))\b/.test(raw);
    if (namedHit && !namedHit.d.cluster && defining) top = namedHit;
    // a question that only mentions a term ("Was kompromat used against ...?") is about the pages: they lead, the entry follows
    else if (top && top.d.kind === "gip" && top.named && !top.d.cluster) {
      top = r.hits.filter(function (h) { return h.d.kind !== "gip" && h.d.kind !== "faq" && h.cover >= 0.5; })[0] || top;
    }
    // where the site has its own short answer on a cluster's theme, that leads and the cluster is listed under it
    if (top && top.d.kind === "gip" && top.d.cluster) {
      top = r.hits.filter(function (h) { return h.d.kind === "faq" && h.cover >= 0.6; })[0] || top;
    }
    // an entry the question does not name has to match most of it, or the pages answer instead
    if (top && top.d.kind === "gip" && !top.named && top.cover < 0.5) {
      top = r.hits.filter(function (h) { return h.d.kind !== "gip" && h.d.kind !== "faq" && h.cover >= 0.34; })[0] || null;
    }
    if (!top || top.cover < 0.34) {
      var s = gipSearchLink(clean(q));
      return { text: "These pages do not cover that. The site is about the money behind digital authoritarianism in Hungary and its paired cases. One of these may be closer to what you need.",
               links: s && tokens(q).length ? [s] : [], suggest: true };
    }
    // flag names the site never uses (capitalised words after the first), so a near miss is not read as an answer about them
    var names = {};
    clean(q).split(" ").slice(1).forEach(function (w) {
      if (/^[A-ZÀ-Ž]/.test(w)) tokens(w).forEach(function (t) { names[t] = w.replace(/[^A-Za-zÀ-ž-]/g, ""); });
    });
    var absent = r.missing.filter(function (w) { return names[w]; }).map(function (w) { return names[w]; });
    var note = absent.length && top.d.kind !== "faq"
      ? "Nothing on this site mentions “" + absent.join("” or “") + "”. The closest passage is below."
      : "";
    var d = top.d, out;
    if (d.kind === "faq") out = faqAnswer(d.faq);
    else if (d.kind === "gip") out = gipAnswer(d);
    else if (d.kind === "meta") {
      var mp = PAGES[d.page];
      out = { text: pageName(d.page) + " (" + mp.title + ") is by " + mp.author + ". Cases: " + mp.countries + "." + (mp.status ? " It is still in draft." : ""),
              links: [{ href: pageHref(d.page), label: "Read " + pageName(d.page) }] };
    }
    else if (d.kind === "draft") {
      out = { text: pageName(d.page) + " will cover this, but it is still in draft. Its question: " + PAGES[d.page].line,
              links: [{ href: pageHref(d.page), label: pageName(d.page) + " (draft outline)" }] };
    } else if (d.kind === "about") {
      out = { from: "About the project · " + d.head, quote: excerpt(d, r.known), links: [{ href: ROOT + "about.html", label: "About the project" }] };
    } else {
      out = { from: pageName(d.page) + (d.head ? " · " + d.head : ""), quote: excerpt(d, r.known),
              links: [{ href: pageHref(d.page, d.headId), label: d.head ? "Read the section: " + d.head : "Read " + pageName(d.page) }] };
    }
    out.note = note;
    // up to two other sections that also match well
    var used = {};
    if (d.kind === "faq" && d.faq.page !== undefined) used[d.faq.page + "|" + (d.faq.head ? slug(d.faq.head) : "")] = 1;
    else used[(d.page === undefined ? d.kind : d.page) + "|" + (d.headId || d.head || "")] = 1;
    out.more = [];
    // sections of this site that use the term an encyclopaedia answer defines
    var nameWords = d.kind === "gip" && top.named && !d.general
      ? d.parts.filter(function (p) { return p.every(function (w) { return r.known.indexOf(w) > -1; }); })[0] : null;
    r.hits.forEach(function (h) {
      if (h === top || out.more.length >= 2 || h.d.kind !== "essay" || !h.d.headId) return;
      var usesTerm = nameWords && nameWords.every(function (w) { return h.d.tf[w]; });
      if (!usesTerm && h.score < top.score * 0.55) return;
      var key = h.d.page + "|" + h.d.headId;
      if (used[key]) return;
      used[key] = 1;
      out.more.push({ href: pageHref(h.d.page, h.d.headId), label: (usesTerm ? "On this site: " : "") + "Page " + pad(h.d.page + 1) + " · " + h.d.head });
    });
    // an encyclopaedia entry the question names, or one that matches nearly as well as the answer
    var extra = r.hits.filter(function (h) {
      return h !== top && h.d.kind === "gip" && (h.named || h.score >= top.score * 0.7);
    })[0];
    if (extra) out.more.push({ href: extra.d.gip.u, label: "Global Informality Project · " + extra.d.gip.t, ext: true });
    return out;
  }

  function gipAnswer(d) {
    var e = d.gip;
    return { from: "Global Informality Project · " + e.t, quote: "“" + e.q.replace(/[.]$/, "") + "”", sum: e.s,
             by: (e.by ? "Entry by " + e.by + ". " : "") + "The words in quotation marks are from the linked page. The summary was written for this site.",
             links: [{ href: e.u, label: "Read the entry on in-formality.com", ext: true }] };
  }

  /* ---------- interface ---------- */
  var btn = el("button", "ask-btn");
  btn.type = "button";
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "ask-panel");
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 12 Q12 2 23 12 Q12 22 1 12Z" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="12" r="3.6" fill="#e5484d"/></svg><span>Ask the site</span>';

  var panel = el("section", "ask");
  panel.id = "ask-panel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Ask the site");
  panel.innerHTML =
    '<header class="ask-head"><div class="label"><b>Ask the site</b><span>FAQ and search</span></div>' +
      '<button type="button" class="ask-x" aria-label="Close">Close</button></header>' +
    '<div class="ask-log" aria-live="polite"></div>' +
    '<form class="ask-form" autocomplete="off">' +
      '<input type="text" name="q" maxlength="200" placeholder="Type a question about the project" aria-label="Your question">' +
      '<button type="submit">Ask</button>' +
    '</form>' +
    '<p class="ask-note">Answers are passages from this site and prepared notes on Global Informality Project entries, not text generated when you ask. Nothing you type leaves your browser.</p>';

  document.body.appendChild(btn);
  document.body.appendChild(panel);

  var log = panel.querySelector(".ask-log");
  var form = panel.querySelector(".ask-form");
  var input = form.querySelector("input");

  function faqList(title) {
    var box = el("div", "ask-faq");
    box.appendChild(el("div", "label", title));
    var ul = el("ul");
    FAQ.forEach(function (f) {
      var li = el("li"), b = el("button", null, f.q);
      b.type = "button";
      b.addEventListener("click", function () { ask(f.q, f.viaSearch ? null : f); });
      li.appendChild(b);
      ul.appendChild(li);
    });
    box.appendChild(ul);
    return box;
  }

  // the encyclopaedia terms the helper holds a note on, as buttons that ask "What is X?"
  function conceptList() {
    var box = el("div", "ask-terms");
    box.appendChild(el("div", "label", "Concepts from the Global Informality Project"));
    var wrap = el("div", "ask-chips");
    (GIP.entries || []).forEach(function (e) {
      var name = shortName(e.t), b = el("button", null, name);
      b.type = "button";
      b.addEventListener("click", function () { ask("What is " + name + "?"); });
      wrap.appendChild(b);
    });
    box.appendChild(wrap);
    return box;
  }

  function linkRow(l, cls) {
    var a = el("a", cls, l.label + (l.ext ? " ↗" : " →"));
    a.href = l.href;
    if (l.ext) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }

  function show(q, a) {
    var item = el("div", "ask-item");
    item.appendChild(el("p", "ask-q", q));
    var body = el("div", "ask-a");
    if (a.note) body.appendChild(el("p", "ask-miss", a.note));
    if (a.text) body.appendChild(el("p", null, a.text));
    if (a.quote) {
      body.appendChild(el("div", "label", a.from));
      body.appendChild(el("blockquote", null, a.quote));
    }
    if (a.sum) body.appendChild(el("p", "ask-sum", a.sum));
    if (a.by) body.appendChild(el("p", "ask-by", a.by));
    (a.links || []).forEach(function (l) { body.appendChild(linkRow(l, "ask-src")); });
    if (a.more && a.more.length) {
      body.appendChild(el("div", "label ask-also", "Also relevant"));
      a.more.forEach(function (l) { body.appendChild(linkRow(l, "ask-src")); });
    }
    item.appendChild(body);
    if (a.suggest) item.appendChild(faqList("Questions the site can answer"));
    log.appendChild(item);
    log.scrollTop = item.offsetTop - 12;
  }

  function ask(q, faq) {
    q = clean(q);
    if (!q) return;
    var first = log.querySelector(".ask-intro");
    if (first) first.remove();
    if (faq) { show(q, faqAnswer(faq)); return; }
    build().then(function () { show(q, answer(q)); });
  }

  function open() {
    panel.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    document.body.classList.add("ask-open");
    if (!log.firstChild) {
      var intro = el("div", "ask-intro");
      intro.appendChild(el("p", null, "Pick a question, or type your own. The helper looks through the finished pages and shows the passage that answers it."));
      intro.appendChild(faqList("Frequently asked"));
      log.appendChild(intro);
      build().then(function () { if (intro.parentNode && GIP) intro.appendChild(conceptList()); });
    }
    build();
    if (window.matchMedia("(pointer: fine)").matches) input.focus();
  }
  function close() {
    panel.hidden = true;
    btn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("ask-open");
    btn.focus();
  }

  btn.addEventListener("click", function () { panel.hidden ? open() : close(); });
  panel.querySelector(".ask-x").addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) close(); });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = input.value;
    input.value = "";
    ask(q);
  });
  // a link to a section of the page that is already open should close the panel so the text is visible
  log.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a") : null;
    if (a && a.pathname === location.pathname && a.hash) close();
  });

  // for testing from the console: IG.ask("question") resolves to the answer object
  IG.ask = function (q) { return build().then(function () { return answer(q); }); };
})();
