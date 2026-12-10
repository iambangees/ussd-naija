/* USSD Naija — pure helpers: data validation, search/filter, placeholder
   detection and tel: link building. No DOM, no network.
   Exported for Node unit tests and used by app.js. */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.UssdHelpers = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var CATEGORIES = ["banks", "fintechs", "networks", "government"];

  /* A code is either a USSD string (*737#, *737*1*[amount]#) or a plain
     short number (112). Placeholders are [bracketed words]. */
  var CODE_RE = /^(\*[\d*]+(\[[a-z][a-z ]*\][\d*]*)*#|\d{3,})$/;

  function isValidCode(code) {
    return typeof code === "string" && CODE_RE.test(code);
  }

  function isPlaceholder(code) {
    return typeof code === "string" && code.indexOf("[") !== -1;
  }

  /* Only fully-specified codes may be dialled. Placeholder codes are
     copy-only: the user replaces the [bracketed] part first. */
  function isDialable(code) {
    return isValidCode(code) && !isPlaceholder(code);
  }

  function telLink(code) {
    if (!isDialable(code)) return null;
    return "tel:" + code.replace(/#/g, "%23");
  }

  function normalize(s) {
    return String(s == null ? "" : s).toLowerCase().replace(/[^a-z0-9*#+ ]+/g, " ").replace(/\s+/g, " ").trim();
  }

  /* Every whitespace-separated term must match somewhere in the
     institution: name, aliases, category, main code, or an action
     label/code. So "gtb balance" finds GTBank's balance code and
     "balance" finds every institution that has one. */
  function institutionHaystack(inst) {
    var parts = [inst.name, inst.category, inst.mainCode];
    (inst.aliases || []).forEach(function (a) { parts.push(a); });
    (inst.actions || []).forEach(function (a) { parts.push(a.label, a.code); });
    return normalize(parts.join(" "));
  }

  function matchesQuery(inst, query) {
    var q = normalize(query);
    if (!q) return true;
    var hay = institutionHaystack(inst);
    return q.split(" ").every(function (term) { return hay.indexOf(term) !== -1; });
  }

  /* Actions whose label/code matches the query — used to highlight why
     an institution showed up. Returns [] for name-only matches. */
  function matchingActions(inst, query) {
    var q = normalize(query);
    if (!q) return [];
    var terms = q.split(" ");
    return (inst.actions || []).filter(function (a) {
      var hay = normalize(a.label + " " + a.code);
      return terms.some(function (t) { return hay.indexOf(t) !== -1; });
    });
  }

  function filterInstitutions(data, opts) {
    opts = opts || {};
    var category = opts.category || "all";
    var favourites = opts.favourites || [];
    return (data || []).filter(function (inst) {
      if (category === "favourites") {
        if (favourites.indexOf(inst.id) === -1) return false;
      } else if (category !== "all" && inst.category !== category) {
        return false;
      }
      return matchesQuery(inst, opts.query || "");
    });
  }

  function countCodes(data) {
    return (data || []).reduce(function (n, inst) {
      return n + 1 + (inst.actions ? inst.actions.length : 0);
    }, 0);
  }

  /* Structural validation of the whole dataset. Returns a list of
     human-readable problems; [] means the data is sound. */
  function validateData(data) {
    var errors = [];
    if (!Array.isArray(data) || !data.length) return ["data is empty"];
    var ids = {}, names = {};
    data.forEach(function (inst, i) {
      var where = "entry " + i + " (" + (inst && inst.name ? inst.name : "?") + ")";
      if (!inst || typeof inst !== "object") { errors.push(where + ": not an object"); return; }
      if (!inst.id || !/^[a-z0-9-]+$/.test(inst.id)) errors.push(where + ": bad id");
      if (ids[inst.id]) errors.push(where + ": duplicate id " + inst.id);
      ids[inst.id] = true;
      if (!inst.name) errors.push(where + ": missing name");
      var lname = String(inst.name || "").toLowerCase();
      if (names[lname]) errors.push(where + ": duplicate name");
      names[lname] = true;
      if (CATEGORIES.indexOf(inst.category) === -1) errors.push(where + ": bad category " + inst.category);
      if (!isValidCode(inst.mainCode)) errors.push(where + ": bad main code " + inst.mainCode);
      if (isPlaceholder(inst.mainCode)) errors.push(where + ": main code must not have placeholders");
      if (!inst.source || !/^https?:\/\//.test(inst.source)) errors.push(where + ": missing source URL");
      if (!Array.isArray(inst.actions)) { errors.push(where + ": actions not an array"); return; }
      var seenCodes = {};
      inst.actions.forEach(function (a) {
        if (!a.label) errors.push(where + ": action missing label");
        if (!isValidCode(a.code)) errors.push(where + ": bad action code " + a.code);
        if (a.code === inst.mainCode) errors.push(where + ": action duplicates main code " + a.code);
        if (seenCodes[a.code]) errors.push(where + ": duplicate action code " + a.code);
        seenCodes[a.code] = true;
      });
    });
    return errors;
  }

  return {
    CATEGORIES: CATEGORIES,
    CODE_RE: CODE_RE,
    isValidCode: isValidCode,
    isPlaceholder: isPlaceholder,
    isDialable: isDialable,
    telLink: telLink,
    normalize: normalize,
    matchesQuery: matchesQuery,
    matchingActions: matchingActions,
    filterInstitutions: filterInstitutions,
    countCodes: countCodes,
    validateData: validateData
  };
});
