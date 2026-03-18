# Design Decisions

Decisions made during the planning and implementation of ヤチヨのお部屋.

---

## SPA Approach: Hash Routing

**Decision**: Use `#/page` hash-based client-side routing (no server needed).

**Rationale**:
- The site opens directly via `file://` — server-side routing is impossible without a local server.
- Hash changes fire `hashchange` events natively; browser back/forward work for free.
- No build tooling, no framework, no dependencies.

**Alternative considered**: Separate HTML files per page. Rejected because it would duplicate the sidebar/nav on every file and break the retro "single room" feel.

---

## Language: Japanese Only

**Decision**: All page content is written in Japanese.

**Rationale**: The site is a period-accurate recreation of a 2003 Japanese personal homepage. English content would break the aesthetic.

---

## Interactivity: localStorage Only

**Decision**: Hit counter and web clap use `localStorage` instead of a real backend.

**Rationale**:
- Static site — no server to persist data to.
- Provides the *feel* of live interactivity for a single user/browser session.
- Hit counter seeds at `649` so the first visit displays `000650`, matching the original static mockup's displayed value.

---

## File Count: 3 Files Maximum

**Decision**: All changes stay within `index.html`, `assets.js`, and `styles.css`. No new JS or CSS files.

**Rationale**: Keeps the project self-contained and simple. The original mockup was 3 files; adding new files for 6 pages would fragment the codebase unnecessarily.

---

## SVG Injection Pattern

**Decision**: All decorative SVGs (slug mascot, webring banners) are defined as JS template literal strings and injected into placeholder `<div>` elements at runtime.

**Rationale**:
- Keeps `index.html` clean and readable — no large inline SVG blobs.
- The injection guard (`if (!el.querySelector('svg'))`) prevents re-injection on every router call.
- `querySelectorAll` (not `querySelector`) is used so banners that appear on multiple pages (e.g., webring banners reused on the links page) all get injected.

---

## Page Content: Static Mockups

**Decision**: BBS, gallery, etcha, etc. use hardcoded fake data. No real user input is persisted or rendered.

**Rationale**: The goal is visual and navigational fidelity to the 2003 aesthetic, not a functional community platform. Real BBS functionality would require a backend.

**Exception**: The web clap click count persists in localStorage (same browser session / device only) to provide a small interactive reward.

---

## CSS Animations

**Decision**: Two CSS animations are used:
- `blink-notice` (`step-start`) — classic chunky blink for the エッチャ offline notice.
- `bounce-hat` — smooth easing bounce for the 🚧 emoji on the game page.

**Rationale**: Blinking text was a signature feature of early-2000s Japanese sites. `step-start` produces a hard on/off blink matching the era; `bounce-hat` uses ease-in-out for a softer, playful effect distinct from the blink.
