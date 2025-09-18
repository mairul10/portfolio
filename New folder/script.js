document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger-icon");
  const sideMenu = document.querySelector("#section-menu .menu-container");
  const links = document.querySelectorAll(".nav-item a");

  function toggleMenu() {
    sideMenu.classList.toggle("is-open");
  }

  hamburger?.addEventListener("click", toggleMenu);

  links.forEach(link => {
    link.addEventListener("click", () => {
      sideMenu.classList.remove("is-open");
    });
  });
});
