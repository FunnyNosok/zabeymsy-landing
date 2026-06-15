// ============================================================
//  Забьёмся — interactivity
// ============================================================

(function () {
  "use strict";

  // --- Reveal on scroll (IntersectionObserver) -------------
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            // small stagger for items revealed together
            entry.target.style.transitionDelay = Math.min(i * 60, 240) + "ms";
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    // Fallback: just show everything
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // --- Mobile menu: close on link click --------------------
  const navToggle = document.getElementById("nav-toggle");
  document.querySelectorAll(".nav__list a").forEach((link) => {
    link.addEventListener("click", () => {
      if (navToggle) navToggle.checked = false;
    });
  });

  // --- Close menu on Escape --------------------------------
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navToggle && navToggle.checked) {
      navToggle.checked = false;
    }
  });

  // --- Dynamic year in footer (if needed later) ------------
  // Kept static to match server-rendered copy.
})();
