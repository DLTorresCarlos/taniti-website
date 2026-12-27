const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}

const header = document.querySelector(".site-header");

function updateHeader() {
    const isScrolled = window.scrollY > 50;
    header.classList.toggle("scrolled", isScrolled);
}

if (header) {
    window.addEventListener("scroll", updateHeader);
    updateHeader();
}
