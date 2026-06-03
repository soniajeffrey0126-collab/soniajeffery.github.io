(function () {
  "use strict";

  const menuBtn = document.getElementById("menuBtn");
  const mobileOverlay = document.getElementById("mobileOverlay");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  // Mobile menu
  function closeMobileMenu() {
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    mobileOverlay.classList.remove("open");
    mobileOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function openMobileMenu() {
    menuBtn.classList.add("open");
    menuBtn.setAttribute("aria-expanded", "true");
    mobileOverlay.classList.add("open");
    mobileOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  menuBtn.addEventListener("click", function () {
    if (mobileOverlay.classList.contains("open")) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  mobileLinks.forEach(function (link) {
    link.addEventListener("click", closeMobileMenu);
  });

  // Smooth scroll (offset for mobile header)
  function getScrollOffset() {
    return window.innerWidth <= 768 ? 70 : 0;
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const offset = getScrollOffset();
      const top =
        target.getBoundingClientRect().top + window.pageYOffset - offset;

      window.scrollTo({ top: top, behavior: "smooth" });
    });
  });

  // Active nav link on scroll
  function setActiveNav() {
    const scrollPos = window.scrollY + 200;

    let current = "";
    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  }

  // Scroll reveal for sections
  const revealTargets = document.querySelectorAll(
    ".section, .experience-item, .project-item, .goals-item, .about-profile"
  );

  revealTargets.forEach(function (el) {
    el.classList.add("reveal-on-scroll");
  });

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -50px 0px" }
  );

  revealTargets.forEach(function (el) {
    revealObserver.observe(el);
  });

  // Mobile nav bar background on scroll
  const mobileNavBar = document.querySelector(".mobile-nav-bar");

  function onScroll() {
    setActiveNav();

    if (mobileNavBar && window.scrollY > 50) {
      mobileNavBar.style.boxShadow = "0 10px 30px -10px rgba(2, 12, 27, 0.7)";
    } else if (mobileNavBar) {
      mobileNavBar.style.boxShadow = "none";
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Close mobile menu on resize to desktop
  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  });
})();
