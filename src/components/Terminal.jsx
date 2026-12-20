"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "./LangProvider";
import { ship } from "@/lib/ship";
import { cx } from "@/lib/cx";
import { Close } from "./Icons";

// Real working Arch/Ghostty-inspired developer shell. Output is derived from
// (key, args) at render time so switching language translates prior output.
const ALIASES = {
  help: "help",
  "?": "help",
  whoami: "whoami",
  hi: "whoami",
  hello: "whoami",
  ls: "ls",
  dir: "ls",
  projects: "ls",
  cat: "cat",
  show: "cat",
  info: "cat",
  open: "open",
  cd: "cd",
  goto: "cd",
  shield: "shield",
  status: "shield",
  impact: "impact",
  hit: "impact",
  meteor: "impact",
  spin: "spin",
  neofetch: "neofetch",
  fastfetch: "neofetch",
  fetch: "neofetch",
  contact: "contact",
  email: "contact",
  mail: "contact",
  lang: "lang",
  language: "lang",
  history: "history",
  clear: "clear",
  cls: "clear",
  sudo: "sudo",
  rm: "sudo",
};

const PRIMARY_COMMANDS = [
  "help",
  "whoami",
  "ls",
  "cat",
  "open",
  "cd",
  "shield",
  "impact",
  "spin",
  "neofetch",
  "contact",
  "lang",
  "history",
  "clear",
];

const SECTIONS = ["about", "projects", "security", "experience", "stack", "blog", "contact"];

// Iconic Arch Linux ASCII mark (authentic to Eduardo's Linux (Arch) stack).
const ARCH_ASCII = [
  "        /\\        ",
  "       /  \\       ",
  "      /\\   \\      ",
  "     /      \\     ",
  "    /   ,,   \\    ",
  "   /   |  |  -\\   ",
  "  /_-''    ''-_\\  ",
];

const TONES = {
  dim: "text-dust",
  ember: "text-ember",
  ion: "text-ion",
  ok: "text-mint",
};

const allProjects = (t) => [...t.projects.items, ...t.projects.oss.items];
const slugs = (t) => allProjects(t).map((project) => project.slug);

function computeSuggestion(raw, projectSlugs) {
  if (!raw) return "";
  const leading = raw.trimStart();
  const hasTrailingSpace = /\s$/.test(raw);
  const parts = leading.split(/\s+/);

  if (parts.length === 1 && !hasTrailingSpace) {
    const head = parts[0].toLowerCase();
    const match = PRIMARY_COMMANDS.find((cmd) => cmd.startsWith(head) && cmd !== head);
    return match ? match.slice(head.length) : "";
  }

  const cmd = parts[0].toLowerCase();
  const arg = hasTrailingSpace ? "" : (parts[1] ?? "").toLowerCase();
  let pool = [];
  if (cmd === "open" || cmd === "cat") pool = projectSlugs;
  else if (cmd === "cd" || cmd === "goto") pool = SECTIONS;
  else if (cmd === "lang") pool = ["pt", "en"];
  else return "";

  if (!arg) return "";
  const match = pool.find((item) => item.startsWith(arg) && item !== arg);
  return match ? match.slice(arg.length) : "";
}

export function linesFor(entry, t) {
  const term = t.terminal;
  const args = entry.args;
  switch (entry.key) {
    case "welcome":
      return [{ text: term.welcome, tone: "dim" }];
    case "help":
      return [{ text: term.helpTitle, tone: "dim" }, ...term.help.map(([cmd, desc]) => ({ cmd, desc }))];
    case "whoami":
      return term.whoami.map((text, i) => ({ text, tone: i === 0 ? "ember" : undefined }));
    case "ls":
      return [
        { text: term.lsDir, tone: "ember" },
        {
          kind: "ls",
          featured: t.projects.items.map((p) => p.slug),
          oss: t.projects.oss.items.map((p) => p.slug),
        },
        { text: term.lsHint, tone: "dim" },
      ];
    case "cat": {
      const slug = args[0]?.toLowerCase();
      if (!slug) return [{ text: term.catMissing, tone: "dim" }];
      const project = allProjects(t).find((p) => p.slug === slug);
      if (!project) return [{ text: term.openUnknown, tone: "ember" }];
      return [{ kind: "project", project }];
    }
    case "open": {
      const slug = args[0]?.toLowerCase();
      if (!slug) return [{ text: term.openMissing, tone: "dim" }];
      if (!slugs(t).includes(slug)) return [{ text: term.openUnknown, tone: "ember" }];
      return [];
    }
    case "cd": {
      const sec = args[0]?.toLowerCase().replace(/^#/, "");
      if (!sec) return [{ text: term.cdUsage, tone: "dim" }];
      if (!SECTIONS.includes(sec)) return [{ text: term.cdUnknown.replace("{section}", sec), tone: "ember" }];
      return [{ text: term.cdOk.replace("{section}", sec), tone: "ok" }];
    }
    case "shield":
      return [
        { text: term.shield, tone: "ok" },
        { text: term.shieldCount.replace("{count}", String(ship.impacts)) },
        { text: term.shieldStudying, tone: "dim" },
      ];
    case "impact":
      return term.impact.map((text, i) => ({ text, tone: i === 1 ? "ok" : undefined }));
    case "spin":
      return [{ text: term.spinOk, tone: "ok" }];
    case "neofetch":
      return [{ kind: "neofetch" }];
    case "contact":
      return [
        { text: term.contactTitle, tone: "dim" },
        { label: "email", value: t.footer.email, href: `mailto:${t.footer.email}` },
        ...t.footer.socials.map((social) => ({
          label: social.label.toLowerCase(),
          value: social.url.replace("https://www.", "").replace("https://", ""),
          href: social.url,
        })),
      ];
    case "lang": {
      const next = args[0]?.toLowerCase();
      return next === "pt" || next === "en"
        ? [{ text: term.langOk, tone: "ok" }]
        : [{ text: term.langUsage, tone: "dim" }];
    }
    case "history": {
      const list = entry.history ?? [];
      if (!list.length) return [{ text: term.historyEmpty, tone: "dim" }];
      return list.map((cmd, idx) => ({ num: String(idx + 1).padStart(2, " "), text: cmd }));
    }
    case "sudo": {
      const rest = args.join(" ");
      if (/\brm\b/.test(rest)) return [{ text: term.sudoNiceTry, tone: "ember" }];
      if (/hire/i.test(rest)) return term.sudoGranted.map((text, i) => ({ text, tone: i === 0 ? "ok" : undefined }));
      return [{ text: term.sudoDenied, tone: "ember" }];
    }
    default:
      return [{ text: term.notFound.replace("{cmd}", args[0] ?? ""), tone: "ember" }];
  }
}

export function Neofetch({ t, compact = false }) {
  const info = [
    [t.terminal.neofetchRole, t.terminal.role],
    [t.terminal.neofetchBase, t.terminal.base],
    ...t.stack.groups.map((group, i) => [
      t.stack.short?.[i] ?? group.name.toLowerCase(),
      group.items.slice(0, 6).join(", "),
    ]),
  ];

  if (compact) {
    return (
      <dl className="my-1 space-y-0.5 text-[12.5px]">
        {info.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[11ch_minmax(0,1fr)] gap-x-3 leading-[1.6]">
            <dt className="text-ember">{label}</dt>
            <dd className="break-words text-starlight/85">{value}</dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <div className="grid items-center gap-x-10 gap-y-6 md:grid-cols-[auto_minmax(0,1fr)]">
      <pre
        className="select-none justify-self-center font-mono text-[13.5px] leading-[1.35] text-ion md:justify-self-start"
        aria-hidden="true"
      >
        {ARCH_ASCII.join("\n")}
      </pre>

      <div className="min-w-0">
        <div className="neo-row mb-3 border-b border-white/[0.08] pb-2.5 font-mono text-[13px]" style={{ "--nd": "50ms" }}>
          <span className="font-medium text-starlight">eduardo</span>
          <span className="text-dust">@</span>
          <span className="font-medium text-ember">fabisiak.dev</span>
        </div>

        <dl className="space-y-1.5 font-mono text-[13px]">
          {info.map(([label, value], idx) => (
            <div
              key={label}
              className="neo-row grid grid-cols-[11ch_minmax(0,1fr)] gap-x-4 leading-[1.6]"
              style={{ "--nd": `${100 + idx * 45}ms` }}
            >
              <dt className="text-ember">{label}</dt>
              <dd className="break-words text-starlight/88">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="neo-row mt-4 flex items-center gap-1.5" style={{ "--nd": "440ms" }} aria-hidden="true">
          {["bg-white", "bg-ember", "bg-ion", "bg-mint", "bg-white/45", "bg-white/20"].map((bg, i) => (
            <span key={i} className={cx("h-2.5 w-5 rounded-[3px]", bg)} />
          ))}
        </div>
      </div>
    </div>
  );
}

function StarshipPrompt({ input }) {
  return (
    <div className="flex items-start gap-2 font-mono text-[13px]">
      <span className="shrink-0 select-none" aria-hidden="true">
        <span className="text-ember">eduardo</span>
        <span className="text-dust"> </span>
        <span className="text-ion">~</span>
        <span className="text-starlight"> ❯</span>
      </span>
      <span className="min-w-0 break-words text-starlight">{input}</span>
    </div>
  );
}

export function TerminalLines({ entries, t, onRun, compactNeofetch = true }) {
  return (
    <>
      {entries.map((entry, i) => (
        <div key={i} className="term-entry mb-4 last:mb-0">
          {entry.input !== undefined && <StarshipPrompt input={entry.input} />}
          <div className={cx("space-y-0.5", entry.input !== undefined && "mt-1.5 pl-0")}>
            {linesFor(entry, t).map((line, j) => {
              if (line.kind === "neofetch") {
                return <Neofetch key={j} t={t} compact={compactNeofetch} />;
              }
              if (line.kind === "ls") {
                return (
                  <div key={j} className="my-1.5 flex flex-wrap gap-x-4 gap-y-1.5">
                    {line.featured.map((slug) => (
                      <button
                        key={slug}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRun?.(`cat ${slug}`);
                        }}
                        className="font-medium text-starlight underline decoration-white/25 underline-offset-4 transition-colors hover:text-ember hover:decoration-ember"
                      >
                        {slug}/
                      </button>
                    ))}
                    {line.oss.map((slug) => (
                      <button
                        key={slug}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRun?.(`cat ${slug}`);
                        }}
                        className="text-moon transition-colors hover:text-starlight"
                      >
                        {slug}
                      </button>
                    ))}
                  </div>
                );
              }
              if (line.kind === "project") {
                const p = line.project;
                return (
                  <div key={j} className="my-1.5 space-y-2 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-medium text-ember">{p.name}</span>
                      <span className="text-[11px] uppercase tracking-[0.06em] text-dust">{p.category}</span>
                    </div>
                    <p className="text-[12.5px] leading-[1.6] text-starlight/88">{p.description}</p>
                    {p.stack?.length > 0 && (
                      <p className="text-[11.5px] text-dust">{p.stack.join(" · ")}</p>
                    )}
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRun?.(`open ${p.slug}`);
                        }}
                        className="text-[12px] text-ion underline decoration-ion/35 underline-offset-4 transition-colors hover:text-starlight"
                      >
                        {`open ${p.slug}`}
                      </button>
                    </div>
                  </div>
                );
              }
              if (line.cmd) {
                return (
                  <div key={j} className="grid grid-cols-[13ch_minmax(0,1fr)] gap-x-3">
                    <span className="text-ember">{line.cmd}</span>
                    <span className="text-moon">{line.desc}</span>
                  </div>
                );
              }
              if (line.num) {
                return (
                  <div key={j} className="grid grid-cols-[3ch_minmax(0,1fr)] gap-x-2">
                    <span className="tabular text-dust">{line.num}</span>
                    <span className="text-moon">{line.text}</span>
                  </div>
                );
              }
              if (line.label) {
                const external = line.href.startsWith("http");
                return (
                  <div key={j} className="grid grid-cols-[8ch_minmax(0,1fr)] gap-x-3">
                    <span className="text-dust">{line.label}</span>
                    <a
                      href={line.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noreferrer" : undefined}
                      className="break-all text-ion underline decoration-ion/35 underline-offset-4 hover:text-starlight hover:decoration-starlight/70"
                      translate="no"
                    >
                      {line.value}
                    </a>
                  </div>
                );
              }
              return (
                <div key={j} className={cx("break-words", line.tone && TONES[line.tone])}>
                  {line.text}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </>
  );
}

export function TerminalWindow({ title, children, className = "", ...rest }) {
  return (
    <div className={cx("term", className)} {...rest}>
      <div className="term-bar" aria-hidden="true">
        <span className="term-title">{title}</span>
        <span className="font-mono text-[11px] text-dust/70">zsh</span>
      </div>
      <div className="term-body">{children}</div>
    </div>
  );
}

export default function Terminal({
  className = "",
  chips = true,
  initialEntries = [{ key: "neofetch", args: [], input: "fastfetch" }],
  compactNeofetch = false,
  autoFocus = false,
  onNavigate,
  onClose,
}) {
  const { t, setLang } = useLang();
  const router = useRouter();
  const [entries, setEntries] = useState(initialEntries);
  const [value, setValue] = useState("");
  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const inputs = useRef([]);
  const cursor = useRef(-1);

  const projectSlugs = useMemo(() => slugs(t), [t]);
  const ghost = useMemo(() => computeSuggestion(value, projectSlugs), [value, projectSlugs]);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  const run = (raw) => {
    const input = raw.trim();
    if (!input) return;
    const [head, ...args] = input.split(/\s+/);
    const key = ALIASES[head.toLowerCase()] ?? "unknown";
    if (key === "clear") {
      setEntries([]);
      return;
    }
    const priorHistory = [...inputs.current];
    inputs.current = [...inputs.current, input];
    cursor.current = -1;
    setEntries((list) => [
      ...list.slice(-40),
      {
        key,
        args: key === "unknown" ? [head, ...args] : args,
        input,
        history: key === "history" ? priorHistory : undefined,
      },
    ]);

    const firstArg = args[0]?.toLowerCase().replace(/^#/, "");
    if (key === "open" && firstArg && projectSlugs.includes(firstArg)) {
      onNavigate?.();
      router.push(`/projects/${firstArg}`);
    }
    if (key === "cd" && firstArg && SECTIONS.includes(firstArg)) {
      onNavigate?.();
      document.getElementById(firstArg)?.scrollIntoView({ behavior: "smooth" });
    }
    if (key === "lang" && (firstArg === "pt" || firstArg === "en")) setLang(firstArg);
    if (key === "impact") ship.emit("impact");
    if (key === "shield") ship.emit("pulse");
    if (key === "spin") ship.emit("spin");
    if (key === "sudo" && /hire/i.test(args.join(" "))) {
      window.setTimeout(() => {
        window.location.href = `mailto:${t.footer.email}`;
      }, 700);
    }
  };

  const onKeyDown = (event) => {
    const list = inputs.current;
    if (event.key === "Enter") {
      run(value);
      setValue("");
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!list.length) return;
      cursor.current = cursor.current === -1 ? list.length - 1 : Math.max(0, cursor.current - 1);
      setValue(list[cursor.current]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (cursor.current === -1) return;
      cursor.current += 1;
      if (cursor.current >= list.length) {
        cursor.current = -1;
        setValue("");
      } else {
        setValue(list[cursor.current]);
      }
    } else if (
      event.key === "Tab" ||
      (event.key === "ArrowRight" && ghost && event.currentTarget.selectionStart === value.length)
    ) {
      if (ghost) {
        event.preventDefault();
        const needsSpace = !value.includes(" ") && ["open", "cat", "cd", "lang"].includes((value + ghost).trim());
        setValue(`${value}${ghost}${needsSpace ? " " : ""}`);
      } else if (event.key === "Tab") {
        event.preventDefault();
      }
    } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "l") {
      event.preventDefault();
      setEntries([]);
    }
  };

  return (
    <div className={className}>
      <div className="term" onClick={() => inputRef.current?.focus()}>
        <div className="term-bar">
          <div className="flex items-center gap-2.5 font-mono text-[12px]">
            <span className="h-2 w-2 rounded-full bg-ember/85" aria-hidden="true" />
            <span className="text-starlight/90">{t.terminal.host}</span>
            <span className="text-dust">zsh</span>
          </div>
          <div className="flex items-center gap-3">
            {entries.length > 0 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setEntries([]);
                }}
                className="font-mono text-[11px] text-dust transition-colors hover:text-starlight"
              >
                clear
              </button>
            )}
            {onClose && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                aria-label={t.nav.close}
                className="flex h-6 w-6 items-center justify-center rounded-md text-dust transition-colors hover:bg-white/10 hover:text-starlight"
              >
                <Close className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div
          ref={bodyRef}
          className="max-h-[420px] overflow-y-auto overscroll-contain p-6 font-mono text-[13px] leading-[1.68] md:p-7"
          aria-live="polite"
        >
          {entries.length > 0 && (
            <div className="mb-5">
              <TerminalLines entries={entries} t={t} onRun={run} compactNeofetch={compactNeofetch} />
            </div>
          )}

          <label className="relative flex items-center gap-2">
            <span className="shrink-0 select-none" aria-hidden="true">
              <span className="text-ember">eduardo</span>
              <span className="text-dust"> </span>
              <span className="text-ion">~</span>
              <span className="text-starlight"> ❯</span>
            </span>
            <span className="relative min-w-0 flex-1">
              {ghost && (
                <span
                  className="pointer-events-none absolute inset-0 overflow-hidden whitespace-pre font-mono text-[15px] sm:text-[13px]"
                  aria-hidden="true"
                >
                  <span className="invisible">{value}</span>
                  <span className="text-dust/55">{ghost}</span>
                </span>
              )}
              <input
                ref={inputRef}
                value={value}
                onChange={(event) => setValue(event.target.value)}
                onKeyDown={onKeyDown}
                aria-label={t.terminal.placeholder}
                placeholder={t.terminal.placeholder}
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                translate="no"
                className="relative w-full bg-transparent font-mono text-[15px] text-starlight outline-none placeholder:text-dust/70 sm:text-[13px]"
              />
            </span>
          </label>
        </div>

        {chips && (
          <ul
            className="flex flex-wrap items-center gap-2 border-t border-white/[0.08] bg-[#0e0e12] px-5 py-3 font-mono text-[11.5px]"
            aria-label={t.terminal.helpTitle}
          >
            {t.terminal.quick.map((cmd) => (
              <li key={cmd}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    run(cmd);
                  }}
                  className="rounded-md border border-white/[0.09] bg-white/[0.03] px-2.5 py-1 text-moon transition-[border-color,color,transform] duration-150 hover:border-white/25 hover:text-starlight active:scale-[0.97]"
                >
                  {cmd}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

// Global Spotlight-style Ghostty command shell modal triggered by `/` or the shell button.
export function CommandShellModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const off = ship.on((event) => {
      if (event === "shell:open") setOpen(true);
    });
    const onKey = (event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        return;
      }
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || document.activeElement?.isContentEditable) return;
      event.preventDefault();
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      off();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      onClick={() => setOpen(false)}
    >
      <div className="term-entry w-full max-w-[680px]" onClick={(e) => e.stopPropagation()}>
        <Terminal
          autoFocus
          compactNeofetch
          initialEntries={[{ key: "whoami", args: [], input: "whoami" }]}
          onNavigate={() => setOpen(false)}
          onClose={() => setOpen(false)}
        />
      </div>
    </div>
  );
}
