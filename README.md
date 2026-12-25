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

Verify any new or changed code against the institution's official page
(or two consistent reputable sources) — never add a code from memory.
Update `site/data.js` and record the change and source in `SOURCES.md`
with the date checked, bump `LAST_VERIFIED` and the cache version in
`site/sw.js`, then run the tests below.

## Layout

- `site/index.html` — page shell, styles, disclaimer, footer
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

Unit tests cover data integrity, placeholder detection, search/filtering
and `tel:` encoding; browser tests cover page health, search, copy/dial
rules, favourites persistence and the disclaimer.
