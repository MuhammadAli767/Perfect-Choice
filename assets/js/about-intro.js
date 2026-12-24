(() => {
    const intro = document.querySelector('.about-intro');
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let framePending = false;

    function updateProgress() {
        framePending = false;
        const { top, height } = intro.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const progress = (viewportHeight * 0.9 - top) / (height + viewportHeight * 0.4);
        intro.style.setProperty('--intro-scroll-progress', Math.min(1, Math.max(0, progress)));
    }

    function requestUpdate() {
        if (motionPreference.matches || framePending) return;
        framePending = true;
        window.requestAnimationFrame(updateProgress);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    window.addEventListener('load', requestUpdate);
    motionPreference.addEventListener('change', requestUpdate);
    requestUpdate();
})();
