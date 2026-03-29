document.documentElement.classList.add("js");

const revealElements = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;
const supportsIntersectionObserver = "IntersectionObserver" in window;

if (!prefersReducedMotion && supportsIntersectionObserver) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => observer.observe(el));

  // Safety fallback: if elements haven't revealed after 3s (slow mobile),
  // force them visible to prevent blank page.
  setTimeout(() => {
    revealElements.forEach((el) => {
      if (!el.classList.contains("show")) {
        el.classList.add("show");
      }
    });
  }, 3000);
} else {
  // Keep content visible when motion is reduced or feature support is missing.
  revealElements.forEach((el) => el.classList.add("show"));
}

const categoryNav = document.querySelector(".category-nav");
const categoryBlocks = document.querySelectorAll(".category-block");

if (categoryNav && categoryBlocks.length) {
  const filterButtons = categoryNav.querySelectorAll(".category-tab-btn");

  const setFilter = (filterKey) => {
    filterButtons.forEach((btn) => {
      const isActive = btn.dataset.filter === filterKey;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    categoryBlocks.forEach((block) => {
      const blockKey = block.dataset.categoryKey;
      const shouldShow = filterKey === "all" || blockKey === filterKey;
      block.classList.toggle("is-hidden", !shouldShow);
    });
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filterKey = btn.dataset.filter;
      setFilter(filterKey);
    });
  });

  // Keep initial state aligned with whichever tab is marked active in HTML.
  const initialActive = categoryNav.querySelector(".category-tab-btn.is-active");
  const initialFilter = initialActive ? initialActive.dataset.filter : "all";
  setFilter(initialFilter);
}
