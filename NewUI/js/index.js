"use strict";

const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("menu-full");

const openIcon = document.getElementById("menu-open-icon");
const closeIcon = document.getElementById("menu-close-icon");
const pixelSection = document.querySelector("#pixel-transition-page");
const pixelContainer = document.querySelector("#pixel-transition");

const video = document.querySelector("#heroVideo");

function toggleMenu(isOpen) {
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );

    menu.setAttribute("aria-hidden", String(!isOpen));
    menu.inert = !isOpen;

    menu.classList.toggle("hidden", !isOpen);
    menu.classList.toggle("flex", isOpen);

    openIcon.classList.toggle("hidden", isOpen);
    closeIcon.classList.toggle("hidden", !isOpen);

    document.body.style.overflow = isOpen ? "hidden" : "";
}

menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    toggleMenu(!isOpen);
});

menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        toggleMenu(false);
    });
});

document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        menuButton.getAttribute("aria-expanded") === "true"
    ) {
        toggleMenu(false);
        menuButton.focus();
    }
});


// landing page
if (video) {
    let isVisible = false;
    let isTabActive = !document.hidden;

    // Control video sound
    function updateSound() {
        video.muted = !(isVisible && isTabActive);
    }

    // Check video visibility
    function checkVisibility() {
        const rect = video.getBoundingClientRect();

        const visibleHeight = Math.max(
            0,
            Math.min(rect.bottom, window.innerHeight) -
            Math.max(rect.top, 0)
        );

        isVisible = visibleHeight >= rect.height * 0.5;

        updateSound();
    }

    // GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.create({
        trigger: video,
        start: "top bottom",
        end: "bottom top",

        onEnter: checkVisibility,
        onEnterBack: checkVisibility,
        onLeave: checkVisibility,
        onLeaveBack: checkVisibility,
        onUpdate: checkVisibility,
        onRefresh: checkVisibility
    });

    // Initial check
    checkVisibility();

    // Browser tab visibility
    document.addEventListener("visibilitychange", () => {
        isTabActive = !document.hidden;

        checkVisibility();
    });

    // Keep video muted initially
    video.muted = true;
}








