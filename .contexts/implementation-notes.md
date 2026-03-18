# Implementation Notes

Technical details and gotchas discovered during implementation.

---

## Router

### Empty hash on fresh load
`window.location.hash` returns `""` (empty string) when the page is opened with no hash in the URL. The router coerces this to `#/`:
```javascript
const hash = window.location.hash || '#/';
```

### Fallback for unknown hashes
Any hash not in `HASH_TO_PAGE` falls back to `'top'`:
```javascript
const page = HASH_TO_PAGE[hash] || 'top';
```

### Initialization order
`router()` must be called **before** `initHitCounter()` and `initWebClap()` inside `DOMContentLoaded`. The router shows the correct initial page section; `initHitCounter` writes to `#hit-counter-display` which is inside the top section — it must be visible (or at least in the DOM) when the write occurs. Since `getElementById` works regardless of `display:none`, order doesn't technically matter for DOM writes, but calling router first is the cleaner logical sequence.

### hashchange vs. popstate
`hashchange` is used (not `popstate`). For pure hash routing without `history.pushState`, `hashchange` fires on every hash navigation including back/forward — no extra work needed.

---

## SVG Injection

### Double-injection guard
The router calls `injectSVGs()` on every navigation. Without a guard, SVG content would be re-inserted into elements that already contain SVG, duplicating them. The guard:
```javascript
if (!el.querySelector('svg')) el.innerHTML = svgString;
```

### querySelectorAll vs querySelector
The webring banners (`.ring-banner.omelet`, `.ring-banner.mendako`, `.ring-banner.moon`) appear on **both** the top page and the links page. Using `querySelector` (which returns only the first match) would leave the second set un-injected. `querySelectorAll` with the injection guard handles all instances correctly.

### Slug icon sizes
Two slug SVG variants exist:
- `miniSlugSVG` (24×16) — used in the `<h1>` site title on the top page
- `largeSlugSVG` (48×32) — used as a decorative element on the profile page header

---

## CSS

### Removing ::after counter
The original CSS had:
```css
.digital-counter::after {
    content: "000650";
}
```
This pseudo-element **overlaps** `textContent` set by JS — both render simultaneously. The `::after` rule was deleted so JS is the sole source of the counter value.

### display:none vs visibility:hidden
Page sections use `display:none` (not `visibility:hidden`). `display:none` removes the element from layout entirely, preventing invisible sections from contributing to page height or causing scroll issues.

### Blinking animation
The etcha offline notice uses `step-start` timing for a hard on/off blink:
```css
@keyframes blink-notice {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.2; }
}
animation: blink-notice 1.4s step-start infinite;
```
`step-start` snaps between keyframes without interpolation — this matches the period-accurate `<blink>` tag behavior.

---

## localStorage

### Hit counter seed
The counter is seeded at `649` so the **first** visit (which runs `+1`) displays `000650`, matching the value shown in the original static mockup. Subsequent visits increment from wherever localStorage left off.

### Clap count display
The clap count is shown inline next to the button as ` (N回)` — hidden entirely when count is 0 to avoid showing `(0回)` on first load.

---

## Known Limitations

- **BBS/Gallery are static mockups** — no real user input is captured or persisted beyond the clap count.
- **localStorage is per-browser** — hit counter and clap count are not shared across devices or users.
- **No 404 handling** — unknown hashes silently fall back to the top page.
- **Etcha is always "オフライン"** — the online/offline status is hardcoded.
- **min-width: 600px** on `.main-content` — the layout is not designed for mobile viewports narrower than ~840px (sidebar + main).
