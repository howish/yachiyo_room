/* Entry point — runs after all scripts are loaded */

window.addEventListener('hashchange', router);

document.addEventListener('DOMContentLoaded', () => {
    router();
    initHitCounter();
    initWebClap();
});
