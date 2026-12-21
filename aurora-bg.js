(function () {
  const canvas = document.getElementById("aurora-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  let mouseX = w * 0.5;
  let mouseY = h * 0.35;
  let targetX = mouseX;
  let targetY = mouseY;

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  window.addEventListener(
    "mousemove",
    (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    },
    { passive: true }
  );

  // Flowing Silk Aurora Ribbons (Plum, Flame Orange, Electric Cyan, Magenta)
  const ribbons = [
    { color: "249, 115, 22", amp: 95, freq: 0.0018, speed: 0.00055, yBase: 0.24, alpha: 0.22, width: 220 },
    { color: "56, 189, 248", amp: 115, freq: 0.0015, speed: -0.00048, yBase: 0.44, alpha: 0.21, width: 250 },
    { color: "217, 70, 239", amp: 105, freq: 0.0021, speed: 0.00042, yBase: 0.66, alpha: 0.19, width: 230 },
    { color: "255, 158, 68", amp: 80, freq: 0.0024, speed: -0.00062, yBase: 0.84, alpha: 0.17, width: 190 },
  ];

  // Subtle ambient energy orbs that drift and gently respond to cursor
  const orbs = [
    { x: 0.16, y: 0.2, r: 0.34, color: "249, 115, 22", speed: 0.00032, phase: 0 },
    { x: 0.84, y: 0.26, r: 0.36, color: "56, 189, 248", speed: 0.00028, phase: 2.1 },
    { x: 0.56, y: 0.82, r: 0.32, color: "217, 70, 239", speed: 0.00035, phase: 4.2 },
  ];

  function drawFrame(t) {
    // Smooth cursor lerp
    mouseX += (targetX - mouseX) * 0.05;
    mouseY += (targetY - mouseY) * 0.05;

    const isLight = document.documentElement.classList.contains("light-slate");
    ctx.clearRect(0, 0, w, h);

    const alphaScale = isLight ? 0.45 : 1.0;

    // 1. Drifting Silk Aurora Orbs
    ctx.globalCompositeOperation = isLight ? "source-over" : "screen";
    for (const o of orbs) {
      const driftX = Math.sin(t * o.speed + o.phase) * w * 0.08;
      const driftY = Math.cos(t * o.speed * 0.9 + o.phase) * h * 0.07;
      const pullX = (mouseX - w * 0.5) * 0.09;
      const pullY = (mouseY - h * 0.5) * 0.09;
      const cx = o.x * w + driftX + pullX;
      const cy = o.y * h + driftY + pullY;
      const rad = Math.max(w, h) * o.r;

      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      grad.addColorStop(0, `rgba(${o.color}, ${(0.24 * alphaScale).toFixed(3)})`);
      grad.addColorStop(0.5, `rgba(${o.color}, ${(0.08 * alphaScale).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${o.color}, 0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    // 2. Luminous Silk Mesh Waves reacting smoothly to mouse position
    const steps = 40;
    for (let rIdx = 0; rIdx < ribbons.length; rIdx++) {
      const r = ribbons[rIdx];
      const baseY = r.yBase * h;

      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const x = (i / steps) * w;
        const dx = x - mouseX;
        const dy = baseY - mouseY;
        const dist = Math.hypot(dx, dy);
        // Smooth wave bend pulled gently toward cursor
        const cursorInfluence = Math.exp(-(dist * dist) / (2 * 280 * 280)) * 58 * (mouseY > baseY ? 1 : -1);
        const wave =
          Math.sin(x * r.freq + t * r.speed + rIdx * 1.4) * r.amp +
          Math.cos(x * r.freq * 1.9 - t * r.speed * 1.3) * (r.amp * 0.35) +
          cursorInfluence;
        const y = baseY + wave;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.lineWidth = r.width;
      ctx.lineCap = "round";
      ctx.strokeStyle = `rgba(${r.color}, ${(r.alpha * alphaScale * 0.55).toFixed(3)})`;
      ctx.stroke();

      // Razor-thin luminous silk edge highlight
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = `rgba(${r.color}, ${(r.alpha * alphaScale * 1.9).toFixed(3)})`;
      ctx.stroke();
    }

    // 3. Soft interactive cursor aura glow
    const aura = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 210);
    aura.addColorStop(0, `rgba(255, 158, 68, ${(0.12 * alphaScale).toFixed(3)})`);
    aura.addColorStop(0.55, `rgba(56, 189, 248, ${(0.07 * alphaScale).toFixed(3)})`);
    aura.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, w, h);

    ctx.globalCompositeOperation = "source-over";

    if (!reduceMotion) {
      requestAnimationFrame(drawFrame);
    }
  }

  requestAnimationFrame(drawFrame);
})();
