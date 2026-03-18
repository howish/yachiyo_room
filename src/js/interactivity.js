/* Hit counter and web clap (localStorage-backed) */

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
