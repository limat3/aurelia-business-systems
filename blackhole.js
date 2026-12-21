(function () {
  const canvas = document.getElementById("blackhole-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let enabled = !window.matchMedia("(pointer: coarse)").matches;
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const colors = [
    "#FFD166", // warm sunlit gold
    "#FF7A59", // ubuntu coral
    "#38BDF8", // macOS sky cyan
    "#FFFFFF", // crisp starlight
    "#C4B5FD", // soft twilight lavender
  ];

  const sparkles = [];
  let lastX = -100;
  let lastY = -100;

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function spawnSparkle(x, y, burst) {
    const count = burst ? 6 : 1;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = burst ? 0.6 + Math.random() * 2.2 : 0.2 + Math.random() * 0.9;
      sparkles.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 10,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.25,
        size: 3 + Math.random() * 6,
        rotation: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.12,
        life: 1,
        decay: 0.022 + Math.random() * 0.02,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    if (sparkles.length > 90) {
      sparkles.splice(0, sparkles.length - 90);
    }
  }

  function drawStar(x, y, size, rotation, alpha, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;

    ctx.beginPath();
    const inner = size * 0.24;
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? size : inner;
      const a = (i * Math.PI) / 4;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  window.addEventListener("mousemove", (e) => {
    if (!enabled) return;
    const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
    if (dist > 7) {
      spawnSparkle(e.clientX, e.clientY, false);
      lastX = e.clientX;
      lastY = e.clientY;
    }
  });

  window.addEventListener("mousedown", (e) => {
    if (!enabled) return;
    spawnSparkle(e.clientX, e.clientY, true);
  });

  const toggleBtn = document.getElementById("toggle-blackhole");
  if (toggleBtn) {
    const syncLabel = () => {
      toggleBtn.textContent = enabled ? "Sparkle: ON" : "Sparkle: OFF";
    };
    syncLabel();
    toggleBtn.addEventListener("click", () => {
      enabled = !enabled;
      syncLabel();
      if (!enabled) {
        sparkles.length = 0;
        ctx.clearRect(0, 0, width, height);
      }
    });
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.x += s.vx;
      s.y += s.vy;
      s.rotation += s.vr;
      s.life -= s.decay;
      if (s.life <= 0) {
        sparkles.splice(i, 1);
        continue;
      }
      drawStar(s.x, s.y, s.size * (0.45 + s.life * 0.55), s.rotation, s.life, s.color);
    }
    requestAnimationFrame(frame);
  }
  frame();
})();
