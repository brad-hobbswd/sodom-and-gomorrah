document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header-inner");
  const nav = document.querySelector(".site-nav");
  const toggle = document.querySelector(".site-nav-toggle");

  if (!header || !nav || !toggle) return;

  // Keep the main destinations visible and group the nine study sections.
  const allLinks = Array.from(nav.querySelectorAll("a"));
  const primaryHrefs = [
    "index.html",
    "introduction.html",
    "contents.html",
    "about-book.html",
    "about-author.html"
  ];
  const primaryLinks = primaryHrefs
    .map(href => allLinks.find(link => link.getAttribute("href") === href))
    .filter(Boolean);
  const studyLinks = allLinks.filter(link => !primaryHrefs.includes(link.getAttribute("href")));
  const hasActiveStudyLink = studyLinks.some(link => link.classList.contains("active"));

  const dropdown = document.createElement("details");
  dropdown.className = "nav-dropdown";
  const summary = document.createElement("summary");
  summary.innerHTML = 'Explore the Study <span class="dropdown-caret" aria-hidden="true"></span>';
  if (hasActiveStudyLink) summary.classList.add("active");
  const menu = document.createElement("div");
  menu.className = "nav-dropdown-menu";
  studyLinks.forEach(link => menu.appendChild(link));
  dropdown.append(summary, menu);

  nav.replaceChildren(...primaryLinks, dropdown);

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
    toggle.classList.remove("is-open");
    nav.classList.remove("is-open");
    dropdown.open = false;
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    toggle.classList.toggle("is-open", !isOpen);
    nav.classList.toggle("is-open", !isOpen);
  });

  nav.addEventListener("click", event => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", event => {
    if (!dropdown.contains(event.target)) dropdown.open = false;
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });
});