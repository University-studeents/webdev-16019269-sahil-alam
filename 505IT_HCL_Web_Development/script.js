
/* CommunityConnect - Mobile Navigation */

const menuBtn = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-navigation");

if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
        const isOpen = menuBtn.getAttribute("aria-expanded") === "true";

        // Toggle menu visibility
        nav.classList.toggle("open", !isOpen);

        // Update accessibility attributes
        menuBtn.setAttribute("aria-expanded", String(!isOpen));
        menuBtn.setAttribute(
            "aria-label",
            isOpen ? "Open navigation menu" : "Close navigation menu"
        );
    });

    // Close menu when a navigation link is selected
    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.setAttribute("aria-label", "Open navigation menu");
        });
    });

    // Close menu when Escape is pressed
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && nav.classList.contains("open")) {
            nav.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.setAttribute("aria-label", "Open navigation menu");
            menuBtn.focus();
        }
    });
}
