
const nav = document.querySelector('nav[aria-label="Main navigation"]');
const menuButton = document.querySelector(".menu");

function setMenuOpen(isOpen) {
  if (!nav || !menuButton) return;
  nav.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
}

menuButton?.addEventListener("click", () => {
  const isOpen = nav?.classList.contains("open") ?? false;
  setMenuOpen(!isOpen);
});

nav?.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    setMenuOpen(false);
  }
});
