"use strict";

document.addEventListener("DOMContentLoaded", () => {
    initializeCopyrightYear();
    initializeNavigation();
    initializeBackToTop();
});


/* Copyright Year */

function initializeCopyrightYear() {
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}


/* Navigation */

function initializeNavigation() {
    const navbar = document.querySelector(".portfolio-navbar");
    const navbarCollapse = document.getElementById("navbarNav");
    const navLinks = document.querySelectorAll(
        '.portfolio-navbar .nav-link[href^="#"]'
    );

    if (!navbar || !navLinks.length) {
        return;
    }

    const navigationItems = Array.from(navLinks)
        .map((link) => ({
            link,
            section: document.getElementById(
                link.getAttribute("href").slice(1)
            )
        }))
        .filter((item) => item.section);

    function updateActiveNavigation() {
        const offset = navbar.offsetHeight + 100;
        let activeItem = navigationItems[0];

        navigationItems.forEach((item) => {
            if (item.section.getBoundingClientRect().top <= offset) {
                activeItem = item;
            }
        });

        const reachedBottom =
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 5;

        if (reachedBottom && navigationItems.length) {
            activeItem = navigationItems[navigationItems.length - 1];
        }

        navigationItems.forEach((item) => {
            const isActive = item === activeItem;

            item.link.classList.toggle("active", isActive);

            if (isActive) {
                item.link.setAttribute("aria-current", "location");
            } else {
                item.link.removeAttribute("aria-current");
            }
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            if (
                navbarCollapse &&
                navbarCollapse.classList.contains("show") &&
                window.bootstrap
            ) {
                const collapse = bootstrap.Collapse.getOrCreateInstance(
                    navbarCollapse,
                    { toggle: false }
                );

                collapse.hide();
            }
        });
    });

    window.addEventListener("scroll", updateActiveNavigation, {
        passive: true
    });

    window.addEventListener("resize", updateActiveNavigation);

    updateActiveNavigation();
}


/* Back to Top */

function initializeBackToTop() {
    const backToTop = document.getElementById("backToTop");

    if (!backToTop) {
        return;
    }

    function updateButtonVisibility() {
        backToTop.classList.toggle(
            "visible",
            window.scrollY > 400
        );
    }

    backToTop.addEventListener("click", () => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "instant" : "smooth"
        });
    });

    window.addEventListener("scroll", updateButtonVisibility, {
        passive: true
    });

    updateButtonVisibility();
}