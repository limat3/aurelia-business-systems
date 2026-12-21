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

  // Navy Dark / Slate Light Toggle
  const themeBtn = document.getElementById("toggle-theme");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isLight = document.documentElement.classList.toggle("light-slate");
      themeBtn.textContent = isLight ? "Navy Dark" : "Slate Light";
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

  // Live Pipeline Ticker
  const pipelineStages = [
    { stage: "ENGINE 01 · ENQUIRY", brand: "Kovai Motors", value: "₹2,40,000", badge: "HOT" },
    { stage: "ENGINE 01 · RETAINER", brand: "Verve Retail", value: "₹4,85,000", badge: "ACTIVE" },
    { stage: "ENGINE 02 · DEMO DAY", brand: "Cohort 01 Finalists", value: "Industry Briefs", badge: "VETTED" },
    { stage: "ENGINE 02 · VC ACCESS", brand: "Thesis-Aligned Intros", value: "Founder Track", badge: "CURATED" },
  ];
  let pIdx = 0;
  const pipeEl = document.getElementById("live-pipeline-ticker");
  if (pipeEl) {
    setInterval(() => {
      pIdx = (pIdx + 1) % pipelineStages.length;
      const item = pipelineStages[pIdx];
      pipeEl.innerHTML = `
        <div class="flex items-center justify-between gap-3">
          <div>
            <div class="text-[10px] font-mono-label text-[#38BDF8] font-medium uppercase tracking-wider">${item.stage}</div>
            <div class="text-sm font-semibold mt-0.5">${item.brand}</div>
          </div>
          <div class="text-right">
            <div class="text-sm font-semibold text-[#E5B95C]">${item.value}</div>
            <span class="inline-block rounded border border-[#E5B95C]/35 bg-[#E5B95C]/10 px-2 py-0.5 text-[10px] font-mono-label text-[#E5B95C]">${item.badge}</span>
          </div>
        </div>
      `;
    }, 2400);
  }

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
})();
