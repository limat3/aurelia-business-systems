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
        const isActive = p.getAttribute("data-corp-panel") === target;
        p.classList.toggle("active", isActive);
        p.hidden = !isActive;
      });
    });
  });

  // Scroll-Driven Banner -> Top-Left Navbar Logo Morph
  const heroBanner = document.getElementById("hero-banner-morph");
  const navBrand = document.getElementById("nav-brand");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (heroBanner && navBrand && !reduceMotion) {
    let ticking = false;

    const updateMorph = () => {
      const bannerHeight = heroBanner.offsetHeight || 360;
      const start = 20;
      const end = Math.max(220, bannerHeight * 0.82);
      const y = window.scrollY || 0;
      const raw = (y - start) / (end - start);
      const p = Math.max(0, Math.min(1, raw));
      // Smooth cubic ease-out
      const e = 1 - Math.pow(1 - p, 3);

      // Hero banner shrinks & glides gently toward top-left while fading out
      const bScale = 1 - e * 0.72;
      const bX = -e * 18;
      const bY = -e * 28;
      const bOpacity = Math.max(0, 1 - Math.pow(p, 1.35) * 1.15);

      heroBanner.style.transform = `translate3d(${bX.toFixed(1)}px, ${bY.toFixed(1)}px, 0) scale(${bScale.toFixed(3)})`;
      heroBanner.style.opacity = bOpacity.toFixed(3);

      // Top-left logo & company name stays hidden until scroll begins, then morphs in cleanly
      const nProgress = Math.max(0, Math.min(1, (p - 0.32) / 0.68));
      const ne = 1 - Math.pow(1 - nProgress, 3);
      const nScale = 0.84 + ne * 0.16;
      const nX = -12 + ne * 12;
      const nY = 4 - ne * 4;

      navBrand.style.opacity = ne.toFixed(3);
      navBrand.style.transform = `translate3d(${nX.toFixed(1)}px, ${nY.toFixed(1)}px, 0) scale(${nScale.toFixed(3)})`;
      navBrand.classList.toggle("is-morphed", ne > 0.2);

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateMorph);
      }
    };

    updateMorph();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  }

  // Left-Side Vertical Milestone Progress Rail
  const milestoneFill = document.getElementById("milestone-fill");
  const milestoneItems = Array.from(document.querySelectorAll(".milestone-item"));
  if (milestoneFill && milestoneItems.length) {
    const sections = milestoneItems
      .map((item) => ({
        item,
        el: document.getElementById(item.getAttribute("data-milestone") || ""),
      }))
      .filter((s) => s.el);

    let mTicking = false;
    const updateMilestones = () => {
      const scrollTop = window.scrollY || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(100, (scrollTop / maxScroll) * 100));
      milestoneFill.style.height = `${pct.toFixed(1)}%`;

      const anchorY = scrollTop + window.innerHeight * 0.34;
      let activeIdx = 0;
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].el.offsetTop <= anchorY) {
          activeIdx = i;
        }
      }
      if (scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 40) {
        activeIdx = sections.length - 1;
      }

      sections.forEach((s, idx) => {
        s.item.classList.toggle("is-active", idx === activeIdx);
        s.item.classList.toggle("is-passed", idx < activeIdx);
      });
      mTicking = false;
    };

    const onMilestoneScroll = () => {
      if (!mTicking) {
        mTicking = true;
        requestAnimationFrame(updateMilestones);
      }
    };

    updateMilestones();
    window.addEventListener("scroll", onMilestoneScroll, { passive: true });
    window.addEventListener("resize", onMilestoneScroll, { passive: true });
  }
})();
