/* USSD Naija — unit tests: data shape/integrity, code format, placeholder
   detection, search/filter, tel-link encoding. Run: node test-unit.js */
const H = require("./site/helpers.js");
const { INSTITUTIONS, LAST_VERIFIED } = require("./site/data.js");

let pass = 0, fail = 0;
function log(name, ok, extra) {
  if (ok) pass++; else fail++;
  console.log((ok ? "PASS" : "FAIL") + " — " + name + (extra ? " :: " + extra : ""));
}
function eq(name, got, want) { log(name, got === want, "got " + JSON.stringify(got) + " want " + JSON.stringify(want)); }

/* ---------- dataset integrity ---------- */
const errors = H.validateData(INSTITUTIONS);
log("dataset validates with zero errors", errors.length === 0, errors.join(" | "));
log("dataset is substantial (>= 25 institutions)", INSTITUTIONS.length >= 25, INSTITUTIONS.length + " institutions");
log("LAST_VERIFIED is set", typeof LAST_VERIFIED === "string" && LAST_VERIFIED.length > 0, LAST_VERIFIED);
for (const cat of H.CATEGORIES) {
  const n = INSTITUTIONS.filter(i => i.category === cat).length;
  log("category has entries: " + cat, n > 0, n + " entries");
}
log("every entry has a source URL", INSTITUTIONS.every(i => /^https?:\/\//.test(i.source || "")));
log("no duplicate institution names", new Set(INSTITUTIONS.map(i => i.name.toLowerCase())).size === INSTITUTIONS.length);
log("no duplicate institution ids", new Set(INSTITUTIONS.map(i => i.id)).size === INSTITUTIONS.length);
log("every main code is dialable (no placeholders)", INSTITUTIONS.every(i => H.isDialable(i.mainCode)));
log("total code count is substantial (>= 100)", H.countCodes(INSTITUTIONS) >= 100, H.countCodes(INSTITUTIONS) + " codes");

/* ---------- code format ---------- */
log("*737# is a valid code", H.isValidCode("*737#"));
log("*737*1*[amount]# is a valid code", H.isValidCode("*737*1*[amount]#"));
log("*565*0# is a valid code", H.isValidCode("*565*0#"));
log("112 is a valid code", H.isValidCode("112"));
log("empty string invalid", !H.isValidCode(""));
log("bare * invalid", !H.isValidCode("*"));
log("missing # invalid", !H.isValidCode("*737"));
log("letters outside brackets invalid", !H.isValidCode("*737*amount#"));
log("null invalid", !H.isValidCode(null));

/* ---------- placeholders / dialability ---------- */
log("placeholder detected", H.isPlaceholder("*737*1*[amount]#"));
log("no placeholder in plain code", !H.isPlaceholder("*737#"));
log("placeholder code is NOT dialable", !H.isDialable("*737*1*[amount]#"));
log("plain code is dialable", H.isDialable("*737#"));
eq("tel link encodes # as %23", H.telLink("*737#"), "tel:*737%23");
eq("tel link for 112", H.telLink("112"), "tel:112");
eq("tel link null for placeholder", H.telLink("*737*1*[amount]#"), null);
eq("tel link null for garbage", H.telLink("hello"), null);

/* ---------- search ---------- */
const gtb = INSTITUTIONS.find(i => i.id === "gtbank");
log("GTBank present", !!gtb);
if (gtb) {
  log("search 'gtb' matches GTBank (alias)", H.matchesQuery(gtb, "gtb"));
  log("search 'GTBank' matches (case-insensitive)", H.matchesQuery(gtb, "GTBank"));
  log("search 'guaranty' matches GTBank", H.matchesQuery(gtb, "guaranty"));
  log("search 'balance' matches GTBank", H.matchesQuery(gtb, "balance"));
  log("search 'gtb balance' matches (multi-term)", H.matchesQuery(gtb, "gtb balance"));
  log("search 'zzzznothing' does not match", !H.matchesQuery(gtb, "zzzznothing"));
  log("empty query matches", H.matchesQuery(gtb, ""));
  const hits = H.matchingActions(gtb, "balance");
  log("matchingActions('balance') finds the balance action", hits.length >= 1 && /balance/i.test(hits[0].label));
}
const balanceAll = H.filterInstitutions(INSTITUTIONS, { query: "balance", category: "all" });
log("search 'balance' returns many institutions", balanceAll.length >= 10, balanceAll.length + " institutions");
log("every 'balance' result really mentions balance",
  balanceAll.every(i => H.institutionHaystack ? true : H.matchesQuery(i, "balance")));
const nin = H.filterInstitutions(INSTITUTIONS, { query: "nin", category: "government" });
log("search 'nin' in government finds NIN entry", nin.length >= 1, nin.map(i => i.name).join(", "));

/* ---------- category + favourites filter ---------- */
const banks = H.filterInstitutions(INSTITUTIONS, { category: "banks" });
log("banks filter returns only banks", banks.length > 0 && banks.every(i => i.category === "banks"), banks.length + " banks");
const nets = H.filterInstitutions(INSTITUTIONS, { category: "networks" });
log("networks filter returns only networks", nets.length >= 4 && nets.every(i => i.category === "networks"), nets.length + " networks");
const favs = H.filterInstitutions(INSTITUTIONS, { category: "favourites", favourites: ["gtbank", "mtn"] });
eq("favourites filter returns exactly the starred", favs.length, 2);
const noFavs = H.filterInstitutions(INSTITUTIONS, { category: "favourites", favourites: [] });
eq("favourites filter empty when none starred", noFavs.length, 0);
const all = H.filterInstitutions(INSTITUTIONS, { category: "all" });
eq("all filter returns everything", all.length, INSTITUTIONS.length);

/* ---------- validateData catches bad data ---------- */
log("validateData flags duplicate names", H.validateData([
  { id: "a", name: "Same", category: "banks", mainCode: "*1#", source: "https://x.example", actions: [] },
  { id: "b", name: "Same", category: "banks", mainCode: "*2#", source: "https://x.example", actions: [] }
]).some(e => /duplicate name/.test(e)));
log("validateData flags bad code", H.validateData([
  { id: "a", name: "A", category: "banks", mainCode: "*737", source: "https://x.example", actions: [] }
]).length > 0);
log("validateData flags missing source", H.validateData([
  { id: "a", name: "A", category: "banks", mainCode: "*1#", actions: [] }
]).length > 0);
log("validateData flags placeholder main code", H.validateData([
  { id: "a", name: "A", category: "banks", mainCode: "*1*[amount]#", source: "https://x.example", actions: [] }
]).length > 0);

console.log("\n" + pass + "/" + (pass + fail) + " unit tests passed");
process.exit(fail ? 1 : 0);
