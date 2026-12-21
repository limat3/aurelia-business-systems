(function () {
  // Live IST Clock in Header
  const clockEl = document.getElementById("ist-clock");
  function updateClock() {
    if (!clockEl) return;
    const now = new Date();
    clockEl.textContent = now.toLocaleString("en-IN", {
      weekday: "short",
      hour: "numeric",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    });
  }
  updateClock();
  setInterval(updateClock, 15000);

  // Twilight Dark / Warm Daylight Glass Toggle
  const themeBtn = document.getElementById("toggle-theme");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isLight = document.documentElement.classList.toggle("light-slate");
      themeBtn.textContent = isLight ? "Twilight" : "Daylight";
    });
  }

  // Interactive OneDesk 360 Module Tabs
  const tabs = document.querySelectorAll("[data-tab-target]");
  const panels = document.querySelectorAll("[data-tab-panel]");

  function activateTab(targetKey) {
    tabs.forEach((btn) => {
      const active = btn.getAttribute("data-tab-target") === targetKey;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    panels.forEach((panel) => {
      const active = panel.getAttribute("data-tab-panel") === targetKey;
      panel.classList.toggle("active", active);
    });
  }

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-tab-target");
      if (key) activateTab(key);
    });
  });

  // Live Automation Flow Ticker
  const autoSteps = [
    "IG Comment 'PRICE' detected → Auto-DM sent in 1.2s",
    "WhatsApp Lead captured → Qualified via 24h Drip Bot",
    "Student Demo Submitted → Routed to Industry & VC Review",
    "Proposal Share Link signed → GST Tax Invoice issued",
  ];
  let aIdx = 0;
  const autoEl = document.getElementById("live-automation-ticker");
  if (autoEl) {
    setInterval(() => {
      aIdx = (aIdx + 1) % autoSteps.length;
      autoEl.textContent = autoSteps[aIdx];
    }, 2400);
  }

  // Interactive Snap-Cut Video Chapter Jump Controls
  const promoVideo = document.getElementById("dealership-promo-video");
  if (promoVideo) {
    const seekBtns = document.querySelectorAll("[data-seek]");
    seekBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const sec = parseFloat(btn.getAttribute("data-seek") || "0");
        promoVideo.currentTime = sec;
        promoVideo.play().catch(() => {});
      });
    });
  }
})();
