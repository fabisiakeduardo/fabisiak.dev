"use client";

import { useEffect, useRef } from "react";

// Floating monochrome 3D point-cloud sculpture directly on pure black (no boxes,
// no borders, no decorative labels). Pauses off-screen and under reduced motion.
const TAU = Math.PI * 2;

function seed(n) {
  let s = n >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function buildPoints(slug) {
  const rand = seed(slug === "mitsy" ? 101 : slug === "naia" ? 202 : 303);
  const pts = [];

  if (slug === "mitsy") {
    // Luminous galaxy-sphere of clustered community nodes + outer spiral halo.
    const count = 4200;
    for (let i = 0; i < count; i += 1) {
      const arm = i % 5;
      const t = Math.pow(rand(), 0.68);
      const r = 0.1 + t * 1.42;
      const angle = (arm / 5) * TAU + r * 3.1 + (rand() - 0.5) * (0.38 + t * 0.55);
      const y = (rand() - 0.5) * (0.34 * (1 - t * 0.6));
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const bright = rand() < 0.14 ? 1 : 0.45 + (1 - t) * 0.55;
      const warm = rand() < 0.08;
      pts.push({ x, y, z, s: rand() < 0.14 ? 2.1 : 1.25, b: bright, warm });
    }
    return pts;
  }

  if (slug === "naia") {
    // Flowing 3D harmonic wave ribbon of thousands of crisp light points.
    const cols = 76;
    const rows = 52;
    for (let ix = 0; ix < cols; ix += 1) {
      for (let iz = 0; iz < rows; iz += 1) {
        const u = (ix / (cols - 1)) * 2 - 1;
        const v = (iz / (rows - 1)) * 2 - 1;
        const dist = Math.hypot(u, v);
        if (dist > 1.18) continue;
        const x = u * 1.5 + (rand() - 0.5) * 0.015;
        const z = v * 1.25 + (rand() - 0.5) * 0.015;
        const y = Math.sin(u * 3.8 + v * 1.4) * 0.32 + Math.cos(v * 4.2 - u * 1.6) * 0.22;
        const fade = Math.max(0, 1 - dist / 1.18);
        pts.push({ x, y, z, s: 1.1 + fade * 0.95, b: 0.38 + fade * 0.62, u, v, wave: true });
      }
    }
    return pts;
  }

  // ViaNova: precision interlocking 3D torus-knot / twin security vault rings.
  const count = 4400;
  for (let i = 0; i < count; i += 1) {
    const ring = i % 2;
    const u = (i / count) * TAU * 13 + rand() * 0.05;
    const v = rand() * TAU;
    const R = ring === 0 ? 0.98 : 0.64;
    const tube = (ring === 0 ? 0.25 : 0.14) * (0.72 + rand() * 0.32);
    const cx = (R + tube * Math.cos(v)) * Math.cos(u);
    const cy = (R + tube * Math.cos(v)) * Math.sin(u);
    const cz = tube * Math.sin(v);
    const x = ring === 0 ? cx : cx;
    const y = ring === 0 ? cy : cz;
    const z = ring === 0 ? cz : cy;
    pts.push({ x, y, z, s: rand() < 0.12 ? 2.0 : 1.2, b: 0.45 + rand() * 0.55, warm: ring === 1 && rand() < 0.18 });
  }
  return pts;
}

export default function ProjectVisual({ slug, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const pts = buildPoints(slug);
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let t = 0;
    let last = performance.now();
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const onPointer = (event) => {
      pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
    };

    const draw = (dt) => {
      t += dt;
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3.5);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3.5);
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const scale = Math.min(w, h) * 0.42;

      // Delicate orbital aerospace reticle framing the 3D point cloud.
      const ringR = scale * 1.48;
      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, ringR, 0, TAU);
      ctx.stroke();

      ctx.setLineDash([2, 8]);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
      ctx.beginPath();
      ctx.arc(cx, cy, ringR * 1.18, 0, TAU);
      ctx.stroke();
      ctx.setLineDash([]);

      // Tiny cardinal crosshair ticks on the outer reticle.
      ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
      const tick = 5;
      for (let k = 0; k < 4; k += 1) {
        const a = (k * Math.PI) / 2;
        const x0 = cx + Math.cos(a) * (ringR - tick);
        const y0 = cy + Math.sin(a) * (ringR - tick);
        const x1 = cx + Math.cos(a) * (ringR + tick);
        const y1 = cy + Math.sin(a) * (ringR + tick);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }

      // Single crisp micro-satellite gliding smoothly around the reticle.
      const satA = t * 0.35 + (slug === "mitsy" ? 0 : slug === "naia" ? 2.1 : 4.2);
      const satX = cx + Math.cos(satA) * ringR;
      const satY = cy + Math.sin(satA) * ringR;
      ctx.fillStyle = "#ffb454";
      ctx.beginPath();
      ctx.arc(satX, satY, 2.3, 0, TAU);
      ctx.fill();
      ctx.restore();
      const rotY = t * (slug === "mitsy" ? 0.18 : slug === "naia" ? 0.12 : 0.22) + pointer.x * 0.38;
      const rotX = (slug === "mitsy" ? 0.58 : slug === "naia" ? 0.52 : 0.42 + Math.sin(t * 0.2) * 0.12) + pointer.y * 0.24;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const fov = 3.6;

      for (let i = 0; i < pts.length; i += 1) {
        const p = pts[i];
        let py = p.y;
        if (p.wave) {
          py = Math.sin(p.u * 3.8 + t * 0.9 + p.v * 1.4) * 0.3 + Math.cos(p.v * 4.2 - t * 0.7 - p.u * 1.6) * 0.2;
        }
        // Rotate around Y then X
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;

        const persp = fov / (fov + z2 + 1.4);
        const sx = cx + x1 * scale * persp;
        const sy = cy + y2 * scale * persp;
        const depth = Math.max(0.14, Math.min(1, (1.6 - z2) / 2.8));
        const shimmer = 0.86 + 0.14 * Math.sin(t * 2.1 + i * 0.37);
        const alpha = Math.min(1, depth * p.b * shimmer * 1.18);
        const r = Math.max(0.85, p.s * persp * 1.38);

        ctx.fillStyle = p.warm
          ? `rgba(255, 188, 102, ${alpha})`
          : `rgba(236, 244, 255, ${alpha})`;
        ctx.fillRect(sx - r * 0.5, sy - r * 0.5, r, r);
      }
    };

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      draw(Math.min(0.05, (now - last) / 1000));
      last = now;
    };

    const start = () => {
      if (raf || reduce) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const ro = new ResizeObserver(resize);
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0 },
    );

    ro.observe(canvas);
    io.observe(canvas);
    if (fine && !reduce) window.addEventListener("pointermove", onPointer, { passive: true });
    resize();
    if (!reduce) start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, [slug]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
