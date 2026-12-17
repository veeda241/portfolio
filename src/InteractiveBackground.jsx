import { useEffect, useRef } from 'react';
import './InteractiveBackground.css';

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

const PALETTES = {
  dark: {
    orbs: ['rgba(50, 197, 255, 0.22)', 'rgba(150, 116, 255, 0.24)', 'rgba(242, 115, 236, 0.16)'],
    aurora: [
      ['rgba(50, 197, 255, 0.24)', 'rgba(50, 197, 255, 0)'],
      ['rgba(138, 112, 255, 0.26)', 'rgba(138, 112, 255, 0)'],
      ['rgba(235, 110, 228, 0.20)', 'rgba(235, 110, 228, 0)'],
      ['rgba(80, 235, 198, 0.18)', 'rgba(80, 235, 198, 0)']
    ],
    nodes: ['#64eee5', '#9cb8ff', '#eb96ff'],
    cursorRgb: '116, 224, 255',
    rippleRgb: '125, 232, 255'
  },
  light: {
    orbs: ['rgba(57, 78, 199, 0.15)', 'rgba(18, 148, 160, 0.15)', 'rgba(130, 80, 230, 0.12)'],
    aurora: [
      ['rgba(27, 117, 196, 0.18)', 'rgba(27, 117, 196, 0)'],
      ['rgba(86, 66, 223, 0.18)', 'rgba(86, 66, 223, 0)'],
      ['rgba(180, 61, 180, 0.14)', 'rgba(180, 61, 180, 0)'],
      ['rgba(17, 140, 150, 0.15)', 'rgba(17, 140, 150, 0)']
    ],
    nodes: ['#117d8c', '#394ec7', '#8b3dc7'],
    cursorRgb: '57, 78, 199',
    rippleRgb: '57, 78, 199'
  }
};

function makeParticles(w, h, count) {
  return Array.from({ length: count }, (_, idx) => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 24 + Math.random() * 34;
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      depth: 0.45 + Math.random() * 0.85,
      radius: 1.5 + Math.random() * 2.3,
      phase: Math.random() * Math.PI * 2,
      hueIdx: idx % 3,
      energy: 0
    };
  });
}

export default function InteractiveBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let light = document.documentElement.dataset.mode === 'light';

    const targetCount = () => clamp(Math.round(((width * height) / (1440 * 900)) * 96), 36, 102);

    let particles = makeParticles(width, height, targetCount());
    const ripples = [];
    const sparks = [];

    const buildOrbSprites = palette =>
      palette.orbs.map(color => {
        const s = document.createElement('canvas');
        s.width = 160;
        s.height = 160;
        const sctx = s.getContext('2d');
        const g = sctx.createRadialGradient(80, 80, 0, 80, 80, 80);
        g.addColorStop(0, color);
        g.addColorStop(1, 'transparent');
        sctx.fillStyle = g;
        sctx.fillRect(0, 0, 160, 160);
        return s;
      });

    const orbSprites = {
      dark: buildOrbSprites(PALETTES.dark),
      light: buildOrbSprites(PALETTES.light)
    };

    const pointer = {
      x: width * 0.65,
      y: height * 0.48,
      tx: width * 0.65,
      ty: height * 0.48,
      active: false,
      down: false,
      lastInput: 0
    };

    const scroll = {
      y: window.scrollY,
      lastY: window.scrollY,
      vel: 0
    };

    const resize = () => {
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const desired = targetCount();
      if (particles.length < desired) {
        particles = particles.concat(makeParticles(width, height, desired - particles.length));
      } else if (particles.length > desired) {
        particles.length = desired;
      }
    };

    const spawnRipple = (rx, ry) => {
      const maxR = Math.hypot(width, height) * 0.48;
      ripples.push({
        x: rx,
        y: ry,
        r: 6,
        maxR,
        speed: 520,
        alpha: 0.78
      });
      if (ripples.length > 8) ripples.shift();

      for (let s = 0; s < 12; s++) {
        const ang = (Math.PI * 2 * s) / 12 + (Math.random() - 0.5) * 0.35;
        const spd = 110 + Math.random() * 190;
        sparks.push({
          x: rx,
          y: ry,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 1,
          size: 1.6 + Math.random() * 1.8,
          hueIdx: s % 3
        });
      }
      if (sparks.length > 72) sparks.splice(0, sparks.length - 72);

      const impulseRadius = 260;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - rx;
        const dy = p.y - ry;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < impulseRadius) {
          const factor = (1 - dist / impulseRadius) * 250;
          p.vx += (dx / dist) * factor;
          p.vy += (dy / dist) * factor;
          p.energy = Math.min(1, p.energy + 0.95);
        }
      }
    };

    const onPointerMove = e => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.active = true;
      pointer.lastInput = performance.now();
    };

    const onPointerDown = e => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.active = true;
      pointer.down = true;
      pointer.lastInput = performance.now();
      spawnRipple(e.clientX, e.clientY);
    };

    const onPointerUp = () => {
      pointer.down = false;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.down = false;
    };

    const onScroll = () => {
      const ny = window.scrollY;
      const dy = ny - scroll.lastY;
      scroll.lastY = ny;
      scroll.y = ny;
      scroll.vel = clamp(scroll.vel + dy * 0.5, -180, 180);
    };

    const themeObserver = new MutationObserver(() => {
      light = document.documentElement.dataset.mode === 'light';
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] });

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    let raf = 0;
    let last = 0;
    let simTime = 0;

    const drawOrbs = (pal, t) => {
      const scrollPhase = scroll.y * 0.00075;
      const centers = [
        [0.24 + 0.14 * Math.sin(t * 0.34 + scrollPhase), 0.25 + 0.14 * Math.cos(t * 0.28)],
        [0.76 + 0.12 * Math.cos(t * 0.31 - scrollPhase), 0.38 + 0.15 * Math.sin(t * 0.37)],
        [0.48 + 0.16 * Math.sin(t * 0.26 + 1.4), 0.76 + 0.12 * Math.cos(t * 0.33 + scrollPhase)]
      ];
      const pxShift = (pointer.x / width - 0.5) * 85;
      const pyShift = (pointer.y / height - 0.5) * 70;
      const radius = Math.max(width, height) * 0.52;
      const sprites = light ? orbSprites.light : orbSprites.dark;

      for (let i = 0; i < 3; i++) {
        const cx = centers[i][0] * width + pxShift * (i - 1);
        const cy = centers[i][1] * height + pyShift * (i % 2 ? 1 : -1);
        ctx.drawImage(sprites[i], cx - radius, cy - radius, radius * 2, radius * 2);
      }

      const cursorR = Math.min(width, height) * (pointer.down ? 0.38 : 0.3);
      const cg = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, cursorR);
      const alphaScale = pointer.active ? (pointer.down ? 0.28 : 0.18) : 0.1;
      cg.addColorStop(0, `rgba(${pal.cursorRgb}, ${alphaScale})`);
      cg.addColorStop(1, `rgba(${pal.cursorRgb}, 0)`);
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, cursorR, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawAuroraCurtains = (pal, t) => {
      const steps = width < 700 ? 48 : 76;
      const pxNorm = pointer.x / width;
      const pyNorm = pointer.y / height;
      const scrollDrift = scroll.y * 0.0009;

      for (let r = 0; r < 2; r++) {
        const [topCol, fadeCol] = pal.aurora[r];
        const baseRatio = 0.3 + r * 0.34;
        const speed = 0.65 + r * 0.14;
        const bandH = height * 0.24;

        ctx.beginPath();
        const pts = [];
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const x = u * width;
          const d = u - pxNorm;
          const gauss = Math.exp(-10 * d * d);
          const cursorOffset = 0.14 * (pyNorm - 0.5) * gauss;
          const y =
            height * baseRatio +
            Math.sin(u * 4.5 + t * speed + r * 1.4 + scrollDrift) * height * 0.09 +
            Math.cos(u * 8.0 - t * speed * 0.8 + r) * height * 0.04 +
            cursorOffset * height;
          pts.push([x, y]);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        for (let i = steps; i >= 0; i--) {
          const [x, y] = pts[i];
          const thick = bandH * (0.72 + 0.28 * Math.sin((i / steps) * Math.PI * 2 + t + r));
          ctx.lineTo(x, y + thick);
        }
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, height * (baseRatio - 0.12), 0, height * (baseRatio + 0.36));
        grad.addColorStop(0, topCol);
        grad.addColorStop(1, fadeCol);
        ctx.fillStyle = grad;
        ctx.globalAlpha = 0.58;
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const updateAndDrawFlux = (pal, dt, t) => {
      const forceRadius = pointer.down ? 300 : 230;
      const forceStrength = (pointer.down ? 460 : 250) * 1.4;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.energy *= Math.exp(-dt * 2.3);

        const flowAngle =
          Math.sin(p.x * 0.0028 + t * 0.55) * Math.cos(p.y * 0.0028 - t * 0.42) * Math.PI * 2 +
          Math.sin(t * 0.3 + p.phase) * 0.65;
        const targetVx = Math.cos(flowAngle) * 58 * p.depth;
        const targetVy = Math.sin(flowAngle) * 58 * p.depth;
        p.vx += (targetVx - p.vx) * dt * 2.3;
        p.vy += (targetVy - p.vy) * dt * 2.3;

        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < forceRadius) {
          const falloff = 1 - dist / forceRadius;
          const nx = dx / dist;
          const ny = dy / dist;
          const radialPull = dist > 56 ? 1 : -0.75;
          p.vx += (nx * radialPull - ny * 0.9) * falloff * forceStrength * dt;
          p.vy += (ny * radialPull + nx * 0.9) * falloff * forceStrength * dt;
          p.energy = Math.min(1, Math.max(p.energy, falloff * 0.9));
        }

        p.vy -= scroll.vel * 0.18 * p.depth * dt;

        const spd = Math.hypot(p.vx, p.vy);
        if (spd > 280) {
          p.vx = (p.vx / spd) * 280;
          p.vy = (p.vy / spd) * 280;
        }

        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const pad = 44;
        if (p.x < -pad) p.x = width + pad;
        else if (p.x > width + pad) p.x = -pad;
        if (p.y < -pad) p.y = height + pad;
        else if (p.y > height + pad) p.y = -pad;

        const py = p.y - ((scroll.y * 0.14 * (p.depth - 0.6)) % (height + 80));
        const wrappedY = ((py % (height + 80)) + (height + 80)) % (height + 80) - 40;
        const pulse = 0.74 + 0.26 * Math.sin(t * 2.6 + p.phase);
        const r = p.radius * p.depth * (1 + p.energy * 0.58);
        const color = pal.nodes[p.hueIdx];

        ctx.strokeStyle = color;
        ctx.globalAlpha = (0.52 + p.energy * 0.48) * pulse;
        ctx.lineWidth = Math.max(1.5, r * 0.9);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.x - p.vx * 0.16, wrappedY - p.vy * 0.16);
        ctx.lineTo(p.x, wrappedY);
        ctx.stroke();

        ctx.fillStyle = color;
        ctx.globalAlpha = (0.8 + p.energy * 0.2) * pulse;
        ctx.beginPath();
        ctx.arc(p.x, wrappedY, r, 0, Math.PI * 2);
        ctx.fill();

        if (p.energy > 0.18) {
          ctx.globalAlpha = p.energy * 0.3 * pulse;
          ctx.beginPath();
          ctx.arc(p.x, wrappedY, r * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const drawRipples = (pal, dt) => {
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += rp.speed * dt;
        rp.alpha = Math.max(0, (1 - rp.r / rp.maxR) * 0.76);
        if (rp.r >= rp.maxR || rp.alpha <= 0.01) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${pal.rippleRgb}, ${rp.alpha})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();

        if (rp.r > 28) {
          ctx.strokeStyle = `rgba(${pal.rippleRgb}, ${rp.alpha * 0.45})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r * 0.65, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vx *= Math.exp(-dt * 3.4);
        sp.vy *= Math.exp(-dt * 3.4);
        sp.life -= dt * 1.7;
        if (sp.life <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = pal.nodes[sp.hueIdx];
        ctx.globalAlpha = sp.life * 0.9;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * sp.life, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = now => {
      raf = requestAnimationFrame(tick);
      if (document.hidden) {
        last = now;
        return;
      }
      const dt = last ? clamp((now - last) / 1000, 0.001, 0.05) : 1 / 60;
      last = now;

      simTime += dt;
      if (!pointer.active || now - pointer.lastInput > 4500) {
        pointer.tx = width * (0.5 + 0.32 * Math.sin(simTime * 0.44));
        pointer.ty = height * (0.46 + 0.24 * Math.cos(simTime * 0.33));
        if (now - pointer.lastInput > 4500) pointer.active = false;
      }
      const follow = 1 - Math.exp(-dt * 28);
      pointer.x += (pointer.tx - pointer.x) * follow;
      pointer.y += (pointer.ty - pointer.y) * follow;
      scroll.vel *= Math.exp(-dt * 5.5);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const pal = light ? PALETTES.light : PALETTES.dark;
      drawOrbs(pal, simTime);
      drawAuroraCurtains(pal, simTime);
      updateAndDrawFlux(pal, dt, simTime);
      drawRipples(pal, dt);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="interactive-bg" aria-hidden="true">
      <canvas ref={canvasRef} className="interactive-bg__canvas" />
    </div>
  );
}
