const miniSlugSVG = `
<svg width="24" height="16" viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg">
  <path d="M 19 8 Q 22 6 21 11 Z" fill="black" />
  <ellipse cx="12" cy="11" rx="8" ry="5" fill="white" stroke="black" stroke-width="1.5" />
  <path d="M 7 8 Q 6 3 8 5 Z" fill="black" />
  <path d="M 10 7 Q 9 2 11 4 Z" fill="black" />
  <circle cx="5.5" cy="11.5" r="0.8" fill="black" />
  <circle cx="8.5" cy="11.5" r="0.8" fill="black" />
  <path d="M 6.5 12 Q 7 13 7.5 12" fill="none" stroke="black" stroke-width="0.8" />
  <circle cx="13" cy="10" r="0.8" fill="black" />
  <circle cx="15" cy="9" r="1" fill="black" />
  <circle cx="16" cy="12" r="0.8" fill="black" />
  <circle cx="18" cy="10" r="1" fill="black" />
</svg>
`;

const largeSlugSVG = `
<svg width="48" height="32" viewBox="0 0 48 32" xmlns="http://www.w3.org/2000/svg">
  <path d="M 38 16 Q 44 12 42 22 Z" fill="black" />
  <ellipse cx="24" cy="22" rx="16" ry="10" fill="white" stroke="black" stroke-width="2" />
  <path d="M 14 16 Q 12 6 16 10 Z" fill="black" />
  <path d="M 20 14 Q 18 4 22 8 Z" fill="black" />
  <circle cx="11" cy="23" r="1.5" fill="black" />
  <circle cx="17" cy="23" r="1.5" fill="black" />
  <path d="M 13 25 Q 14 27 15 25" fill="none" stroke="black" stroke-width="1.2" />
  <circle cx="26" cy="20" r="1.5" fill="black" />
  <circle cx="30" cy="18" r="2" fill="black" />
  <circle cx="32" cy="24" r="1.5" fill="black" />
  <circle cx="36" cy="20" r="2" fill="black" />
</svg>
`;

const omeletBannerSVG = `
<svg width="88" height="31" viewBox="0 0 88 31" xmlns="http://www.w3.org/2000/svg">
  <rect width="88" height="31" fill="#ff6b6b" />
  <ellipse cx="44" cy="20" rx="30" ry="10" fill="#ffcc00" />
  <path d="M 25 18 Q 30 14 35 18 T 45 18 T 55 18 T 62 18" stroke="#ff3333" stroke-width="2" fill="none" />
</svg>
`;

const mendakoBannerSVG = `
<svg width="88" height="31" viewBox="0 0 88 31" xmlns="http://www.w3.org/2000/svg">
  <rect width="88" height="31" fill="#4da6ff" />
  <path d="M 39 12 h 10 v 2 h 4 v 4 h 2 v 4 h -2 v 4 h -20 v -4 h -2 v -4 h 2 v -4 h 4 v -2 Z" fill="#ff4d4d" />
  <rect x="42" y="16" width="2" height="2" fill="white" />
  <rect x="46" y="16" width="2" height="2" fill="white" />
</svg>
`;

const moonBannerSVG = `
<svg width="88" height="31" viewBox="0 0 88 31" xmlns="http://www.w3.org/2000/svg">
  <rect width="88" height="31" fill="#1a2a40" />
  <path d="M 40 8 A 12 12 0 1 0 52 20 A 10 10 0 1 1 40 8 Z" fill="#ffcc00" />
  <circle cx="20" cy="15" r="1" fill="white" />
  <circle cx="30" cy="8" r="1.5" fill="white" />
  <circle cx="70" cy="12" r="1" fill="white" />
</svg>
`;

const HASH_TO_PAGE = {
    '#/':        'top',
    '#/profile': 'profile',
    '#/gallery': 'gallery',
    '#/bbs':     'bbs',
    '#/etcha':   'etcha',
    '#/game':    'game',
    '#/links':   'links',
};

function injectSVGs() {
    document.querySelectorAll('.slug-icon').forEach(el => {
        if (!el.querySelector('svg')) el.innerHTML = miniSlugSVG;
    });

    document.querySelectorAll('.slug-icon-large').forEach(el => {
        if (!el.querySelector('svg')) el.innerHTML = largeSlugSVG;
    });

    document.querySelectorAll('.ring-banner.omelet').forEach(el => {
        if (!el.querySelector('svg')) el.innerHTML = omeletBannerSVG;
    });

    document.querySelectorAll('.ring-banner.mendako').forEach(el => {
        if (!el.querySelector('svg')) el.innerHTML = mendakoBannerSVG;
    });

    document.querySelectorAll('.ring-banner.moon').forEach(el => {
        if (!el.querySelector('svg')) el.innerHTML = moonBannerSVG;
    });
}

function router() {
    const hash = window.location.hash || '#/';
    const page = HASH_TO_PAGE[hash] || 'top';

    document.querySelectorAll('.page-section').forEach(section => {
        section.style.display = section.dataset.page === page ? '' : 'none';
    });

    document.querySelectorAll('[data-nav]').forEach(link => {
        if (link.dataset.nav === page) {
            link.classList.add('nav-active');
        } else {
            link.classList.remove('nav-active');
        }
    });

    injectSVGs();
    window.scrollTo(0, 0);
}

function initHitCounter() {
    const count = parseInt(localStorage.getItem('yachiyo_hitcount') || '649') + 1;
    localStorage.setItem('yachiyo_hitcount', count);
    const el = document.getElementById('hit-counter-display');
    if (el) el.textContent = String(count).padStart(6, '0');
}

function initWebClap() {
    const btn = document.getElementById('web-clap-btn');
    const countEl = document.getElementById('clap-count');
    if (!btn) return;

    const updateCount = () => {
        const c = parseInt(localStorage.getItem('yachiyo_clapcount') || '0');
        if (countEl) countEl.textContent = c > 0 ? ' (' + c + '回)' : '';
    };
    updateCount();

    btn.addEventListener('click', () => {
        const c = parseInt(localStorage.getItem('yachiyo_clapcount') || '0') + 1;
        localStorage.setItem('yachiyo_clapcount', c);
        updateCount();
        const orig = btn.textContent;
        btn.textContent = 'ありがとう！♡';
        setTimeout(() => { btn.textContent = orig; }, 1500);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    router();
    initHitCounter();
    initWebClap();
});

window.addEventListener('hashchange', router);
