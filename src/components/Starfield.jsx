"use client";

import { useEffect, useRef } from "react";

// Ultra-quiet deep-space starfield: tiny 1px pinpoints on pure black so body
// typography always stays crisp and legible without noisy sprite halos.
const TAU = Math.PI * 2;
const PAD = 60;

export default function Starfield() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    let w = 0;
    let h = 0;
    let deep = null;
    let stars = [];
    let raf = 0;
    let scrollY = window.scrollY;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const buildDeep = () => {
      const W = w + PAD * 2;
      const H = h + PAD * 2;
      deep = document.createElement("canvas");
      deep.width = W;
      deep.height = H;
      const g = deep.getContext("2d");

      // Sparse, fine pinpoint field stars — quiet and restrained.
      const area = W * H;
      const layer = (count, size, aMin, aMax) => {
        for (let i = 0; i < count; i += 1) {
          const a = aMin + Math.random() * (aMax - aMin);
          g.fillStyle = `rgba(228, 236, 255, ${a})`;
          g.fillRect(Math.random() * W, Math.random() * H, size, size);
        }
      };
      layer(area / 12000, 1, 0.08, 0.22);
      layer(area / 36000, 1.3, 0.18, 0.34);

      stars = Array.from({ length: Math.round(area / 95000) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.75 + Math.random() * 0.45,
        a: 0.22 + Math.random() * 0.24,
        phase: Math.random() * TAU,
        tw: 0.5 + Math.random() * 1.2,
      }));
    };

    const draw = (now) => {
      const t = now / 1000;
      ctx.clearRect(0, 0, w, h);
      const lift = Math.min(scrollY, 2000);
      ctx.drawImage(deep, -PAD + pointer.x * 6, -PAD + pointer.y * 6 - lift * 0.03);
      const ox = pointer.x * 12;
      const oy = pointer.y * 12 - lift * 0.06;
      for (const s of stars) {
        const tw = reduce ? 1 : 0.6 + 0.4 * Math.sin(t * s.tw + s.phase);
        ctx.fillStyle = `rgba(240, 246, 255, ${s.a * tw})`;
        ctx.beginPath();
        ctx.arc(s.x + ox, s.y + oy, s.r, 0, TAU);
        ctx.fill();
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildDeep();
      if (reduce) draw(0);
    };

    const loop = (now) => {
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      draw(now);
      raf = requestAnimationFrame(loop);
    };

    const onScroll = () => {
      scrollY = window.scrollY;
      if (reduce) draw(0);
    };
    const onPointer = (event) => {
      pointer.tx = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (event.clientY / window.innerHeight) * 2 - 1;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    if (fine) window.addEventListener("pointermove", onPointer, { passive: true });
    if (reduce) draw(0);
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true" />;
}
