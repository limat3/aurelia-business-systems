(function () {
  // Live IST Clock in macOS Menu Bar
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

  // Platinum / Obsidian Theme Toggle
  const themeBtn = document.getElementById("toggle-theme");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = document.documentElement.classList.toggle("dark-obsidian");
      themeBtn.textContent = isDark ? "Platinum" : "Obsidian";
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

  // Animated Live-UI Loops ("GIF-like" interactive demonstrations)
  const pipelineStages = [
    { stage: "Enquiry", brand: "Kovai Motors", value: "₹2,40,000", badge: "HOT" },
    { stage: "Pitch & Quote", brand: "Verve Retail", value: "₹4,85,000", badge: "SENT" },
    { stage: "Contracted", brand: "Brookefields Mall", value: "₹6,50,000", badge: "SIGNED" },
    { stage: "Live Delivery", brand: "Apex Hospitals", value: "₹9,20,000", badge: "ACTIVE" },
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
            <div class="text-[11px] text-[#F5D076] font-semibold uppercase tracking-wider">${item.stage}</div>
            <div class="text-sm font-bold text-white mt-0.5">${item.brand}</div>
          </div>
          <div class="text-right">
            <div class="text-sm font-bold text-emerald-400">${item.value}</div>
            <span class="inline-block rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2 py-0.5 text-[10px] font-semibold text-[#F5D076]">${item.badge}</span>
          </div>
        </div>
      `;
    }, 2200);
  }

  const autoSteps = [
    "IG Comment 'PRICE' detected → Auto-DM sent in 1.2s",
    "WhatsApp Lead captured → Qualified via 24h Drip Bot",
    "YouTube Channel Synced → Creator Deal linked to CRM",
    "Proposal Share Link opened → Client e-Signed & Tax Invoice issued",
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
