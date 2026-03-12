document.addEventListener("DOMContentLoaded", function () {
  // Ambil elemen yang dibutuhkan
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const navOverlay = document.querySelector(".nav-overlay");
  const navLinks = document.querySelectorAll(".nav-link");
  const navbar = document.querySelector(".navbar");
  const body = document.body;

  // Function untuk buka/tutup menu
  function toggleMenu() {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
    navOverlay.classList.toggle("active");
    body.classList.toggle("menu-open");
  }

  // Event: Klik hamburger button
  hamburger.addEventListener("click", toggleMenu);

  // Event: Klik overlay (area gelap)
  navOverlay.addEventListener("click", toggleMenu);

  // Event: Klik salah satu nav link
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // Kalau link adalah anchor (#about, #menu, dll)
      if (href && href.startsWith("#")) {
        e.preventDefault(); // Prevent default jump

        const targetId = href.substring(1); // Ambil id tanpa #
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
          // Tutup menu dulu (kalau mobile)
          if (navMenu.classList.contains("active")) {
            toggleMenu();
          }

          // Smooth scroll ke section
          targetSection.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    });
  });

  // Tambahkan CSS via JavaScript untuk prevent scroll
  const style = document.createElement("style");
  style.textContent = `
    body.menu-open {
      overflow: hidden;
    }
  `;
  document.head.appendChild(style);

  // Ubah style navbar pas scroll
  window.addEventListener("scroll", function () {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
});

// Auto update year di footer
document.getElementById("year").textContent = new Date().getFullYear();
