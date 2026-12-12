/* =========================================
   MSL SHARED COMPONENTS
========================================= */

document.addEventListener("DOMContentLoaded", async function () {

    const basePath = document.body.dataset.base || "./";
    const currentPage = document.body.dataset.page || "home";


    /* =====================================
       LOAD NAVBAR
    ===================================== */

    async function loadNavbar() {

        const navbarContainer = document.getElementById("navbar-container");

        if (!navbarContainer) return;

        try {

            const response = await fetch(
                basePath + "components/navbar.html"
            );

            if (!response.ok) {
                throw new Error("Navbar could not be loaded.");
            }

            let navbarHTML = await response.text();

            navbarHTML = navbarHTML.replace(
                /\{\{BASE\}\}/g,
                basePath
            );

            navbarContainer.innerHTML = navbarHTML;

        } catch (error) {

            console.error("Navbar Error:", error);

        }

    }


    /* =====================================
       LOAD FOOTER
    ===================================== */

    async function loadFooter() {

        const footerContainer = document.getElementById("footer-container");

        if (!footerContainer) return;

        try {

            const response = await fetch(
                basePath + "components/footer.html"
            );

            if (!response.ok) {
                throw new Error("Footer could not be loaded.");
            }

            let footerHTML = await response.text();

            footerHTML = footerHTML.replace(
                /\{\{BASE\}\}/g,
                basePath
            );

            footerContainer.innerHTML = footerHTML;

            // Automatic current year
            const currentYear = document.getElementById("currentYear");

            if (currentYear) {
                currentYear.textContent = new Date().getFullYear();
            }

        } catch (error) {

            console.error("Footer Error:", error);

        }

    }


    /* =====================================
       INITIALIZE NAVIGATION
    ===================================== */

    function initializeNavigation() {

        const header = document.querySelector(".site-header");
        const menuToggle = document.getElementById("menuToggle");
        const navMenu = document.getElementById("navMenu");


        // Active navigation link
        document.querySelectorAll(".nav-menu a").forEach(function (link) {

            if (link.dataset.page === currentPage) {

                link.classList.add("active");

                link.setAttribute("aria-current", "page");

            }

        });


        // Mobile / Tablet Menu
        if (menuToggle && navMenu) {

            menuToggle.setAttribute("aria-controls", "navMenu");
            menuToggle.setAttribute("aria-expanded", "false");

            function setMenu(open) {

                navMenu.classList.toggle("show", open);

                menuToggle.classList.toggle("active", open);

                menuToggle.setAttribute(
                    "aria-expanded",
                    String(open)
                );

            }


            // Toggle menu
            menuToggle.addEventListener("click", function (event) {

                event.stopPropagation();

                setMenu(!navMenu.classList.contains("show"));

            });


            // Close menu after clicking a navigation link
            navMenu.querySelectorAll("a").forEach(function (link) {

                link.addEventListener("click", function () {

                    setMenu(false);

                });

            });


            // Close menu when clicking outside
            document.addEventListener("click", function (event) {

                if (
                    !menuToggle.contains(event.target) &&
                    !navMenu.contains(event.target)
                ) {

                    setMenu(false);

                }

            });


            // Close menu with Escape key
            document.addEventListener("keydown", function (event) {

                if (event.key === "Escape") {

                    setMenu(false);

                }

            });


            // Reset menu on desktop layout
            window.matchMedia("(min-width: 1181px)").addEventListener(
                "change",
                function (event) {

                    if (event.matches) {

                        setMenu(false);

                    }

                }
            );

        }


        // Navbar scroll effect
        if (header) {

            function updateHeader() {

                header.classList.toggle(
                    "is-scrolled",
                    window.scrollY > 60
                );

            }

            updateHeader();

            window.addEventListener(
                "scroll",
                updateHeader,
                { passive: true }
            );

        }

    }


    /* =====================================
       LOAD ALL COMPONENTS
    ===================================== */

    await Promise.all([
        loadNavbar(),
        loadFooter()
    ]);

    initializeNavigation();

});
