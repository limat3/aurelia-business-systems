(function () {
  const canvas = document.getElementById("blackhole-canvas");
  if (!canvas) return;

  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  if (isTouch) {
    canvas.style.display = "none";
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  let enabled = true;
  document.body.classList.add("blackhole-active");

  const mouse = {
    x: width * 0.5,
    y: height * 0.4,
    tx: width * 0.5,
    ty: height * 0.4,
    speed: 0,
    hoverInteractive: false,
    pulse: 0,
  };

  const particles = [];
  const PARTICLE_COUNT = 70;

  function spawnParticle(nearMouse = false) {
    const angle = Math.random() * Math.PI * 2;
    const dist = nearMouse
      ? 28 + Math.random() * 140
      : Math.random() * Math.max(width, height) * 0.65;
    const cx = nearMouse ? mouse.x : width * 0.5;
    const cy = nearMouse ? mouse.y : height * 0.5;
    const palette = ["#38bdf8", "#818cf8", "#c084fc", "#fbbf24", "#e0f2fe"];
    return {
      x: cx + Math.cos(angle) * dist,
      y: cy + Math.sin(angle) * dist,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      size: 1 + Math.random() * 1.9,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 0.35 + Math.random() * 0.55,
      orbitBias: (Math.random() > 0.5 ? 1 : 0.85) * 0.04,
    };
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(spawnParticle(false));
  }

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener("mousemove", (e) => {
    mouse.tx = e.clientX;
    mouse.ty = e.clientY;
    const target = e.target;
    mouse.hoverInteractive = Boolean(
      target &&
        target.closest &&
        target.closest("a, button, .dock-tab, [role='tab']")
    );
  });

  window.addEventListener("mousedown", () => {
    mouse.pulse = 1;
    for (let i = 0; i < 8; i++) {
      particles[Math.floor(Math.random() * particles.length)] = spawnParticle(true);
    }
  });

  const toggleBtn = document.getElementById("toggle-blackhole");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      enabled = !enabled;
      document.body.classList.toggle("blackhole-active", enabled);
      canvas.style.display = enabled ? "block" : "none";
      toggleBtn.textContent = enabled ? "Blackhole Pointer: ON" : "Blackhole Pointer: OFF";
    });
  }

  let tick = 0;
  function animate() {
    requestAnimationFrame(animate);
    if (!enabled) return;

    tick += 0.035;
    const dxm = mouse.tx - mouse.x;
    const dym = mouse.ty - mouse.y;
    mouse.speed = Math.min(30, Math.hypot(dxm, dym));
    mouse.x += dxm * 0.24;
    mouse.y += dym * 0.24;
    mouse.pulse *= 0.9;

    ctx.clearRect(0, 0, width, height);

    // Gravitational particles swirling into event horizon
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const dist = Math.hypot(dx, dy);

      if (dist < 11) {
        particles[i] = spawnParticle(true);
        continue;
      }

      if (dist < 260) {
        const force = (260 - dist) / 260;
        const nx = dx / dist;
        const ny = dy / dist;
        // Tangential swirl + inward pull
        p.vx += nx * force * 0.42 - ny * force * 0.55;
        p.vy += ny * force * 0.42 + nx * force * 0.55;
      }

      p.vx *= 0.92;
      p.vy *= 0.92;
      p.x += p.vx;
      p.y += p.vy;

      // Wrap far offscreen particles
      if (p.x < -30 || p.x > width + 30 || p.y < -30 || p.y > height + 30) {
        particles[i] = spawnParticle(false);
        continue;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = dist < 220 ? Math.min(0.95, p.alpha + 0.25) : p.alpha * 0.5;
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    const baseRadius = mouse.hoverInteractive ? 16 : 12;
    const pulseBoost = mouse.pulse * 18;

    // Outer gravitational lensing glow
    const halo = ctx.createRadialGradient(
      mouse.x,
      mouse.y,
      baseRadius * 0.5,
      mouse.x,
      mouse.y,
      42 + pulseBoost
    );
    halo.addColorStop(0, "rgba(0, 0, 0, 0.95)");
    halo.addColorStop(0.32, "rgba(251, 191, 36, 0.55)");
    halo.addColorStop(0.55, "rgba(99, 102, 241, 0.4)");
    halo.addColorStop(0.78, "rgba(56, 189, 248, 0.16)");
    halo.addColorStop(1, "rgba(56, 189, 248, 0)");

    ctx.beginPath();
    ctx.arc(mouse.x, mouse.y, 42 + pulseBoost, 0, Math.PI * 2);
    ctx.fillStyle = halo;
    ctx.fill();

    // Swirling accretion disk arcs
    ctx.save();
    ctx.translate(mouse.x, mouse.y);
    ctx.rotate(tick * 1.4);

    ctx.beginPath();
    ctx.ellipse(0, 0, baseRadius + 11 + pulseBoost * 0.4, baseRadius + 4, 0.35, 0, Math.PI * 1.45);
    ctx.strokeStyle = "rgba(251, 191, 36, 0.85)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.rotate(-tick * 2.2);
    ctx.beginPath();
    ctx.ellipse(0, 0, baseRadius + 8 + pulseBoost * 0.25, baseRadius + 3, -0.6, 0, Math.PI * 1.35);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.88)";
    ctx.lineWidth = 1.7;
    ctx.stroke();
    ctx.restore();

    // Singularity Event Horizon Core
    ctx.beginPath();
    ctx.arc(mouse.x, mouse.y, baseRadius * 0.62, 0, Math.PI * 2);
    ctx.fillStyle = "#020308";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
    ctx.stroke();

    // Click shockwave ring
    if (mouse.pulse > 0.05) {
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, baseRadius + (1 - mouse.pulse) * 58, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(56, 189, 248, ${mouse.pulse * 0.7})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  animate();
})();
