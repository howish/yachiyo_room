# Plan: ヤチヨのお部屋 — Full SPA Website

## Context
The original codebase was a static single-page mockup of the retro Japanese fan site "ヤチヨのお部屋". All nav links were non-functional (`href="#"`), only the home/top page existed, and there was no routing. The goal was to implement a complete SPA with working hash-based routing for all 7 pages, matching the original site's `#/page` URL structure, in pure vanilla HTML/CSS/JS with no frameworks.

**Decisions**: SPA with hash routing · Japanese only · Static mockups with localStorage interactivity (hit counter, web clap)

---

## Architecture

All changes stay within the existing 3 files. No new files created.

```
index.html   ← wrap home in <section>, add 6 new page sections, fix all hrefs
assets.js    ← add router, refactor SVG injection, add hit counter + clap logic
styles.css   ← remove ::after counter hack, append all new page CSS
```

---

## Step 1 — index.html: Structural changes

### 1a. Wrap existing home content in a section
Surround `<header class="main-header">` through `</section>` (webrings) in:
```html
<section data-page="top" class="page-section">
  <!-- existing home content unchanged -->
</section>
```

### 1b. Fix nav links (all previously `href="#"`)
```html
<a href="#/"       data-nav="top">    トップ</a>
<a href="#/profile" data-nav="profile"> ぷろふぃ〜る</a>
<a href="#/gallery" data-nav="gallery"> ぎゃらり〜</a>
<a href="#/bbs"    data-nav="bbs">    おえかきBBS/BBS</a>
<a href="#/etcha"  data-nav="etcha">  絵茶</a>
<a href="#/game"   data-nav="game">   ゲーム置き場 工事中</a>
<a href="#/links"  data-nav="links">  リンク集</a>
```
Also updated `pages-table` `href="#"` links to the same hash routes.
Updated inline links: 拍手→`#/bbs`, BBS→`#/bbs`, 絵茶schedule→`#/etcha`.

### 1c. localStorage interactivity IDs
- `id="hit-counter-display"` on `.digital-counter` div
- `id="web-clap-btn"` on the web clap button
- `<span id="clap-count"></span>` next to the button

### 1d. 6 new page sections (before `</main>`, all `style="display:none"`)

**profile** — Profile info table + 100 Q&A (Q1–Q20 filled, Q21–Q100 placeholder)
**gallery** — Fan art grid (3 columns, 7 items: 1 real + 6 pastel placeholders)
**bbs** — Classic BBS thread table (8 fake threads, alternating row colors)
**etcha** — Drawing chat page (blinking offline notice, schedule table, 8-rule ToS)
**game** — Under construction (ASCII art box, bouncing 🚧, 3-game progress table)
**links** — Link collection (site banner, link policy, friend links grid, request instructions)

---

## Step 2 — assets.js: Router + interactivity

### SVG injection refactored into `injectSVGs()`
- Guard: `if (!el.querySelector('svg'))` prevents double-injection
- Handles: `.slug-icon`, `.slug-icon-large`, `.ring-banner.omelet/mendako/moon`
- Uses `querySelectorAll` (not `querySelector`) to handle duplicate banners across pages

### Hash router
```javascript
const HASH_TO_PAGE = {
  '#/': 'top', '#/profile': 'profile', '#/gallery': 'gallery',
  '#/bbs': 'bbs', '#/etcha': 'etcha', '#/game': 'game', '#/links': 'links',
};

function router() {
  const hash = window.location.hash || '#/';
  const page = HASH_TO_PAGE[hash] || 'top';
  // Show matching section, hide all others
  // Add .nav-active class to matching [data-nav] link
  // Call injectSVGs() (guarded)
  // window.scrollTo(0, 0)
}
window.addEventListener('hashchange', router);
```

### Hit counter (localStorage)
- Key: `yachiyo_hitcount`; seed: `649`; first visit shows `000650`
- Pads to 6 digits with `String(count).padStart(6, '0')`

### Web clap (localStorage)
- Key: `yachiyo_clapcount`
- On click: increment, update `#clap-count` display
- Button text → "ありがとう！♡" for 1.5s on click

### Single DOMContentLoaded handler
```javascript
document.addEventListener('DOMContentLoaded', () => {
  router();       // must run first (shows correct page, which injectSVGs needs)
  initHitCounter();
  initWebClap();
});
```

---

## Step 3 — styles.css: Additions

### Removed
- `.digital-counter::after { content: "000650"; }` — replaced by JS `textContent`

### Appended (in order)
| Rule block | Purpose |
|---|---|
| `.nav-links a.nav-active` | Red + underline for active page |
| `.page-section` | Shared padding |
| `.page-header`, `.page-header h2`, `.page-header-sub` | Shared page title style |
| Profile: `.profile-table`, `.profile-container`, `.qa-item`, `.qa-q`, `.qa-a`, `.qa-pending` | Profile & Q&A layout |
| Gallery: `.gallery-grid`, `.gallery-item`, `.gallery-thumb`, `.gallery-placeholder`, `.gallery-new-tag`, `.gallery-title/credit/note` | Thumbnail grid |
| BBS: `.bbs-rules`, `.bbs-post-btn`, `.bbs-table`, `.bbs-row-alt` | Table board |
| Etcha: `@keyframes blink-notice`, `.etcha-offline-notice`, `.etcha-schedule`, `.etcha-rules-box` | Chat room page |
| Game: `.uc-ascii`, `@keyframes bounce-hat`, `.uc-hard-hat`, `.progress-bar`, `.progress-fill` | Construction page |
| Links: `.links-own-banner`, `.friend-links-grid`, `.friend-link-item`, `.friend-link-name/desc`, `.ring-placeholder`, `.links-request` | Link directory |

---

## Key Gotchas

1. **`display:none` at load** — `injectSVGs()` runs *after* router shows the correct initial page; guard prevents double-injection on subsequent hash changes.
2. **`.digital-counter::after`** — Deleted from CSS before JS writes `textContent` to prevent pseudo-element overlap.
3. **Empty hash** — `window.location.hash` returns `""` on fresh load; router treats `""` same as `"#/"`.
4. **Back/forward** — Hash routing natively supports browser history via `hashchange`.
5. **`<script>` in `<head>`** — Correct placement; all DOM access is inside `DOMContentLoaded`.
6. **`querySelectorAll` for banners** — The friend links page reuses `.ring-banner.omelet/mendako/moon` divs, so `querySelector` (single) would miss them. `querySelectorAll` with a guard handles all instances.
