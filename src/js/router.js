/* Hash-based SPA router */

const HASH_TO_PAGE = {
    '#/':        'top',
    '#/profile': 'profile',
    '#/gallery': 'gallery',
    '#/bbs':     'bbs',
    '#/etcha':   'etcha',
    '#/game':    'game',
    '#/links':   'links',
};

function router() {
    const hash = window.location.hash || '#/';
    const page = HASH_TO_PAGE[hash] || 'top';

    document.querySelectorAll('.page-section').forEach(section => {
        section.style.display = section.dataset.page === page ? '' : 'none';
    });

    document.querySelectorAll('[data-nav]').forEach(link => {
        link.classList.toggle('nav-active', link.dataset.nav === page);
    });

    injectSVGs();
    window.scrollTo(0, 0);
}
