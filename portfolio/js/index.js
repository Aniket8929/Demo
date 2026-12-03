const menuButton = document.getElementById('menu-button');
const menuFull = document.getElementById('menu-full');
const menuOpenIcon = document.getElementById('menu-open-icon');
const menuCloseIcon = document.getElementById('menu-close-icon');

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

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false);
});



document.getElementById("year").textContent =
            new Date().getFullYear();







            