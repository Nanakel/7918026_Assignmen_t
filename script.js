const menuToggle = document.querySelector("#menu-toggle");
const siteNav = document.querySelector("#site-nav");
const themeToggle = document.querySelector("#theme-toggle");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  siteNav.classList.toggle("is-open", !isExpanded);
  menuToggle.textContent = isExpanded ? "Menu" : "Close menu";
});

themeToggle.addEventListener("click", () => {
  const isDarkMode = document.body.classList.toggle("dark-mode");
  themeToggle.setAttribute("aria-pressed", String(isDarkMode));
  themeToggle.textContent = isDarkMode ? "Light mode" : "Dark mode";
});
