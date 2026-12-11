const menuButton = document.getElementById('menu-button');
const menuFull = document.getElementById('menu-full');
const menuOpenIcon = document.getElementById('menu-open-icon');
const menuCloseIcon = document.getElementById('menu-close-icon');





gsap.registerPlugin(ScrollTrigger);

const video = document.querySelector("#heroVideo");

let isVisible = false;
let isTabActive = !document.hidden;

function updateSound() {
    video.muted = !(isVisible && isTabActive);
}

function checkVisibility() {
    const rect = video.getBoundingClientRect();
    const visibleHeight = Math.max(
        0,
        Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0)
    );

    isVisible = visibleHeight >= rect.height * 0.5;
    updateSound();
}

ScrollTrigger.create({
    trigger: video,
    start: "top bottom",
    end: "bottom center",

    onEnter: checkVisibility,
    onEnterBack: checkVisibility,
    onLeave: checkVisibility,
    onLeaveBack: checkVisibility,
    onRefresh: checkVisibility
});

// Immediately check on page load
checkVisibility();

// Check tab visibility
document.addEventListener("visibilitychange", () => {
    isTabActive = !document.hidden;
    checkVisibility();
});

// Keep initial state muted until visibility is checked
video.muted = true;



gsap.registerPlugin(ScrollTrigger);

gsap.from(".hello-section", {
    y: 100,
    scrollTrigger: {
        trigger: ".hello-section",
        start: "top bottom",
        end: "top 60%",
        scrub: 3
    }
});

gsap.to(".reveal-text", {
    backgroundPosition: "0% 0",
    ease: "none",
    scrollTrigger: {
        trigger: ".reveal-text",
        start: "top 85%",
        end: "bottom 40%",
        scrub: 1
    }
});



const tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".reveal-para",
        start: "top 85%",
        toggleActions: "play none none reverse"
    }
});

tl.from(".reveal-para span", {
    clipPath: "inset(0 100% 0 0)",
    duration: 1,
    ease: "power3.inOut"
});

tl.from(".reveal-para", {
    opacity: 0,
    y: 20,
    duration: 0.6,
    ease: "power2.out"
}, "-=0.2");



gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".capability-card").forEach((card) => {

    gsap.fromTo(card,
        {
            rotateX: 45,
            y: 100,
            opacity: 0,
            transformPerspective: 1000,
            transformOrigin: "top center"
        },
        {
            rotateX: 0,
            y: 0,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
                trigger: card,
                start: "top 90%",
                end: "top 45%",
                scrub: 1
            }
        }
    );

});






const lenis = new Lenis({
    autoRaf: true,
    duration: 1.2,
    smoothWheel: true,
});

function createAnimationFrameScheduler(update) {
    let updateScheduled = false;

    return function scheduleUpdate() {
        if (updateScheduled) return;
        updateScheduled = true;
        window.requestAnimationFrame(() => {
            updateScheduled = false;
            update();
        });
    };
}

function setMenuOpen(isOpen) {
    menuFull.classList.toggle('hidden', !isOpen);
    menuFull.classList.toggle('flex', isOpen);
    menuFull.setAttribute('aria-hidden', String(!isOpen));
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    menuOpenIcon.classList.toggle('hidden', isOpen);
    menuCloseIcon.classList.toggle('hidden', !isOpen);
    document.documentElement.classList.toggle('menu-open', isOpen);
}

menuButton.addEventListener('click', () => {
    setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});

menuFull.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
});

const parallaxHero = document.getElementById('home');

if (parallaxHero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const parallaxLayers = {
        stars: parallaxHero.querySelector('.parallax-hero__stars'),
        mountainsBehind: parallaxHero.querySelector('.parallax-hero__mountains-behind'),
        mountainsFront: parallaxHero.querySelector('.parallax-hero__mountains-front')
    };

    function updateParallax() {
        const heroBounds = parallaxHero.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (window.innerHeight - heroBounds.bottom) / parallaxHero.offsetHeight));
        const starsTravel = Math.min(24, parallaxHero.clientWidth * 0.035);

        parallaxLayers.stars.style.setProperty('--parallax-x', `${progress * starsTravel}px`);
        parallaxLayers.mountainsBehind.style.setProperty('--parallax-y', `${progress * 14}px`);
        parallaxLayers.mountainsFront.style.setProperty('--parallax-y', '0px');
    }

    const scheduleParallaxUpdate = createAnimationFrameScheduler(updateParallax);
    window.addEventListener('scroll', scheduleParallaxUpdate, { passive: true });
    window.addEventListener('resize', scheduleParallaxUpdate);
    updateParallax();
}

const transitionPages = Array.from(document.querySelectorAll('.pixel-transition-page'));

if (transitionPages.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const pixelSize = 40;

    const transitionStates = transitionPages.map((transitionPage) => ({
        transitionPage,
        pixelTransition: transitionPage.querySelector('.pixel-transition'),
        pixels: [],
        pixelCount: 0
    }));

    function createPixelGrid(state) {
        const { pixelTransition } = state;
        const columns = Math.max(1, Math.ceil(pixelTransition.clientWidth / pixelSize));
        const rows = Math.max(1, Math.ceil(pixelTransition.clientHeight / pixelSize));
        state.pixelCount = columns * rows;
        const revealOrder = Array.from({ length: state.pixelCount }, (_, index) => index);

        for (let index = state.pixelCount - 1; index > 0; index -= 1) {
            const swapIndex = Math.floor(Math.random() * (index + 1));
            [revealOrder[index], revealOrder[swapIndex]] = [revealOrder[swapIndex], revealOrder[index]];
        }

        pixelTransition.replaceChildren();
        pixelTransition.style.gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;
        pixelTransition.style.gridTemplateRows = `repeat(${rows}, minmax(0, 1fr))`;
        state.pixels.length = 0;

        for (let index = 0; index < state.pixelCount; index += 1) {
            const pixel = document.createElement('span');
            const colorRoll = Math.random();
            const colorClass = colorRoll > 0.98
                ? 'bg-pixel-teal'
                : colorRoll > 0.93
                    ? 'bg-pixel-gold'
                    : colorRoll > 0.88
                        ? 'bg-pixel-orange'
                        : 'bg-pixel-light';

            pixel.className = `pixel-transition__tile ${colorClass} transition-[opacity,transform] duration-[180ms] ease-[steps(2,end)]`;
            pixel.dataset.order = String(revealOrder[index]);
            pixelTransition.append(pixel);
            state.pixels.push(pixel);
        }
    }

    function updatePixelTransitions() {
        transitionStates.forEach(({ transitionPage, pixels, pixelCount }) => {
            const sectionTop = transitionPage.getBoundingClientRect().top;
            const progress = Math.max(
                0,
                Math.min(1, (window.innerHeight - sectionTop) / transitionPage.offsetHeight)
            );

            pixels.forEach((pixel) => {
                const threshold = (Number(pixel.dataset.order) + 1) / pixelCount;
                const isCleared = progress >= threshold;
                pixel.classList.toggle('is-cleared', isCleared);
                pixel.classList.toggle('opacity-0', isCleared);
                pixel.classList.toggle('scale-[0.8]', isCleared);
            });
        });
    }
    const schedulePixelTransitionUpdate = createAnimationFrameScheduler(updatePixelTransitions);

    function handleResize() {
        transitionStates.forEach(createPixelGrid);
        schedulePixelTransitionUpdate();
    }

    transitionStates.forEach(createPixelGrid);
    window.addEventListener('scroll', schedulePixelTransitionUpdate, { passive: true });
    window.addEventListener('resize', handleResize);
    updatePixelTransitions();
}

const helloSection = document.querySelector('.hello-section');

if (
    helloSection &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
    const revealTargets = helloSection.querySelectorAll('.hello-content, .hello-card');

    helloSection.classList.add('has-scroll-reveal');
    gsap.fromTo(revealTargets, {
        autoAlpha: 0,
        y: 24
    }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.16,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: helloSection,
            start: 'top 75%',
            once: true
        }
    });
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false);
});



document.getElementById("year").textContent =
    new Date().getFullYear();














    