(function() {
    const introOverlay = document.getElementById('introOverlay');
    const introLogo = document.getElementById('introLogo');
    const introSpacer = document.getElementById('introSpacer');
    const mainHeader = document.getElementById('mainHeader');
    const scrollHint = document.getElementById('scrollHint');

    const SCROLL_TOTAL = 800;

    const easeInOut = t => t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;

    let ticking = false;

    function render() {
        ticking = false;
        const scrollY = window.scrollY || window.pageYOffset;
        const t = Math.min(Math.max(scrollY / SCROLL_TOTAL, 0), 1);

        const vh = window.innerHeight;
        const travel = easeInOut(t);
        const rise = vh * 1.05 * travel;
        const scale = 1 - t * 0.14;

        introLogo.style.transform =
            `translate3d(-50%, calc(-50% - ${rise}px), 0) scale(${scale})`;

        // Hold the drone on screen, then fade it as the page is revealed underneath.
        const fade = t < 0.6 ? 1 : 1 - (t - 0.6) / 0.4;
        introOverlay.style.opacity = Math.max(0, fade);

        if (scrollHint) scrollHint.style.opacity = Math.max(0, 1 - t * 3);

        if (t >= 1) {
            introOverlay.style.pointerEvents = 'none';
            introOverlay.style.visibility = 'hidden';
            mainHeader.classList.remove('header-hidden');
        } else {
            introOverlay.style.pointerEvents = 'auto';
            introOverlay.style.visibility = 'visible';
            mainHeader.classList.add('header-hidden');
        }
    }

    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(render);
            ticking = true;
        }
    }

    introSpacer.style.height = (SCROLL_TOTAL + 100) + 'px';

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    render();
})();
