document.addEventListener("DOMContentLoaded", () => {
  const navLinks = Array.from(
    document.querySelectorAll('.main-nav a[href*="#"]'),
  );
  const sections = navLinks
    .map((link) => {
      const hash = link.getAttribute("href").split("#")[1];
      const target = hash ? document.getElementById(hash) : null;
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 160; // Accounts for sticky header height
    let current = null;

    for (const item of sections) {
      if (scrollPos >= item.target.offsetTop) {
        current = item;
      }
    }

    navLinks.forEach((link) => link.classList.remove("active"));
    if (current) {
      current.link.classList.add("active");
    }
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();
});
