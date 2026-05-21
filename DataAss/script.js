// Mobile navigation, smooth close behavior, and active state management.
const menuToggle = document.querySelector(".menu-toggle");
const navLinksWrap = document.querySelector(".nav-links");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("[data-section]");
const parallaxLayer = document.querySelector(".parallax-layer");
const tiltItems = document.querySelectorAll("[data-tilt]");
const revealItems = document.querySelectorAll(".reveal-left, .reveal-right, .reveal-up");
const themeToggle = document.querySelector("[data-theme-toggle]");
const themeIcon = document.querySelector(".theme-icon");
const themeText = document.querySelector(".theme-text");
const scrollProgress = document.querySelector(".scroll-progress");

// Persisted dark mode toggle.
const applyTheme = (theme) => {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-mode", isDark);

  if (themeToggle && themeIcon && themeText) {
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    themeIcon.textContent = isDark ? "L" : "D";
    themeText.textContent = isDark ? "Light" : "Dark";
  }
};

const savedTheme = localStorage.getItem("data-assignment-theme") || "light";
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
    localStorage.setItem("data-assignment-theme", nextTheme);
    applyTheme(nextTheme);
  });
}

menuToggle.addEventListener("click", () => {
  const isOpen = navLinksWrap.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinksWrap.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Scroll-triggered entrance animation using Intersection Observer.
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -8% 0px",
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

// Highlight the current section in the fixed navigation while scrolling.
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  {
    threshold: 0.55,
  }
);

sections.forEach((section) => sectionObserver.observe(section));

// Subtle hero parallax background for depth.
const updateParallax = () => {
  if (!parallaxLayer) return;
  const offset = window.scrollY * 0.18;
  parallaxLayer.style.transform = `translate3d(0, ${offset}px, 0)`;
};

const updateScrollProgress = () => {
  if (!scrollProgress) return;
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
};

window.addEventListener("scroll", () => {
  updateParallax();
  updateScrollProgress();
}, { passive: true });
updateParallax();
updateScrollProgress();

// Pointer-tracked 3D tilt effect for cards, buttons, and navigation items.
tiltItems.forEach((item) => {
  item.addEventListener("mousemove", (event) => {
    const rect = item.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((centerY - y) / centerY) * 7;
    const rotateY = ((x - centerX) / centerX) * 7;

    item.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
  });
});
