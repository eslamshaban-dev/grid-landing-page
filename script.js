const menuBtn = document.querySelector(".menu-btn");

function toggleMenu() {
  const isOpen = document.body.classList.toggle("nav-open");

  menuBtn.setAttribute("aria-expanded", isOpen);
  menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

menuBtn.addEventListener("click", toggleMenu);

// Close the menu with the Escape key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
    toggleMenu();
    menuBtn.focus();
  }
});
