
/* =========================================
   GLOBAL SCROLL REVEAL ANIMATION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const revealElements = document.querySelectorAll(`
        main section,
        .page-hero-content,
        .section-header,
        .service-card,
        .capability-card,
        .project-card,
        .client-card,
        .team-card,
        .equipment-card,
        .contact-card
    `);

    // Accessibility: Reduced Motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        revealElements.forEach(element => {
            element.classList.add("reveal", "active");
        });
        return;
    }

    // Browser support check
    if (!("IntersectionObserver" in window)) {
        revealElements.forEach(element => {
            element.classList.add("reveal", "active");
        });
        return;
    }

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.05,
            rootMargin: "0px 0px -25px 0px"
        }
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });

});
