/* USSD Naija icon registry — custom SVG icons, zero emoji UI (UMD). */
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) module.exports = factory();
  else root.UssdIcons = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  /* Bangees icon system — hand-drawn inline SVG registry.
     24px grid, 1.8 stroke, rounded caps/joins, currentColor.
     Same system as the hub / CutLab v2. */
  var F = ' fill="currentColor" stroke="none"';
  var ICONS = {
    phoneHash: '<rect x="7" y="2.8" width="10" height="18.4" rx="2.4"/><path d="M10.6 18.6h2.8"/><path d="M10.4 7.2 9.8 13M14.2 7.2l-.6 5.8M9 9.2h6.2M8.8 11.4h6.2"/>',
    search: '<circle cx="11" cy="11" r="6.8"/><path d="m20.6 20.6-4.7-4.7"/>',
    searchX: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m20.6 20.6-4.9-4.9"/><path d="m8.6 8.6 4.4 4.4M13 8.6l-4.4 4.4"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    gridAll: '<rect x="3.5" y="3.5" width="7.2" height="7.2" rx="2"/><rect x="13.3" y="3.5" width="7.2" height="7.2" rx="2"/><rect x="3.5" y="13.3" width="7.2" height="7.2" rx="2"/><rect x="13.3" y="13.3" width="7.2" height="7.2" rx="2"/>',
    landmark: '<path d="M3.5 9.2 12 3.8l8.5 5.4"/><path d="M5 9.2v8.3M9.7 9.2v8.3M14.3 9.2v8.3M19 9.2v8.3"/><path d="M3.5 20.5h17M4.5 17.5h15"/>',
    smartphone: '<rect x="7" y="2.8" width="10" height="18.4" rx="2.4"/><path d="M10.6 18.6h2.8"/><path d="m13.4 6.4-3 4.4h2.4L11.4 15l3.4-4.8h-2.5Z"/>',
    signal: '<path d="M4 19.5v-4M8.6 19.5v-7.5M13.2 19.5V8.5M17.8 19.5v-14" stroke-width="2.6"/>',
    govt: '<path d="M12 3.2v17.6"/><path d="M12 5.4c2.4-1.4 4.8-1.4 7.2 0v5c-2.4-1.4-4.8-1.4-7.2 0"/><path d="M12 5.4C9.6 4 7.2 4 4.8 5.4v5c2.4-1.4 4.8-1.4 7.2 0"/><path d="M8.5 20.8h7"/>',
    star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8Z"/>',
    starFill: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8Z"' + F + '/>',
    copy: '<rect x="9" y="9" width="11.5" height="11.5" rx="2.2"/><path d="M5.5 15H5a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 5 3h9A1.5 1.5 0 0 1 15.5 4.5V5"/>',
    check: '<path d="m4.5 12.5 5 5L19.5 6.5"/>',
    phone: '<path d="M5.2 3.8h3.6l1.7 4.6-2.2 1.7a12.6 12.6 0 0 0 5.6 5.6l1.7-2.2 4.6 1.7v3.6a2 2 0 0 1-2.1 2A17.4 17.4 0 0 1 3.2 5.9a2 2 0 0 1 2-2.1Z"/>',
    alert: '<path d="M12 4 2.8 20h18.4Z"/><path d="M12 10v4.4"/><path d="M12 17.4h.01" stroke-width="2.6"/>',
    shield: '<path d="M12 3 5 5.4v5.4c0 4.6 2.9 8.2 7 10.2 4.1-2 7-5.6 7-10.2V5.4Z"/><path d="m8.8 11.8 2.3 2.3 4.2-4.6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.8h.01" stroke-width="2.6"/>',
    external: '<path d="M14 4.5h5.5V10"/><path d="M19.2 4.8 11 13"/><path d="M19.5 13.5V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V6A1.5 1.5 0 0 1 5 4.5h5.5"/>',
    sparkles: '<path d="M11 3.5l1.7 5 5 1.7-5 1.7L11 17l-1.7-5.1-5-1.7 5-1.7Z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"/>',
    arrowRight: '<path d="M4 12h15"/><path d="m13.5 6 6 6-6 6"/>',
    user: '<circle cx="12" cy="8" r="3.8"/><path d="M4.8 20.2c1.3-3.4 4-5.1 7.2-5.1s5.9 1.7 7.2 5.1"/>',
    hash: '<path d="M9.6 3.5 7.8 20.5M16.2 3.5l-1.8 17M4 8.8h17M3.4 15.2h17"/>',
    wifiOff: '<path d="M3.5 3.5l17 17"/><path d="M8.6 16.6a5 5 0 0 1 6.8 0M5.4 13a10 10 0 0 1 3.2-2.2M12.6 8.7c2.2.1 4.3.9 6 2.3"/><path d="M12 20h.01" stroke-width="2.8"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7"/><path d="M12 15v2.2"/>',
    calendarCheck: '<rect x="3.5" y="5" width="17" height="16" rx="2.4"/><path d="M3.5 9.8h17M8 3v4M16 3v4"/><path d="m9 15.4 2.2 2.2 4-4.4"/>'
  };

  var CATEGORY_ICONS = {
    all: "gridAll",
    banks: "landmark",
    fintechs: "smartphone",
    networks: "signal",
    government: "govt",
    favourites: "star"
  };

  function icon(name, size, cls) {
    var body = ICONS[name] || ICONS.info;
    size = size || 20;
    return '<svg class="ic' + (cls ? " " + cls : "") + '" width="' + size +
      '" height="' + size + '" viewBox="0 0 24 24" fill="none" ' +
      'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" ' +
      'stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      body + "</svg>";
  }

  return { ICONS: ICONS, CATEGORY_ICONS: CATEGORY_ICONS, icon: icon };
});
