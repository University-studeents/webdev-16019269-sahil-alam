
/* CommunityConnect - Mobile Navigation */
/*home page*/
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




/* Services search and category filters */

const search = document.querySelector("#service-search");
const filters = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".directory-grid .service-card");
const noResults = document.querySelector("#no-results");

if (search && cards.length) {
  let category = "all";

  function updateServices() {
    const query = search.value.trim().toLowerCase();
    let matches = 0;

    cards.forEach(card => {
      const correctCategory =
        category === "all" || card.dataset.category === category;
      const correctSearch = card.textContent.toLowerCase().includes(query);
      const visible = correctCategory && correctSearch;

      card.hidden = !visible;
      if (visible) matches++;
    });

    if (noResults) noResults.hidden = matches > 0;
  }

  search.addEventListener("input", updateServices);

  filters.forEach(button => {
    button.addEventListener("click", () => {
      category = button.dataset.filter;

      filters.forEach(filter => {
        const selected = filter === button;
        filter.classList.toggle("active", selected);
        filter.setAttribute("aria-pressed", String(selected));
      });

      updateServices();
    });
  });
}


/* Events Search and Filters */

{
  const search = document.querySelector("#event-search");
  const date = document.querySelector("#event-date");
  const buttons = document.querySelectorAll(".event-filter");
  const cards = document.querySelectorAll(".events-grid .event-card");
  const empty = document.querySelector("#event-no-results");

  if (search && date && cards.length) {
    let category = "all";

    function updateEvents() {
      let count = 0;
      const query = search.value.trim().toLowerCase();

      cards.forEach(card => {
        const matches =
          (category === "all" ||
           card.dataset.category === category) &&
          (!date.value || card.dataset.date === date.value) &&
          card.textContent.toLowerCase().includes(query);

        card.hidden = !matches;
        if (matches) count++;
      });

      if (empty) empty.hidden = count > 0;
    }

    search.addEventListener("input", updateEvents);
    date.addEventListener("change", updateEvents);

    buttons.forEach(button => {
      button.addEventListener("click", () => {
        category = button.dataset.filter;

        buttons.forEach(b => {
          const active = b === button;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        updateEvents();
      });
    });
  }
}
