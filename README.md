# Global Trip Cost & Spot Planner

Free, browser-only travel cost estimator and sight planner for **24 cities in 13 countries** (Japan, Thailand, Vietnam, Taiwan, Singapore, France, UK, Italy, Spain, Czechia, USA, Australia, South Korea).

Live: https://come0100-jpg.github.io/global-trip-cost-planner/

## What it does

- Pick a **country → city**; reference prices fill in automatically: currency + fixed reference rate (Dec 2026), round-trip flight range, three hotel tiers (Value / 3-star / 4–5 star), meals per day, local transport per day, and 8 sights with estimated ticket prices.
- Set **adults, nights, rooms, hotel style** and tick the **sights** you want (or add your own item with a name and fee).
- Every unit price (flights, hotel, meals, transport), the **contingency %** and all counts are editable.
- Results: flights, lodging, meals, local transport, sights, contingency, **total**, **per person**, in **USD / KRW / local currency**, with a share bar for each line.
- **Copy summary** (clipboard text) and **Print summary** (clean print layout).
- EN / KR toggle (default EN; `?lang=ko` / `?lang=en` overrides), dark mode, 390px mobile, installable **PWA** with offline app shell.

> All prices are planning estimates gathered in December 2026 — not live quotes. Meals and local transport are counted for `nights + 1` days; sights are charged once per traveler.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page markup, GA4 (`G-DNGVSZ3SN9`), Search Console verification, JSON-LD, manifest/apple-touch links |
| `style.css` | Light/dark theme, layout, print stylesheet |
| `data.js` | 13 countries / 24 cities / 192 sights, reference prices and FX rates |
| `app.js` | State, calculations, EN/KR dictionary, GA4 events, copy/print, service worker registration |
| `manifest.webmanifest` | PWA manifest (`standalone`, `start_url: "./"`, 192/512 icons) |
| `sw.js` | Service worker — cache-first same-origin shell, network passthrough for external requests (GA4) |
| `icon-192.png`, `icon-512.png` | App icons |
| `robots.txt`, `sitemap.xml` | Search engine basics |
| `deploy-preview.png` | Live screenshot (EN, light, 1920×945) |
| `evidence/` | Live verification: Korean dark mode, 390px mobile, Search Console indexing request, GA4 collect log, PWA check log |

## PWA / offline notes

- `sw.js` precaches the app shell (cache name `gtcp-v3`) and serves same-origin requests **network-first** with the cache as offline fallback, so online visitors always get the latest deploy and offline visitors keep a working planner. External requests (Google Analytics) are never intercepted or cached.
- When you change `style.css`, `app.js` or `data.js`, bump the `?v=` query in `index.html` and in `sw.js` `APP_SHELL` (GitHub Pages caches assets for 10 minutes) and rename `CACHE_NAME` if the shell list changes.
- Evidence of manifest validation, service-worker activation and cached shell URLs is in `evidence/pwa-check.txt`.

## GA4 events

`trip_calculate` (button, city change), `spot_toggle`, `custom_spot_add`, `affiliate_click`, `gumroad_click`, `copy_summary`, `print_summary` — measurement ID `G-DNGVSZ3SN9`.

## Monetization & links

- AliExpress affiliate tracking ID **`utility-trip-planner`** — 5 travel essentials (universal adapter, compression packing cubes, neck pillow, passport wallet, luggage scale), all `rel="sponsored nofollow noopener"` with an EN/KR disclosure.
- **Klook (Travelpayouts, partner ID 833531)** — calculator-specific link `https://klook.tpo.lv/Z52zlJDi` (project `Come0100-jpg`, Sub ID `trip-planner`) in a booking callout under the result summary (`#klook-cta`, `data-klook="trip-planner"`, `rel="sponsored nofollow noopener"`), with an EN/KR affiliate disclosure. Clicks send the GA4 event `affiliate_click` with `item: klook-trip-planner` and `placement: result`.
- Footer links to the Everyday Smart Living blog, Gumroad store/products and the 7 sister utility sites; the 7 sites link back here.

## Local development

No build step. Open `index.html` directly, or serve the folder with any static server (`python3 -m http.server`). The service worker only registers over HTTPS or localhost.
