window.addEventListener("load", function () {
    const banner = document.getElementById("home-banner");
    if (banner.querySelectorAll(".carousel-item").length < 2) {
        return;
    }

    const carousel = new bootstrap.Carousel(banner, {
        interval: 4000,
        pause: false
    });
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    banner.querySelectorAll("button[hidden]").forEach(function (control) {
        control.hidden = false;
    });

    if (!motion.matches) {
        banner.addEventListener("focusin", function () {
            carousel.pause();
        });
        banner.addEventListener("focusout", function (event) {
            if (!banner.contains(event.relatedTarget)) {
                carousel.cycle();
            }
        });
        carousel.cycle();
    }
});
