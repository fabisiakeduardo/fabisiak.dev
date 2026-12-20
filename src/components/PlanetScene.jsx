"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { ship } from "@/lib/ship";
import { TechIcon } from "./TechIcon";

// Real-time relativistic Schwarzschild black hole (Gargantua) paired with
// 3D-projected orbital rings and Eduardo's real core tech stack orbiting along
// the tilted accretion plane (depth-occluded behind the event horizon, synced
// to camera drag, pointer parallax, and terminal `spin` / `impact` commands).

const clamp = THREE.MathUtils.clamp;
const TAU = Math.PI * 2;
const ROLL = -0.22; // -12.6 deg cinema tilt shared between shader and 3D tech orbits

// Real stack items from src/content/content.js placed on two tight inclined rings hugging Gargantua.
const ORBIT_TECH = [
  { label: "Node.js", r: 1.08, angle: 0.35, speed: 0.24, tilt: 0.04, accent: "ember" },
  { label: "TypeScript", r: 1.08, angle: 1.92, speed: 0.24, tilt: 0.04, accent: "ion" },
  { label: "PostgreSQL", r: 1.08, angle: 3.49, speed: 0.24, tilt: 0.04, accent: "ion" },
  { label: "Redis", r: 1.08, angle: 5.06, speed: 0.24, tilt: 0.04, accent: "ember" },
  { label: "Docker", r: 1.38, angle: 1.1, speed: -0.15, tilt: 0.28, accent: "ion" },
  { label: "AWS", r: 1.38, angle: 2.67, speed: -0.15, tilt: 0.28, accent: "ember" },
  { label: "Bun", r: 1.38, angle: 4.24, speed: -0.15, tilt: 0.28, accent: "star" },
  { label: "React", r: 1.38, angle: 5.81, speed: -0.15, tilt: 0.28, accent: "ion" },
];

function place(w, h) {
  if (w >= 1280) return { cx: 0.57 * w, cy: 0.47 * h, radius: Math.min(0.45 * h, 0.29 * w) };
  if (w >= 1024) return { cx: 0.60 * w, cy: 0.47 * h, radius: Math.min(0.42 * h, 0.29 * w) };
  if (w >= 768) return { cx: 0.68 * w, cy: 0.46 * h, radius: Math.min(0.39 * h, 0.35 * w) };
  return { cx: 0.5 * w, cy: 195, radius: Math.min(0.46 * w, 175) };
}

const VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT = /* glsl */ `
  precision highp float;

  uniform vec2 uRes;
  uniform vec2 uCenter;
  uniform float uScale;
  uniform float uTime;
  uniform vec2 uAngles;
  uniform float uPulse;
  uniform float uSpin;

  varying vec2 vUv;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.54;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p = rot * p * 2.07 + vec2(11.7, 5.3);
      a *= 0.5;
    }
    return v;
  }

  vec3 blackbody(float temp) {
    vec3 cool = vec3(0.68, 0.22, 0.04);
    vec3 ember = vec3(1.00, 0.62, 0.22);
    vec3 hot = vec3(1.00, 0.93, 0.82);
    vec3 white = vec3(0.95, 0.98, 1.00);
    vec3 c = mix(cool, ember, smoothstep(0.0, 0.44, temp));
    c = mix(c, hot, smoothstep(0.40, 0.82, temp));
    c = mix(c, white, smoothstep(0.80, 1.15, temp));
    return c;
  }

  vec4 sampleDisk(vec3 p, vec3 rayDir, float t) {
    float r = length(p.xz);
    float innerR = 2.0;
    float outerR = 8.2;
    if (r < innerR || r > outerR) return vec4(0.0);

    float innerEdge = smoothstep(innerR, innerR + 0.35, r);
    float outerEdge = pow(clamp(1.0 - (r - innerR) / (outerR - innerR), 0.0, 1.0), 1.85);
    float radial = innerEdge * outerEdge;

    float ang = atan(p.z, p.x);
    float omega = (1.6 + uSpin * 1.4) / pow(r, 1.15);
    float spinAng = ang - t * omega;

    float n1 = fbm(vec2(cos(spinAng) * r * 0.65, sin(spinAng) * r * 0.65) + vec2(t * 0.07, -t * 0.04));
    float rings = 0.52 + 0.48 * sin(r * 7.2 + n1 * 4.4);
    float fine = 0.65 + 0.35 * sin(r * 16.0 - spinAng * 2.0 + n1 * 3.0);
    float density = radial * rings * fine * (0.45 + 0.85 * n1);

    float iscoHeat = exp(-(r - innerR) * 1.55) * 0.85;
    float flareWave = uPulse * exp(-pow((r - (innerR + (1.0 - uPulse) * 5.0)) * 1.4, 2.0)) * 1.5;

    vec3 tangent = normalize(vec3(-p.z, 0.0, p.x));
    float doppler = clamp(dot(tangent, -rayDir), -1.0, 1.0);
    float beam = pow(1.0 + 0.38 * doppler, 2.15);

    float temp = clamp(0.24 + iscoHeat * 0.85 + 0.26 * doppler + 0.22 * n1 + flareWave * 0.5, 0.0, 1.25);
    vec3 col = blackbody(temp) * (density * 1.55 + iscoHeat * 0.32 * radial + flareWave * radial) * beam;
    float opacity = clamp(density * 1.45 + iscoHeat * 0.4 * radial, 0.0, 1.0);
    return vec4(col, opacity);
  }

  vec3 aces(vec3 x) {
    const float a = 2.51;
    const float b = 0.03;
    const float c = 2.43;
    const float d = 0.59;
    const float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }

  void main() {
    vec2 fragPx = vUv * uRes;
    vec2 pScreen = (fragPx - uCenter) / max(1.0, uScale);

    float screenR = length(pScreen);
    if (screenR > 2.75) discard;

    float roll = ${ROLL.toFixed(4)};
    float cr = cos(roll);
    float sr = sin(roll);
    vec2 uv = mat2(cr, -sr, sr, cr) * pScreen;

    float yaw = uAngles.x;
    float pitch = uAngles.y;
    float camDist = 14.0;
    vec3 ro = vec3(
      sin(yaw) * cos(pitch),
      sin(pitch),
      cos(yaw) * cos(pitch)
    ) * camDist;

    vec3 fwd = normalize(-ro);
    vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), fwd));
    vec3 up = cross(fwd, right);
    vec3 rd = normalize(fwd * 2.05 + right * uv.x + up * uv.y);

    vec3 pos = ro;
    vec3 dir = rd;
    vec3 accum = vec3(0.0);
    float frontOcc = 0.0;
    float minR = 100.0;
    bool captured = false;

    for (int i = 0; i < 62; i++) {
      float r = length(pos);
      minR = min(minR, r);

      if (r < 1.02) {
        captured = true;
        break;
      }
      if (r > 22.0 && dot(pos, dir) > 0.0) {
        break;
      }

      float hDist = max(0.075, min(abs(pos.y) * 0.58 + 0.06, r * 0.115));
      float stepLen = clamp(hDist, 0.075, 0.78);

      vec3 crossPD = cross(pos, dir);
      float h2 = dot(crossPD, crossPD);
      float r2 = r * r;
      vec3 bend = (-1.5 * h2 / (r2 * r2 * r)) * pos;
      vec3 nextDir = normalize(dir + bend * stepLen);
      vec3 nextPos = pos + nextDir * stepLen;

      if (pos.y * nextPos.y <= 0.0) {
        float frac = abs(pos.y) / max(1e-5, abs(pos.y) + abs(nextPos.y));
        vec3 hit = mix(pos, nextPos, frac);
        vec4 dSample = sampleDisk(hit, nextDir, uTime);
        accum += dSample.rgb * 1.25;
        if (dot(hit, ro) > 0.0) {
          frontOcc = clamp(frontOcc + dSample.a * 1.15, 0.0, 1.0);
        }
      } else if (abs(pos.y) < 0.16 && r > 1.9 && r < 8.3) {
        float slab = exp(-pow(pos.y / 0.09, 2.0));
        vec4 dSample = sampleDisk(vec3(pos.x, 0.0, pos.z), nextDir, uTime);
        accum += dSample.rgb * slab * stepLen * 0.65;
      }

      pos = nextPos;
      dir = nextDir;
    }

    if (!captured) {
      float photonRing = exp(-pow((minR - 1.52) * 5.0, 2.0));
      float outerGlow = exp(-max(0.0, minR - 1.52) * 1.25) * 0.14;
      vec3 ringCol = mix(vec3(1.0, 0.68, 0.30), vec3(1.0, 0.95, 0.86), photonRing);
      float ringVis = 1.0 - frontOcc * 0.88;
      accum += ringCol * (photonRing * (0.62 + uPulse * 0.65) * ringVis + outerGlow * (1.0 + uPulse * 0.4));
    }

    float halo = exp(-screenR * 1.8) * 0.08 * (1.0 + uPulse * 0.45);
    accum += vec3(0.95, 0.60, 0.26) * halo;

    vec3 col = aces(accum);
    float edgeFade = smoothstep(2.72, 1.45, screenR);
    float lum = max(col.r, max(col.g, col.b));
    float alpha = clamp(max(lum * 1.35, captured ? 1.0 : 0.0) * edgeFade, 0.0, 1.0);

    gl_FragColor = vec4(col * edgeFade, alpha);
  }
`;

export default function PlanetScene() {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const hudRef = useRef(null);
  const grabRef = useRef(null);
  const techNodesRef = useRef([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    const hud = hudRef.current;
    const grab = grabRef.current;
    if (!host || !canvas || !hud || !grab) return undefined;

    const hudCtx = hud.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    let renderer;

    try {
      const probe = document.createElement("canvas");
      const gl = probe.getContext("webgl2") || probe.getContext("webgl");
      if (!gl) throw new Error("WebGL unavailable");
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setStatus("failed");
      return undefined;
    }
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uRes: { value: new THREE.Vector2(1, 1) },
      uCenter: { value: new THREE.Vector2(0.5, 0.5) },
      uScale: { value: 260 },
      uTime: { value: 0 },
      uAngles: { value: new THREE.Vector2(0, 0.15) },
      uPulse: { value: 0 },
      uSpin: { value: 0 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      uniforms,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    const state = {
      w: 1,
      h: 1,
      cx: 0.5,
      cy: 0.5,
      radius: 240,
      yaw: 0,
      pitch: 0.18,
      vyaw: 0,
      vpitch: 0,
      px: 0,
      py: 0,
      tx: 0,
      ty: 0,
      scroll: 0,
      pulse: 0,
      spin: 0,
      orbitClock: 0,
      visible: true,
    };

    const triggerFlare = (strength = 1) => {
      state.pulse = Math.max(state.pulse, strength);
      ship.impacts += 1;
    };

    const unsubscribe = ship.on((type) => {
      if (reduceMotion.matches) return;
      if (type === "impact" || type === "pulse") triggerFlare(1.0);
      if (type === "spin") {
        state.spin = Math.min(2.2, state.spin + 1.4);
        state.vyaw += 1.4;
      }
    });

    // Project a 3D orbital point in Gargantua's frame into viewport CSS pixels.
    const projectOrbit = (x, y, z, yaw, pitch, cx, cy, scale) => {
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const y2 = y * cosP - z1 * sinP;
      const z2 = y * sinP + z1 * cosP;

      // Apply the same -12.6 deg cinema roll as the black hole shader (screen Y is down).
      const cosR = Math.cos(-ROLL);
      const sinR = Math.sin(-ROLL);
      const xr = x1 * cosR - y2 * sinR;
      const yr = x1 * sinR + y2 * cosR;

      const fov = 5.4;
      const persp = fov / (fov - z2);
      return {
        sx: cx + xr * scale * persp,
        sy: cy + yr * scale * persp,
        z: z2,
        persp,
      };
    };

    const drawHudAndSatellites = (yaw, pitch, cx, cy) => {
      const isCompact = state.w < 768;
      const orbitScale = state.radius * (isCompact ? 0.68 : 0.78);

      if (hudCtx) {
        hudCtx.clearRect(0, 0, state.w, state.h);

        // Two precision hairline orbital ellipses hugging Gargantua's accretion plane.
        const rings = [
          { r: 1.08, tilt: 0.04, alpha: 0.14, dash: [] },
          { r: 1.38, tilt: 0.28, alpha: 0.09, dash: [3, 8] },
        ];
        for (const ring of rings) {
          hudCtx.save();
          hudCtx.setLineDash(ring.dash);
          hudCtx.lineWidth = 1;
          hudCtx.strokeStyle = `rgba(255, 255, 255, ${ring.alpha})`;
          hudCtx.beginPath();
          const segs = 96;
          for (let i = 0; i <= segs; i += 1) {
            const a = (i / segs) * TAU;
            const ox = Math.cos(a) * ring.r;
            const oz = Math.sin(a) * ring.r;
            const oy = Math.sin(a) * Math.sin(ring.tilt) * ring.r;
            const p = projectOrbit(ox, oy, oz, yaw, pitch, cx, cy, orbitScale);
            if (i === 0) hudCtx.moveTo(p.sx, p.sy);
            else hudCtx.lineTo(p.sx, p.sy);
          }
          hudCtx.stroke();
          hudCtx.restore();
        }
      }

      // Position each orbiting tech badge in true 3D depth around the event horizon.
      const shadowR = state.radius * 0.56;
      for (let i = 0; i < ORBIT_TECH.length; i += 1) {
        const el = techNodesRef.current[i];
        if (!el) continue;
        const item = ORBIT_TECH[i];
        if (isCompact && i >= 4) {
          el.style.opacity = "0";
          continue;
        }
        const a = item.angle + state.orbitClock * item.speed;
        const ox = Math.cos(a) * item.r;
        const oz = Math.sin(a) * item.r;
        const oy = Math.sin(a) * Math.sin(item.tilt) * item.r;
        const p = projectOrbit(ox, oy, oz, yaw, pitch, cx, cy, orbitScale);

        const behind = p.z < 0;
        const distCenter = Math.hypot(p.sx - cx, p.sy - cy);
        const occluded = behind && distCenter < shadowR;
        const depthAlpha = occluded ? 0 : behind ? 0.34 : 0.72 + Math.min(0.28, (p.z / 2.2) * 0.28);
        const sc = clamp(0.76 + (p.persp - 0.75) * 0.45, 0.74, 1.08);

        el.style.transform = `translate3d(${p.sx.toFixed(1)}px, ${p.sy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${sc.toFixed(3)})`;
        el.style.opacity = depthAlpha.toFixed(3);
        el.style.zIndex = behind ? "1" : "12";
      }
    };

    let raf = 0;
    let last = 0;
    let nextFlare = 5.5;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let moved = 0;

    const render = (dt) => {
      if (dt > 0) {
        uniforms.uTime.value += dt;
        state.orbitClock += dt * (1 + state.spin * 1.4);
        state.yaw += state.vyaw * dt;
        state.pitch = clamp(state.pitch + state.vpitch * dt, -0.42, 0.62);
        const decay = Math.exp(-3.0 * dt);
        state.vyaw *= decay;
        state.vpitch *= decay;
        state.pulse = Math.max(0, state.pulse - dt * 0.55);
        state.spin = Math.max(0, state.spin * Math.exp(-0.9 * dt));

        if (uniforms.uTime.value > nextFlare) {
          state.pulse = Math.max(state.pulse, 0.5);
          nextFlare = uniforms.uTime.value + 7.5 + Math.random() * 6.0;
        }

        const ease = Math.min(1, dt * 3.5);
        state.px += (state.tx - state.px) * ease;
        state.py += (state.ty - state.py) * ease;
      }

      const dpr = renderer.getPixelRatio();
      const cyScrolled = state.cy - state.scroll * 0.16;
      const yaw = state.yaw + state.px * 0.14;
      const pitch = clamp(state.pitch + state.py * 0.09, -0.45, 0.65);

      uniforms.uCenter.value.set(state.cx * dpr, (state.h - cyScrolled) * dpr);
      uniforms.uScale.value = state.radius * 0.70 * dpr;
      uniforms.uAngles.value.set(yaw, pitch);
      uniforms.uPulse.value = state.pulse;
      uniforms.uSpin.value = state.spin;

      renderer.render(scene, camera);
      drawHudAndSatellites(yaw, pitch, state.cx, cyScrolled);
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      render(Math.min(0.05, (now - last) / 1000));
      last = now;
    };
    const start = () => {
      if (raf || reduceMotion.matches) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const layout = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      const s = place(w, h);
      state.w = w;
      state.h = h;
      state.cx = s.cx;
      state.cy = s.cy;
      state.radius = s.radius;

      renderer.setPixelRatio(1);
      renderer.setSize(w, h, false);
      uniforms.uRes.value.set(w, h);

      const hudDpr = Math.min(window.devicePixelRatio || 1, 2);
      hud.width = Math.round(w * hudDpr);
      hud.height = Math.round(h * hudDpr);
      hud.style.width = `${w}px`;
      hud.style.height = `${h}px`;
      hudCtx?.setTransform(hudDpr, 0, 0, hudDpr, 0, 0);

      host.style.setProperty("--planet-x", `${s.cx}px`);
      host.style.setProperty("--planet-y", `${s.cy}px`);
      host.style.setProperty("--planet-r", `${s.radius}px`);
      grab.style.left = `${s.cx - s.radius * 1.4}px`;
      grab.style.top = `${s.cy - s.radius * 1.1}px`;
      grab.style.width = `${s.radius * 2.8}px`;
      grab.style.height = `${s.radius * 2.2}px`;

      render(0);
    };

    const onDown = (event) => {
      if (reduceMotion.matches || (event.button !== undefined && event.button !== 0)) return;
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      moved = 0;
      state.vyaw = 0;
      state.vpitch = 0;
      grab.setPointerCapture?.(event.pointerId);
      grab.dataset.dragging = "true";
    };
    const onMove = (event) => {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      moved += Math.hypot(dx, dy);
      lastX = event.clientX;
      lastY = event.clientY;
      state.yaw -= dx * 0.0045;
      state.pitch = clamp(state.pitch + dy * 0.004, -0.42, 0.62);
      state.vyaw = -dx * 0.14;
      state.vpitch = dy * 0.12;
    };
    const onUp = (event) => {
      if (!dragging) return;
      dragging = false;
      delete grab.dataset.dragging;
      if (grab.hasPointerCapture?.(event.pointerId)) grab.releasePointerCapture(event.pointerId);
      if (moved < 6) triggerFlare(1.0);
    };
    const onPointerMove = (event) => {
      if (!finePointer.matches || dragging) return;
      state.tx = (event.clientX / window.innerWidth) * 2 - 1;
      state.ty = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    const onScroll = () => {
      const rect = host.getBoundingClientRect();
      state.scroll = clamp(-rect.top, 0, rect.height);
      if (reduceMotion.matches) render(0);
    };
    const onLost = (event) => {
      event.preventDefault();
      stop();
      setStatus("failed");
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        state.visible = entry.isIntersecting;
        if (state.visible) start();
        else stop();
      },
      { threshold: 0 },
    );
    const ro = new ResizeObserver(layout);

    layout();
    setStatus("ready");
    start();

    io.observe(host);
    ro.observe(host);
    grab.addEventListener("pointerdown", onDown);
    grab.addEventListener("pointermove", onMove);
    grab.addEventListener("pointerup", onUp);
    grab.addEventListener("pointercancel", onUp);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    canvas.addEventListener("webglcontextlost", onLost);

    return () => {
      stop();
      unsubscribe();
      io.disconnect();
      ro.disconnect();
      grab.removeEventListener("pointerdown", onDown);
      grab.removeEventListener("pointermove", onMove);
      grab.removeEventListener("pointerup", onUp);
      grab.removeEventListener("pointercancel", onUp);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      canvas.removeEventListener("webglcontextlost", onLost);
      quad.geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, []);

  return (
    <div ref={hostRef} className="absolute inset-0">
      <div
        className={`planet-css absolute transition-opacity duration-[900ms] ease-out ${
          status === "ready" ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden="true"
      />
      {/* Hairline elliptical orbital paths */}
      <canvas
        ref={hudRef}
        className={`pointer-events-none absolute inset-0 z-[2] transition-opacity duration-[900ms] ease-out ${
          status === "ready" ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      />
      {/* Relativistic Gargantua WebGL canvas */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 z-[5] h-full w-full transition-opacity duration-[900ms] ease-out ${
          status === "ready" ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      />
      {/* 3D orbiting core tech satellites (depth-sorted in front of / behind Gargantua) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {ORBIT_TECH.map((item, i) => (
          <span
            key={item.label}
            ref={(el) => (techNodesRef.current[i] = el)}
            style={{ opacity: 0 }}
            className="absolute top-0 left-0 inline-flex items-center gap-1.5 rounded-full border border-white/[0.15] bg-[#07070a]/92 px-2.5 py-1 font-mono text-[11px] tracking-[-0.01em] text-starlight/95 shadow-[0_6px_18px_rgb(0_0_0/0.7)] will-change-transform"
          >
            <TechIcon name={item.label} className="h-3.5 w-3.5" />
            {item.label}
          </span>
        ))}
      </div>
      <div
        ref={grabRef}
        className="absolute z-10 cursor-grab touch-pan-y rounded-full data-dragging:cursor-grabbing"
        aria-hidden="true"
      />
    </div>
  );
}
