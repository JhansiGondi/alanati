

function initializeMobileMenu() {
  const toggleBtn = document.getElementById('menuToggle');
  const closeBtn = document.getElementById('menuClose');
  const menu = document.getElementById('mobileMenu');

  if (!toggleBtn || !closeBtn || !menu) return;

  toggleBtn.addEventListener('click', () => {
    menu.classList.remove('slide-hidden');
    menu.classList.add('slide-visible');
  });

  closeBtn.addEventListener('click', () => {
    menu.classList.remove('slide-visible');
    menu.classList.add('slide-hidden');
  });
}


document.addEventListener("DOMContentLoaded", () => {
  const loadPartial = async (selector, file, callback) => {
    const res = await fetch(file);
    const html = await res.text();
    document.querySelector(selector).innerHTML = html;

    if (typeof callback === 'function') callback();
  };

  loadPartial("#header", "/header.html", () => {
    // Run this after header is injected
    if (typeof initializeMobileMenu === "function") {
      initializeMobileMenu();
    }
  });

  loadPartial("#footer", "/footer.html");
});
