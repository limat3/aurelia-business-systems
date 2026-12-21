(function () {
  const canvas = document.getElementById("aurora-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  const PALETTE = [
    { r: 56, g: 189, b: 248 },  // electric cyan
    { r: 249, g: 115, b: 22 },  // flame orange
    { r: 217, g: 70, b: 239 },  // magenta rim
    { r: 255, g: 179, b: 107 }, // warm amber
  ];

  const mouse = { x: -9999, y: -9999, active: false };
  const LINK_DIST = 148;
  const CURSOR_LINK_DIST = 185;

  function calcCount() {
    const area = w * h;
    return Math.max(42, Math.min(92, Math.round(area / 19500)));
  }

  let nodes = [];
  function seedNodes() {
    const count = calcCount();
    nodes = [];
    for (let i = 0; i < count; i++) {
      const col = PALETTE[i % PALETTE.length];
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.48,
        vy: (Math.random() - 0.5) * 0.48,
        radius: 1.8 + Math.random() * 2.1,
        pulse: Math.random() * Math.PI * 2,
        color: col,
      });
    }
  }

  seedNodes();

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    seedNodes();
  });

  window.addEventListener(
    "mousemove",
    (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    },
    { passive: true }
  );

  window.addEventListener("mouseleave", () => {
    mouse.active = false;
  });

  function draw() {
    const isLight = document.documentElement.classList.contains("light-slate");
    ctx.clearRect(0, 0, w, h);

    const lineAlphaScale = isLight ? 0.48 : 0.72;
    const nodeAlphaScale = isLight ? 0.72 : 0.92;
    const now = performance.now() * 0.0022;

    // Move nodes smoothly
    for (const n of nodes) {
      if (!reduceMotion) {
        n.x += n.vx;
        n.y += n.vy;

        // Gentle bounce inside viewport
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        // Subtle elastic attraction toward active cursor
        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < CURSOR_LINK_DIST && dist > 36) {
            n.x += (dx / dist) * 0.35;
            n.y += (dy / dist) * 0.35;
          }
        }
      }
    }

    // Draw connecting constellation lines
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < LINK_DIST) {
          const strength = (1 - dist / LINK_DIST) * 0.36 * lineAlphaScale;
          const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
          grad.addColorStop(0, `rgba(${a.color.r}, ${a.color.g}, ${a.color.b}, ${strength.toFixed(3)})`);
          grad.addColorStop(1, `rgba(${b.color.r}, ${b.color.g}, ${b.color.b}, ${strength.toFixed(3)})`);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Dynamic laser threads snapping straight to the cursor
      if (mouse.active) {
        const dx = mouse.x - a.x;
        const dy = mouse.y - a.y;
        const dist = Math.hypot(dx, dy);
        if (dist < CURSOR_LINK_DIST) {
          const s = (1 - dist / CURSOR_LINK_DIST) * 0.62 * lineAlphaScale;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${a.color.r}, ${a.color.g}, ${a.color.b}, ${s.toFixed(3)})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
      }
    }

    // Draw crisp glowing nodes
    for (const n of nodes) {
      const breathe = 0.78 + 0.22 * Math.sin(now + n.pulse);
      const r = n.radius * breathe;

      // Soft outer halo
      ctx.beginPath();
      ctx.arc(n.x, n.y, r * 3.2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${n.color.r}, ${n.color.g}, ${n.color.b}, ${(0.12 * nodeAlphaScale).toFixed(3)})`;
      ctx.fill();

      // Core node
      ctx.beginPath();
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${n.color.r}, ${n.color.g}, ${n.color.b}, ${(0.9 * nodeAlphaScale).toFixed(3)})`;
      ctx.fill();
    }

    // Subtle cursor node dot
    if (mouse.active) {
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 2.6, 0, Math.PI * 2);
      ctx.fillStyle = isLight ? "rgba(249, 115, 22, 0.75)" : "rgba(255, 255, 255, 0.85)";
      ctx.fill();
    }

    if (!reduceMotion) {
      requestAnimationFrame(draw);
    }
  }

  requestAnimationFrame(draw);
})();
