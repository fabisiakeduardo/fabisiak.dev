"use client";

import { cx } from "@/lib/cx";

// Crisp, recognizable monochrome/tinted brand & technical SVG icons matching
// Eduardo's real stack — zero extra runtime dependencies.

const norm = (name) =>
  String(name ?? "")
    .toLowerCase()
    .replace(/\s*\(.*?\)\s*/g, " ")
    .replace(/[^a-z0-9+#.]/g, "")
    .trim();

export function TechIcon({ name, className = "h-3.5 w-3.5" }) {
  const key = norm(name);
  const base = cx("shrink-0", className);

  // TypeScript
  if (key === "typescript") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="#3178c6" strokeWidth="1.7" fill="#3178c6" fillOpacity="0.16" />
        <path d="M7 11.2h5.2M9.6 11.2v6.6M17.4 12.6c-.4-.7-1.1-1.1-2-1.1-1.1 0-1.9.6-1.9 1.5 0 .9.7 1.3 1.9 1.6 1.3.3 2.2.8 2.2 1.9 0 1.2-1 2-2.4 2-1.2 0-2-.5-2.5-1.3" stroke="#7dd3fc" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // JavaScript
  if (key === "javascript") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3" stroke="#f7df1e" strokeWidth="1.7" fill="#f7df1e" fillOpacity="0.14" />
        <path d="M10.8 11v5.1c0 1.2-.6 1.8-1.6 1.8-.8 0-1.3-.4-1.6-1M17.5 12.6c-.4-.7-1-1.1-1.9-1.1-1 0-1.7.5-1.7 1.4 0 .8.6 1.2 1.7 1.5 1.2.3 2.1.8 2.1 1.9 0 1.1-.9 1.9-2.2 1.9-1.1 0-1.9-.5-2.3-1.2" stroke="#fde047" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Node.js
  if (key === "node.js" || key === "nodejs") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <path d="M12 2.4 20.3 7.2v9.6L12 21.6 3.7 16.8V7.2L12 2.4Z" stroke="#68a063" strokeWidth="1.7" fill="#68a063" fillOpacity="0.14" strokeLinejoin="round" />
        <path d="M9 15.2V9.2l6 6V9.2" stroke="#86efac" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // PostgreSQL
  if (key === "postgresql") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <ellipse cx="12" cy="6.2" rx="7" ry="2.8" stroke="#60a5fa" strokeWidth="1.6" fill="#336791" fillOpacity="0.2" />
        <path d="M5 6.2v11.6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6.2" stroke="#60a5fa" strokeWidth="1.6" />
        <path d="M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8" stroke="#93c5fd" strokeWidth="1.4" />
      </svg>
    );
  }

  // Redis
  if (key === "redis") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <path d="M12 4 20 8 12 12 4 8 12 4Z" stroke="#f87171" strokeWidth="1.6" fill="#ef4444" fillOpacity="0.18" strokeLinejoin="round" />
        <path d="m4 12 8 4 8-4M4 16l8 4 8-4" stroke="#fca5a5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Docker
  if (key === "docker") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <rect x="6" y="7" width="3" height="2.8" rx="0.4" fill="#38bdf8" />
        <rect x="10" y="7" width="3" height="2.8" rx="0.4" fill="#38bdf8" />
        <rect x="14" y="7" width="3" height="2.8" rx="0.4" fill="#38bdf8" />
        <rect x="10" y="3.5" width="3" height="2.8" rx="0.4" fill="#7dd3fc" />
        <path d="M3 12.2h15.5c.8-1 1.7-1.2 2.5-.8-.2 1.4-.9 2.3-1.8 2.8-1.4 3.4-4.5 5.3-8.6 5.3-4.6 0-7.6-2.5-7.6-7.3Z" stroke="#38bdf8" strokeWidth="1.6" fill="#0ea5e9" fillOpacity="0.14" strokeLinejoin="round" />
      </svg>
    );
  }

  // AWS
  if (key.startsWith("aws")) {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <path d="M6.8 13.5c-2 0-3.3-1.2-3.3-2.9 0-1.5 1-2.7 2.5-2.9.6-2.2 2.6-3.7 5-3.7 2.7 0 4.9 1.9 5.2 4.5 1.8.2 3.3 1.5 3.3 3.3 0 1.8-1.4 3.2-3.3 3.2H6.8Z" stroke="#ffb454" strokeWidth="1.5" fill="#ffb454" fillOpacity="0.12" strokeLinejoin="round" />
        <path d="M5.5 17.8c3.6 2.2 9.4 2.2 13 0m-2.4-.5 2.6.3-.8 2.4" stroke="#ffb454" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Bun
  if (key === "bun") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <ellipse cx="12" cy="13.2" rx="8.5" ry="6.5" stroke="#fde68a" strokeWidth="1.6" fill="#fef3c7" fillOpacity="0.14" />
        <circle cx="9.2" cy="12.5" r="1.1" fill="#fef3c7" />
        <circle cx="14.8" cy="12.5" r="1.1" fill="#fef3c7" />
        <path d="M10.5 15.2c.9.7 2.1.7 3 0" stroke="#ffb454" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  // React / React Native
  if (key === "react" || key === "reactnative") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="1.9" fill="#61dafb" />
        <ellipse cx="12" cy="12" rx="9" ry="3.7" stroke="#61dafb" strokeWidth="1.45" />
        <ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(60 12 12)" stroke="#61dafb" strokeWidth="1.45" />
        <ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(120 12 12)" stroke="#61dafb" strokeWidth="1.45" />
      </svg>
    );
  }

  // Next.js
  if (key === "next.js" || key === "nextjs") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.2" stroke="white" strokeOpacity="0.85" strokeWidth="1.5" />
        <path d="M9 15.8V8.5l8.4 10.6M15.2 8.5v4.8" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Vue.js
  if (key === "vue.js" || key === "vuejs") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <path d="M3 5h4.2L12 13.4 16.8 5H21L12 20.2 3 5Z" stroke="#42b883" strokeWidth="1.6" fill="#42b883" fillOpacity="0.16" strokeLinejoin="round" />
        <path d="M7.2 5 12 13.4 16.8 5" stroke="#86efac" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    );
  }

  // Express / Elysia
  if (key.startsWith("express") || key === "elysia") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <path d="M4 12h16M13.5 5.5 20 12l-6.5 6.5M4 7.5h7M4 16.5h7" stroke={key === "elysia" ? "#c4b5fd" : "#e5e7eb"} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Prisma / Drizzle
  if (key === "prisma" || key.startsWith("drizzle")) {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <path d="M12 3 19.5 17.5 11.2 20.5 4.5 16 12 3Z" stroke={key === "prisma" ? "#7dd3fc" : "#bef264"} strokeWidth="1.6" fill="currentColor" fillOpacity="0.08" strokeLinejoin="round" />
        <path d="M12 3v17.5" stroke={key === "prisma" ? "#7dd3fc" : "#bef264"} strokeOpacity="0.6" strokeWidth="1.2" />
      </svg>
    );
  }

  // RabbitMQ / BullMQ
  if (key === "rabbitmq" || key === "bullmq") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <rect x="3.5" y="10" width="17" height="10" rx="2.5" stroke="#fb923c" strokeWidth="1.6" fill="#fb923c" fillOpacity="0.14" />
        <path d="M7.5 10V4.5a1.5 1.5 0 0 1 3 0V10M13.5 10V4.5a1.5 1.5 0 0 1 3 0V10" stroke="#ffb454" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="15" cy="15" r="1.4" fill="#ffb454" />
      </svg>
    );
  }

  // Firebase / Cloud Firestore
  if (key === "firebase" || key.includes("firestore")) {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <path d="M5.5 17.5 8 4.5l4.2 7.2 3.3-3.2 3 9-6.5 3.6-6.5-3.6Z" stroke="#ffb454" strokeWidth="1.55" fill="#ffb454" fillOpacity="0.14" strokeLinejoin="round" />
      </svg>
    );
  }

  // gRPC / Microservices
  if (key === "grpc" || key === "microservices" || key === "microsservios") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <rect x="3.5" y="4.5" width="6.5" height="6.5" rx="1.5" stroke="#7dd3fc" strokeWidth="1.5" fill="#7dd3fc" fillOpacity="0.12" />
        <rect x="14" y="4.5" width="6.5" height="6.5" rx="1.5" stroke="#7dd3fc" strokeWidth="1.5" fill="#7dd3fc" fillOpacity="0.12" />
        <rect x="8.75" y="14" width="6.5" height="6.5" rx="1.5" stroke="#ffb454" strokeWidth="1.5" fill="#ffb454" fillOpacity="0.12" />
        <path d="M10 7.75h4M6.75 11v3.5L8.75 16M17.25 11v3.5L15.25 16" stroke="white" strokeOpacity="0.6" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // AI / IA
  if (key === "ai" || key === "ia") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <path d="M12 3.5 14 9.5l6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" stroke="#c4b5fd" strokeWidth="1.55" fill="#c4b5fd" fillOpacity="0.14" strokeLinejoin="round" />
      </svg>
    );
  }

  // MongoDB / MySQL / SQLite / MinIO
  if (key === "mongodb" || key === "mysql" || key === "sqlite" || key === "minio") {
    const col = key === "mongodb" ? "#4ade80" : key === "mysql" ? "#38bdf8" : key === "minio" ? "#fb7185" : "#93c5fd";
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <ellipse cx="12" cy="6.5" rx="6.5" ry="2.5" stroke={col} strokeWidth="1.5" />
        <path d="M5.5 6.5v11c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5v-11" stroke={col} strokeWidth="1.5" />
      </svg>
    );
  }

  // Linux (Arch)
  if (key.includes("linux") || key.includes("arch")) {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <path d="M12 3 4.2 20.2c2.2-1.2 4.3-1.8 6.1-1.9-.2-1.4.4-2.8 1.7-2.8s1.9 1.4 1.7 2.8c1.8.1 3.9.7 6.1 1.9L12 3Z" stroke="#38bdf8" strokeWidth="1.6" fill="#38bdf8" fillOpacity="0.16" strokeLinejoin="round" />
      </svg>
    );
  }

  // Git / GitHub Actions / CI/CD
  if (key === "git" || key.startsWith("github") || key.includes("cicd")) {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <circle cx="7" cy="6.5" r="2.2" stroke="#ffb454" strokeWidth="1.6" />
        <circle cx="7" cy="17.5" r="2.2" stroke="#ffb454" strokeWidth="1.6" />
        <circle cx="17" cy="11.5" r="2.2" stroke="#7dd3fc" strokeWidth="1.6" />
        <path d="M7 8.7v6.6M9 7.2c3.5.5 5.8 1.6 6.7 2.8" stroke="white" strokeOpacity="0.7" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  // PHP / Laravel
  if (key.startsWith("php") || key === "laravel") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <ellipse cx="12" cy="12" rx="9" ry="5.5" stroke={key === "laravel" ? "#f87171" : "#a78bfa"} strokeWidth="1.6" fill="currentColor" fillOpacity="0.08" />
        <path d="M8.5 14v-4h1.6a1.2 1.2 0 1 1 0 2.4H8.5M14 14v-4h1.6a1.2 1.2 0 1 1 0 2.4H14" stroke={key === "laravel" ? "#fca5a5" : "#c4b5fd"} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Java / Kotlin / Ruby / Rails / Rust / Elixir / Lua
  if (key === "java" || key === "kotlin" || key === "ruby" || key.startsWith("rails") || key === "rust" || key === "elixir" || key === "lua") {
    const color =
      key === "rust"
        ? "#fb923c"
        : key === "ruby" || key.startsWith("rails")
          ? "#fb7185"
          : key === "kotlin" || key === "elixir"
            ? "#c084fc"
            : key === "lua"
              ? "#60a5fa"
              : "#ffb454";
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <path d="m8 7-4.5 5L8 17M16 7l4.5 5L16 17M13.5 5.5l-3 13" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Stripe / Pix
  if (key === "stripe" || key === "pix") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <rect x="3" y="5.5" width="18" height="13" rx="2.5" stroke={key === "pix" ? "#34d399" : "#818cf8"} strokeWidth="1.6" />
        <path d="M3 10h18M7 14.5h4" stroke={key === "pix" ? "#6ee7b7" : "#a5b4fc"} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  // Auth / Security (OIDC, JWT, 2FA, RBAC, OTP)
  if (key === "oidc" || key === "jwt" || key === "2fa" || key === "rbac" || key === "otp") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <path d="M12 3 5 6v5.5c0 4.6 3 8.1 7 9.5 4-1.4 7-4.9 7-9.5V6l-7-3Z" stroke="#ffb454" strokeWidth="1.6" fill="#ffb454" fillOpacity="0.12" strokeLinejoin="round" />
        <path d="m9.5 12 1.8 1.8 3.4-3.6" stroke="#fde68a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Vite / Expo / Tailwind / SvelteKit / Tauri / Three.js
  if (key === "vite" || key === "expo" || key.includes("tailwind") || key === "sveltekit" || key === "tauri" || key === "three.js") {
    const col = key === "vite" ? "#facc15" : key.includes("tailwind") ? "#38bdf8" : key === "sveltekit" ? "#fb923c" : "#e2e8f0";
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <path d="M13 3 4.5 13.5H12L11 21l8.5-10.5H12L13 3Z" stroke={col} strokeWidth="1.6" fill={col} fillOpacity="0.14" strokeLinejoin="round" />
      </svg>
    );
  }

  // Discord.js / Eris
  if (key.includes("discord") || key === "eris") {
    return (
      <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
        <rect x="3.5" y="5.5" width="17" height="13" rx="4" stroke="#818cf8" strokeWidth="1.6" fill="#818cf8" fillOpacity="0.14" />
        <circle cx="9.2" cy="12" r="1.4" fill="#c7d2fe" />
        <circle cx="14.8" cy="12" r="1.4" fill="#c7d2fe" />
      </svg>
    );
  }

  // Default precision engineering node icon
  return (
    <svg viewBox="0 0 24 24" className={base} fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="2.2" fill="#ffb454" />
    </svg>
  );
}
