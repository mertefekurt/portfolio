(() => {
    "use strict";

    const root = document.documentElement;

    /* Theme toggle */
    const themeToggle = document.querySelector("[data-theme-toggle]");
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const next = root.dataset.theme === "dark" ? "light" : "dark";
            root.dataset.theme = next;
            localStorage.setItem("portfolio-theme", next);
        });
    }

    /* Mobile navigation */
    const navToggle = document.querySelector("[data-nav-toggle]");
    const navLinks = document.querySelector("[data-nav-links]");
    if (navToggle && navLinks) {
        const closeNav = () => {
            navLinks.classList.remove("is-open");
            navToggle.setAttribute("aria-expanded", "false");
        };

        navToggle.addEventListener("click", () => {
            const open = navLinks.classList.toggle("is-open");
            navToggle.setAttribute("aria-expanded", String(open));
        });

        navLinks.addEventListener("click", (event) => {
            if (event.target.closest("a")) closeNav();
        });

        document.addEventListener("click", (event) => {
            if (!event.target.closest(".nav")) closeNav();
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") closeNav();
        });
    }

    /* Header border on scroll */
    const header = document.querySelector("[data-header]");
    if (header) {
        const onScroll = () => {
            header.classList.toggle("is-scrolled", window.scrollY > 8);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
    }

    /* Reveal on scroll */
    const revealables = document.querySelectorAll("[data-reveal]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (revealables.length && "IntersectionObserver" in window && !reduceMotion) {
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                }
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
        );
        revealables.forEach((el) => observer.observe(el));
    } else {
        revealables.forEach((el) => el.classList.add("is-visible"));
    }

    /* Active section in nav */
    const sectionLinks = new Map(
        [...document.querySelectorAll(".nav-links a[href^='#']")].map((link) => [
            link.getAttribute("href").slice(1),
            link,
        ])
    );
    if (sectionLinks.size && "IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    const link = sectionLinks.get(entry.target.id);
                    if (!link) continue;
                    if (entry.isIntersecting) {
                        sectionLinks.forEach((l) => l.removeAttribute("aria-current"));
                        link.setAttribute("aria-current", "true");
                    }
                }
            },
            { rootMargin: "-40% 0px -55% 0px" }
        );
        sectionLinks.forEach((_, id) => {
            const section = document.getElementById(id);
            if (section) sectionObserver.observe(section);
        });
    }

    /* Footer year */
    const yearEl = document.querySelector("[data-year]");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
