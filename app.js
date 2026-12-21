(function () {
  // Twilight Dark / Warm Daylight Glass Toggle
  const themeBtn = document.getElementById("toggle-theme");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isLight = document.documentElement.classList.toggle("light-slate");
      themeBtn.textContent = isLight ? "Twilight" : "Daylight";
    });
  }

  // Smooth Scroll Reveal
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Interactive Snap-Cut Video Chapter Jump Controls
  const promoVideo = document.getElementById("dealership-promo-video");
  if (promoVideo) {
    document.querySelectorAll("[data-seek]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sec = parseFloat(btn.getAttribute("data-seek") || "0");
        promoVideo.currentTime = sec;
        promoVideo.play().catch(() => {});
      });
    });
  }

  // Corporate Domain Expertise Tab Switcher
  const corpTabs = document.querySelectorAll("[data-corp-tab]");
  const corpPanels = document.querySelectorAll("[data-corp-panel]");
  corpTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-corp-tab");
      corpTabs.forEach((t) => {
        const active = t.getAttribute("data-corp-tab") === target;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      corpPanels.forEach((p) => {
        p.classList.toggle("active", p.getAttribute("data-corp-panel") === target);
      });
    });
  });
})();
