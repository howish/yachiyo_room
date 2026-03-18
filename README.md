# ヤチヨのお部屋

A retro Japanese fan site SPA (Single Page Application) styled after early-2000s Japanese personal homepages, built entirely in vanilla HTML/CSS/JS with no frameworks.

---

## Overview

**ヤチヨのお部屋** ("Yachiyo's Room") is the fictional personal site of the admin 》ヤチヨ《, featuring fan art, a BBS, drawing chat (絵茶), and more — all rendered in the aesthetic of Japanese doujin sites circa 2003.

---

## File Structure

```
index.html      — Single HTML file containing all 7 page sections
assets.js       — Router, SVG injection, hit counter, web clap logic
styles.css      — All styles including per-page CSS
bg_blue.png     — Main content area tiled background
bg_yellow.jpg   — Sidebar tiled background
link_logo.png   — Site banner (88×31px)
main_illust_jp.jpg — Main illustration used on top and gallery pages
```

---

## Pages

| Hash Route   | Page Name              | Description                            |
|--------------|------------------------|----------------------------------------|
| `#/`         | トップ                  | Home page with hit counter, updates, web clap |
| `#/profile`  | ぷろふぃ〜る             | Admin profile table + 100 Q&A (Q1–Q20 filled, Q21–100 pending) |
| `#/gallery`  | ぎゃらり〜               | Fan art grid (1 real image + 6 placeholders) |
| `#/bbs`      | おえかきBBS/BBS          | Classic BBS thread table (8 fake threads) |
| `#/etcha`    | 絵茶                    | Drawing chat page with blinking offline notice, schedule, rules |
| `#/game`     | ゲーム置き場             | Under-construction page with ASCII box, bouncing 🚧, progress bars |
| `#/links`    | リンク集                 | Site banner, link policy, friend links grid |

---

## Architecture

### Routing

Hash-based SPA routing via `window.location.hash`. Each page is a `<section data-page="...">` element. The router shows the matching section and hides all others on every `hashchange` event.

```
#/        → data-page="top"
#/profile → data-page="profile"
...
```

Empty hash (`""` on fresh load) is treated as `#/`.

### SVG Injection

All inline SVGs (slug mascot icons, webring banners) are injected by `injectSVGs()` in `assets.js`. A guard (`if (!el.querySelector('svg'))`) prevents double-injection on repeated router calls.

### localStorage Interactivity

| Key                  | Purpose                              | Seed value |
|----------------------|--------------------------------------|------------|
| `yachiyo_hitcount`   | Visit counter, displays as 6-digit   | `649` → first visit shows `000650` |
| `yachiyo_clapcount`  | Web拍手 (web clap) count              | `0` |

---

## Design Notes

- **Font**: MS PGothic / Mona (Japanese bitmap-era sans-serif fallback chain)
- **Color palette**: Sidebar — `#fbeea4` (yellow); Main — `#82d4d9` (cyan)
- **Aesthetic targets**: Early-2000s Japanese personal homepage; tiled backgrounds, inset borders, digital counter, webring banners
- **No frameworks**: Pure vanilla HTML/CSS/JS, no build step, opens directly in browser via `file://`

---

## Running

Open `index.html` in any modern browser — no server required.

```
# Optional: serve locally with Python
python3 -m http.server 8080
# then open http://localhost:8080
```

---

## Browser Compatibility

Designed for modern browsers. The retro aesthetic is intentional; actual IE/Netscape compatibility is not a goal.
