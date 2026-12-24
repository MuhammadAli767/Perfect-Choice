(() => {
    const page = document.querySelector('.services-page');
    if (!page || !window.gsap || !window.ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia();

    motion.add('(prefers-reduced-motion: no-preference)', () => {
        const hero = page.querySelector('.services-hero');
        const sectionTravel = () => window.matchMedia('(max-width: 767px)').matches ? 24 : 48;

        page.querySelectorAll('[data-service-parallax]').forEach((content) => {
            const section = content.closest('section');
            const isHero = section === hero;

            gsap.fromTo(content, { y: () => isHero ? 0 : -sectionTravel() }, {
                y: sectionTravel,
                ease: 'none',
                scrollTrigger: {
                    trigger: section,
                    start: isHero ? 'top top' : 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                    invalidateOnRefresh: true
                }
            });
        });

        gsap.to(hero.querySelector('.services-hero__backdrop'), {
            yPercent: 16,
            ease: 'none',
            scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
        });

        page.querySelectorAll('.services-media').forEach((frame) => {
            gsap.fromTo(frame.querySelector('img'), { yPercent: -5, scale: 1.14 }, {
                yPercent: 5,
                scale: 1.14,
                ease: 'none',
                scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true }
            });
        });
    });
})();
