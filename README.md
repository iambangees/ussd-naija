# USSD Naija

Every Nigerian bank, fintech, network and government USSD code — one search away.

A static, client-side directory of Nigerian USSD codes. Search by institution
("gtb", "access", "mtn") or by action ("balance", "transfer", "data", "nin"),
filter by category, star favourites (stored on-device), copy any code, or dial
fully-specified codes straight from the page. Codes with a `[bracketed]` part
are copy-only — replace the bracketed part with your amount or account number
first. Works offline once loaded (PWA), and runs as a Telegram Mini App layer
when opened inside Telegram.

No backend, no API keys, no sign-up, nothing you type leaves your device.

## Data accuracy

Accuracy is the product. Every code in `site/data.js` was verified on
**10 December 2026** against the institution's own official page where one
exists, otherwise two consistent reputable sources. Anything that could not be
verified was left out rather than guessed. `SOURCES.md` records, per
institution, the codes included and the exact source URLs checked, plus known
disagreements between sources and what was chosen.

Banks can change codes at any time — each card links its source, and the page
tells users to always check the name and amount on screen before entering a
PIN. USSD Naija never asks for PINs.

### Updating codes

1. Verify the new/changed code on the institution's official page (or two
   consistent reputable sources). Never add a code from memory.
2. Edit the institution's entry in `site/data.js` (main code + `actions`,
   placeholders in `[brackets]`), and update its `source` URL if needed.
3. Record the change and source in `SOURCES.md` with the date checked, and
   bump `LAST_VERIFIED` in `site/data.js` plus the dates in `site/index.html`.
4. Bump the cache version in `site/sw.js` (`ussd-naija-vN`) so installed
   PWAs pick up the new data.
5. Run the tests (below) before publishing.

## Layout

- `site/index.html` — page shell, styles, disclaimer, family footer
- `site/data.js` — the verified directory data (UMD: browser + Node)
- `site/helpers.js` — pure helpers: validation, search/filter, placeholder
  detection, `tel:` link building (UMD, unit-tested)
- `site/app.js` — rendering, search/chips/favourites, Telegram Mini App layer
- `site/sw.js` — service worker (`ussd-naija-v1`, network-first navigations,
  cache-first same-origin assets)
- `site/manifest.webmanifest`, `site/icon-*.png`, `site/banner.png` — PWA
  assets (deep green + gold; regenerate with `make_assets.py`)
- `SOURCES.md` — per-institution verification record
- `test-unit.js`, `test-browser.js` — tests

## Tests

```sh
node test-unit.js
python3 -m http.server 8911 --directory . &   # from project root
node test-browser.js
```

Unit tests cover data shape/integrity (every entry has name/category/main
code/source, code-format regex, no duplicate names), placeholder detection,
search by name and action, category/favourites filtering, and `tel:` encoding.
Browser tests (headless Puppeteer, mobile viewport) cover page health with
zero console errors, search, chips, copy/dial buttons, placeholder rules,
favourites persistence across reload, and disclaimer visibility.

## Publishing

Static site in `site/` — publish like the other Bangees family sites
(GitHub Pages from the `site/` subtree). Repo name: `ussd-naija`.
