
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

            // Update current year after footer loads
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

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    // Active navigation link
    document.querySelectorAll(".nav-menu a").forEach(function (link) {

        if (link.dataset.page === currentPage) {
            link.classList.add("active");
        }

    });

    // Mobile menu
    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function (event) {

            event.stopPropagation();

            navMenu.classList.toggle("show");
            menuToggle.classList.toggle("active");

        });

        // Close menu after clicking a link
        navMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("show");
                menuToggle.classList.remove("active");

            });

        });

        // Close menu when clicking outside
        document.addEventListener("click", function (event) {

            if (
                !menuToggle.contains(event.target) &&
                !navMenu.contains(event.target)
            ) {

                navMenu.classList.remove("show");
                menuToggle.classList.remove("active");

            }

        });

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
