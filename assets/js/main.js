const mobileLayout = window.matchMedia("(max-width: 50rem)");
const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const menuBar = document.querySelector(".menu-bar");

function setMenuOpen(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  siteNav.hidden = mobileLayout.matches && !open;
}

function syncLayout() {
  const focusInNav = siteNav.contains(document.activeElement);
  const focusOnToggle = document.activeElement === menuButton;

  menuButton.hidden = !mobileLayout.matches;
  setMenuOpen(false);

  if (mobileLayout.matches && focusInNav) {
    menuButton.focus();
  } else if (!mobileLayout.matches && focusOnToggle) {
    siteNav.querySelector("a").focus();
  }
}

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") === "false");
});

menuBar.addEventListener("click", (event) => {
  if (mobileLayout.matches && event.target.closest("a")) {
    setMenuOpen(false);
  }
});

menuBar.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuButton.focus();
  }
});

menuBar.addEventListener("focusout", (event) => {
  if (event.relatedTarget && !menuBar.contains(event.relatedTarget)) {
    setMenuOpen(false);
  }
});

document.addEventListener("pointerdown", (event) => {
  if (!menuBar.contains(event.target)) {
    setMenuOpen(false);
  }
});

mobileLayout.addEventListener("change", syncLayout);
syncLayout();
