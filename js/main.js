// =========================
// Menu Tabs
// =========================

const breakfastTab = document.getElementById("breakfastTab");
const lunchTab = document.getElementById("lunchTab");
const dinnerTab = document.getElementById("dinnerTab");

const breakfastMenu = document.getElementById("breakfastMenu");
const lunchMenu = document.getElementById("lunchMenu");
const dinnerMenu = document.getElementById("dinnerMenu");

// Run menu functionality only on the page containing menu tabs
if (breakfastTab && lunchTab && dinnerTab &&
    breakfastMenu && lunchMenu && dinnerMenu) {

    function showMenu(selectedMenu, selectedTab) {

        breakfastMenu.hidden = true;
        lunchMenu.hidden = true;
        dinnerMenu.hidden = true;

        breakfastTab.classList.remove("active");
        lunchTab.classList.remove("active");
        dinnerTab.classList.remove("active");

        selectedMenu.hidden = false;
        selectedTab.classList.add("active");
    }

    breakfastTab.addEventListener("click", function() {
        showMenu(breakfastMenu, breakfastTab);
    });

    lunchTab.addEventListener("click", function() {
        showMenu(lunchMenu, lunchTab);
    });

    dinnerTab.addEventListener("click", function() {
        showMenu(dinnerMenu, dinnerTab);
    });
}

// =========================
// Scroll To Top Button
// =========================

const scrollToTopButton = document.getElementById("scrollToTop");

if (scrollToTopButton) {

    window.addEventListener("scroll", function() {

        if (window.scrollY > 300) {
            scrollToTopButton.style.display = "flex";
        } else {
            scrollToTopButton.style.display = "none";
        }

    });

    scrollToTopButton.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}

// =========================
// Mobile Navigation
// =========================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    // Open and close mobile menu
    menuToggle.addEventListener("click", function() {

        navLinks.classList.toggle("active");

        if (navLinks.classList.contains("active")) {
            menuToggle.textContent = "✕";
        } else {
            menuToggle.textContent = "☰";
        }

    });

    // Close menu after clicking a navigation link
    navLinks.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {

            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";

        });

    });

}