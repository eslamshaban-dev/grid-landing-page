const menuBtn = document.querySelector(".menu-btn");

function toggleMenu() {
  const isOpen = document.body.classList.toggle("nav-open");

  menuBtn.setAttribute("aria-expanded", isOpen);
  menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

menuBtn.addEventListener("click", toggleMenu);

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
    toggleMenu();
    menuBtn.focus();
  }
});

const navList = document.querySelector(".nav-list");

function closeMenu() {
  if (document.body.classList.contains("nav-open")) {
    toggleMenu();
  }
}

navList.addEventListener("click", function (e) {
  if (e.target.closest(".nav-link")) {
    closeMenu();
  }
});

document.addEventListener("click", function (e) {
  if (!e.target.closest(".header")) {
    closeMenu();
  }
});
