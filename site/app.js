/* USSD Naija — searchable directory of Nigerian USSD codes.
   Static page, no backend, no keys. Data lives in data.js and every
   code was verified against official sources (see SOURCES.md). */
"use strict";
var H = window.UssdHelpers;
var IC = window.UssdIcons;

/* Hydrate static [data-icon] placeholders from the registry. */
document.querySelectorAll("[data-icon]").forEach(function (el) {
  el.innerHTML = IC.icon(el.dataset.icon, +(el.dataset.iconSize || 20), el.dataset.iconCls || "");
});
var DATA = window.UssdData.INSTITUTIONS;
var $ = function (id) { return document.getElementById(id); };
window.__ussd = { helpers: H, data: DATA };

var CAT_LABEL = { banks: "Bank", fintechs: "Fintech", networks: "Network", government: "Government" };
var CAT_ICON = { banks: "landmark", fintechs: "smartphone", networks: "signal", government: "govt" };
/* Brand-ish tile colours per institution id (initial tiles only — no logos copied). */
var TILE = {
  "gtbank": "#d9480f", "access-bank": "#e8590c", "firstbank": "#1b3a6b", "uba": "#c0272d",
  "zenith-bank": "#b02a30", "fidelity-bank": "#1d6f42", "fcmb": "#5b2d8e", "stanbic-ibtc": "#1f4e9c",
  "sterling-bank": "#8c1d40", "union-bank": "#0b6e99", "wema-bank": "#7b2d8b", "keystone-bank": "#0e7a4f",
  "polaris-bank": "#6d28a8", "ecobank": "#0b6e4f", "jaiz-bank": "#146b3a", "globus-bank": "#7a3b12",
  "premiumtrust-bank": "#8a6d1a", "suntrust-bank": "#b35c12", "titan-trust-bank": "#274156",
  "signature-bank": "#4a3721", "parallex-bank": "#14532d", "optimus-bank": "#7c2d12",
  "opay": "#0e9f6e", "palmpay": "#5b21b6", "moniepoint": "#1e40af", "vfd-vbank": "#0f766e",
  "all-networks": "#0b3d2e", "mtn": "#b8860b", "airtel": "#c0272d", "glo": "#1d7a1d",
  "t2mobile": "#0b6e99", "nimc-nin": "#14532d", "bvn-nibss": "#274156",
  "emergency": "#b91c1c", "fct-irs": "#5b21b6"
};
var CAT_TILE = { banks: "#14532d", fintechs: "#5b21b6", networks: "#0b6e99", government: "#274156" };
function initials(name) {
  var words = name.replace(/[^A-Za-z0-9 /-]/g, "").split(/[ /-]+/).filter(Boolean);
  if (!words.length) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}
var FAV_KEY = "ussd-naija-favourites";
var state = { query: "", category: "all", favourites: loadFavourites() };

function loadFavourites() {
  try {
    var raw = localStorage.getItem(FAV_KEY);
    var arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.filter(function (x) { return typeof x === "string"; }) : [];
  } catch (e) { return []; }
}
function saveFavourites() {
  try { localStorage.setItem(FAV_KEY, JSON.stringify(state.favourites)); } catch (e) {}
}
function isFav(id) { return state.favourites.indexOf(id) !== -1; }
function toggleFav(id) {
  if (isFav(id)) state.favourites = state.favourites.filter(function (x) { return x !== id; });
  else state.favourites.push(id);
  saveFavourites();
  render();
}

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}

function copyBtn(code) {
  var b = document.createElement("button");
  b.type = "button"; b.className = "act ghost copy-btn";
  b.innerHTML = IC.icon("copy", 15) + "Copy";
  b.dataset.code = code;
  b.setAttribute("aria-label", "Copy code " + code);
  b.addEventListener("click", function () {
    function done() {
      b.classList.add("copied");
      b.innerHTML = IC.icon("check", 15) + "Copied";
      setTimeout(function () { b.classList.remove("copied"); b.innerHTML = IC.icon("copy", 15) + "Copy"; }, 1400);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, done);
    else done();
  });
  return b;
}

function dialBtn(code) {
  var a = document.createElement("a");
  a.className = "act dial-btn";
  a.href = H.telLink(code);
  a.innerHTML = IC.icon("phone", 15) + "Dial";
  a.setAttribute("aria-label", "Dial " + code);
  return a;
}

function codeButtons(code) {
  var frag = document.createDocumentFragment();
  frag.appendChild(copyBtn(code));
  if (H.isDialable(code)) frag.appendChild(dialBtn(code));
  return frag;
}

function placeholderNote(code) {
  var m = code.match(/\[[^\]]+\]/g);
  if (!m) return null;
  var p = document.createElement("div");
  p.className = "ph-note";
  p.innerHTML = IC.icon("info", 14) + "<span>Copy it, replace " + esc(m.join(" and ")) + " with your own details, then dial.</span>";
  return p;
}

function institutionCard(inst) {
  var card = document.createElement("div");
  card.className = "card inst";
  card.dataset.id = inst.id;

  var head = document.createElement("div");
  head.className = "inst-head";
  var tile = document.createElement("div");
  tile.className = "inst-tile";
  tile.setAttribute("aria-hidden", "true");
  tile.style.background = "linear-gradient(145deg," + (TILE[inst.id] || CAT_TILE[inst.category] || "#14532d") + ",rgba(0,0,0,.28))";
  tile.textContent = initials(inst.name);
  head.appendChild(tile);
  var titleBox = document.createElement("div");
  titleBox.style.flex = "1";
  titleBox.innerHTML = '<div class="inst-name">' + esc(inst.name) + '</div>' +
    '<div class="inst-cat">' + IC.icon(CAT_ICON[inst.category] || "info", 13) +
    esc(CAT_LABEL[inst.category] || inst.category) + "</div>";
  var star = document.createElement("button");
  star.type = "button";
  star.className = "star" + (isFav(inst.id) ? " on" : "");
  star.innerHTML = IC.icon(isFav(inst.id) ? "starFill" : "star", 23);
  star.setAttribute("aria-pressed", isFav(inst.id) ? "true" : "false");
  star.title = isFav(inst.id) ? "Remove from favourites" : "Add to favourites";
  star.setAttribute("aria-label", star.title + ": " + inst.name);
  star.addEventListener("click", function () { toggleFav(inst.id); });
  head.appendChild(titleBox);
  head.appendChild(star);
  card.appendChild(head);

  var main = document.createElement("div");
  main.className = "mainrow";
  var mainCode = document.createElement("div");
  mainCode.className = "maincode";
  mainCode.textContent = inst.mainCode;
  main.appendChild(mainCode);
  main.appendChild(codeButtons(inst.mainCode));
  var mainLabel = document.createElement("div");
  mainLabel.className = "mainlabel";
  mainLabel.innerHTML = IC.icon("hash", 13) + "<span>" + esc(inst.mainLabel || "Main code — dial and follow the menu") + "</span>";
  main.appendChild(mainLabel);
  card.appendChild(main);

  if (inst.note) {
    var note = document.createElement("p");
    note.className = "note";
    note.style.margin = "12px 0 0";
    note.textContent = inst.note;
    card.appendChild(note);
  }

  if (inst.actions && inst.actions.length) {
    var hits = H.matchingActions(inst, state.query);
    var box = document.createElement("div");
    box.className = "actions";
    inst.actions.forEach(function (a) {
      var row = document.createElement("div");
      row.className = "action" + (hits.indexOf(a) !== -1 ? " hit" : "");
      var lab = document.createElement("span");
      lab.className = "lab";
      lab.textContent = a.label;
      var code = document.createElement("span");
      code.className = "code";
      code.textContent = a.code;
      row.appendChild(lab);
      row.appendChild(code);
      row.appendChild(codeButtons(a.code));
      var ph = placeholderNote(a.code);
      if (ph) row.appendChild(ph);
      box.appendChild(row);
    });
    card.appendChild(box);
  }

  var src = document.createElement("div");
  src.className = "src-link";
  src.innerHTML = IC.icon("calendarCheck", 14) + '<span>Source: <a href="' + esc(inst.source) + '" target="_blank" rel="noopener">' +
    esc(inst.source.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]) + IC.icon("external", 12) + "</a> · verified Dec 2026</span>";
  card.appendChild(src);
  return card;
}

function render() {
  var list = H.filterInstitutions(DATA, state);
  /* Favourites float to the top in the All view. */
  if (state.category === "all") {
    list = list.slice().sort(function (a, b) {
      return (isFav(b.id) ? 1 : 0) - (isFav(a.id) ? 1 : 0);
    });
  }
  var box = $("results");
  box.innerHTML = "";
  if (!list.length) {
    var empty = document.createElement("div");
    empty.className = "empty";
    empty.innerHTML = '<div class="empty-ic">' + IC.icon(state.category === "favourites" && !state.query ? "star" : "searchX", 34) + "</div>" +
      (state.category === "favourites" && !state.query
        ? "No favourites yet — tap the star on any card to pin it here."
        : "Nothing matches “" + esc(state.query) + "”. Try a bank name like “access”, or an action like “balance”, “transfer” or “data”.");
    box.appendChild(empty);
  } else {
    list.forEach(function (inst) { box.appendChild(institutionCard(inst)); });
  }
  $("count").innerHTML = IC.icon("hash", 15) + "<span>" + list.length + (list.length === 1 ? " institution" : " institutions") +
    " · " + H.countCodes(list) + " codes" +
    (state.query ? " matching “" + esc(state.query) + "”" : "") + "</span>";
  document.body.dataset.rendered = String(list.length);
}

$("search").addEventListener("input", function (e) {
  state.query = e.target.value;
  render();
});
$("chips").addEventListener("click", function (e) {
  var btn = e.target.closest ? e.target.closest("button[data-cat]") : null;
  if (!btn) return;
  state.category = btn.dataset.cat;
  document.querySelectorAll("#chips button").forEach(function (b) {
    b.classList.toggle("on", b === btn);
    b.setAttribute("aria-pressed", b === btn ? "true" : "false");
  });
  render();
});

render();

/* ================= TELEGRAM MINI APP =================
   When USSD Naija is opened inside Telegram, Telegram injects
   window.Telegram.WebApp carrying signed initData. We use it only to
   match Telegram's theme and greet the user by first name.
   initDataUnsafe.user is COSMETIC ONLY — without a backend verifying
   the initData signature that identity is unverified, so nothing here
   acts on it. In a normal browser initData is empty and nothing below
   runs — behaviour is exactly as before. */
(function initTelegram() {
  var wa = (window.Telegram && window.Telegram.WebApp) || null;
  if (!wa || !wa.initData) { window.__ussd.tgActive = false; return; }
  window.__ussd.tgActive = true;
  document.body.classList.add("telegram");
  document.body.dataset.tg = "1";
  try { wa.ready(); } catch (e) {}
  try { wa.expand(); } catch (e) {}

  function applyTheme() {
    var tp = wa.themeParams || {};
    var root = document.documentElement.style;
    if (tp.bg_color) root.setProperty("--bg", tp.bg_color);
    if (tp.secondary_bg_color) root.setProperty("--card", tp.secondary_bg_color);
    if (tp.text_color) root.setProperty("--text", tp.text_color);
    if (tp.hint_color) root.setProperty("--muted", tp.hint_color);
    if (tp.link_color) root.setProperty("--acc", tp.link_color);
    try { if (tp.bg_color && wa.setHeaderColor) wa.setHeaderColor(tp.bg_color); } catch (e) {}
    try { if (tp.bg_color && wa.setBackgroundColor) wa.setBackgroundColor(tp.bg_color); } catch (e) {}
  }
  applyTheme();
  if (wa.onEvent) wa.onEvent("themeChanged", applyTheme);

  var user = (wa.initDataUnsafe && wa.initDataUnsafe.user) || null;
  if (user && user.first_name) {
    var chip = $("tgGreeting");
    chip.innerHTML = IC.icon("user", 16) + "<span>Hi, " + esc(user.first_name) + " — you're in the USSD Naija Mini App</span>";
    chip.style.display = "inline-flex";
  }
})();
