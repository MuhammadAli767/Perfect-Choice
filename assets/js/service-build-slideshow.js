(() => {
    const slideshow = document.querySelector('#services-build-slideshow');
    if (!slideshow || !window.bootstrap?.Carousel) return;

    const photos = Array.from(slideshow.querySelectorAll('.carousel-item img'));
    const controls = slideshow.querySelector('.services-build-slideshow__controls');
    const playback = controls.querySelector('.services-build-slideshow__playback');
    const icon = playback.querySelector('i');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const carousel = new window.bootstrap.Carousel(slideshow, {
        interval: 4500,
        pause: false,
    });
    let playing = false;

    function setPlayback(shouldPlay) {
        playing = shouldPlay;
        playback.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
        icon.className = playing ? 'ti-control-pause' : 'ti-control-play';

        if (playing) {
            carousel.cycle();
        } else {
            carousel.pause();
        }
    }

    function loadAdjacentPhotos(index) {
        photos[(index + 1) % photos.length].loading = 'eager';
        photos[(index + photos.length - 1) % photos.length].loading = 'eager';
    }

    playback.addEventListener('click', () => setPlayback(!playing));
    reducedMotion.addEventListener('change', (event) => {
        if (event.matches) setPlayback(false);
    });
    slideshow.addEventListener('slid.bs.carousel', (event) => loadAdjacentPhotos(event.to));
    loadAdjacentPhotos(0);
    controls.hidden = false;
    setPlayback(!reducedMotion.matches);
})();
