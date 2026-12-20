"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "./LangProvider";
import { useScrollSpy } from "./useScrollSpy";
import { Close, GitHub, Menu, TerminalIcon } from "./Icons";
import { cx } from "@/lib/cx";
import { ship } from "@/lib/ship";

const links = [
  ["about", "/#about"],
  ["projects", "/#projects"],
  ["security", "/#security"],
  ["experience", "/#experience"],
  ["stack", "/#stack"],
  ["blog", "/#blog"],
];
const menuLinks = [...links, ["contact", "/#contact"]];

export default function Nav() {
  const { lang, setLang, t } = useLang();
  const pathname = usePathname();
  const active = useScrollSpy(links.map(([key]) => key));
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [instant, setInstant] = useState(false);
  const barRef = useRef(null);
  const menuButton = useRef(null);
  const firstLink = useRef(null);
  const wasOpen = useRef(false);

  const isCurrent = (key) => (key === "blog" ? pathname.startsWith("/blog") : active === key);

  useEffect(() => {
    let raf = 0;
    const sync = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") {
        setInstant(true);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    firstLink.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
    } else if (wasOpen.current) {
      wasOpen.current = false;
      menuButton.current?.focus();
    }
  }, [open]);

  return (
    <>
      <header
        className={cx(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-200",
          scrolled || open
            ? "border-line bg-space/95"
            : "border-transparent bg-transparent",
        )}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden"
          aria-hidden="true"
        >
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-gradient-to-r from-white/30 via-white/75 to-ember/90"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-starlight focus:px-4 focus:py-2 focus:font-mono text-[13px] focus:text-space"
        >
          {t.nav.skip}
        </a>
        <nav
          className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 px-6 md:px-10"
          aria-label={t.nav.label}
        >
          <Link
            href="/"
            className="font-mono text-[13.5px] tracking-[-0.02em] text-starlight transition-opacity hover:opacity-80"
            aria-label="fabisiak.dev"
            translate="no"
          >
            fabisiak<span className="text-dust">.dev</span>
          </Link>

          <ul className="hidden items-center gap-7 md:flex">
            {links.map(([key, href]) => (
              <li key={key}>
                <Link
                  href={href}
                  aria-current={isCurrent(key) ? "location" : undefined}
                  className={cx(
                    "nav-link text-[13.5px] transition-colors",
                    isCurrent(key) ? "text-starlight" : "text-moon hover:text-starlight",
                  )}
                >
                  {t.nav[key]}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => ship.emit("shell:open")}
              className="hidden h-8 items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 font-mono text-[11.5px] text-moon transition-[border-color,color] duration-150 hover:border-line-strong hover:text-starlight sm:inline-flex"
            >
              <TerminalIcon className="h-3 w-3 text-ember" />
              <kbd className="text-dust">/</kbd>
            </button>

            <div className="flex items-center gap-1.5 font-mono text-[12px]" role="group" aria-label="Language">
              {["pt", "en"].map((code, i) => (
                <span key={code} className="inline-flex items-center gap-1.5">
                  {i > 0 && <span className="text-white/20" aria-hidden="true">/</span>}
                  <button
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    className={cx(
                      "px-0.5 uppercase transition-colors",
                      lang === code ? "text-starlight" : "text-dust hover:text-moon",
                    )}
                  >
                    {code}
                  </button>
                </span>
              ))}
            </div>

            <a
              href="https://github.com/fabisiakeduardo"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-8 w-8 items-center justify-center text-moon transition-colors hover:text-starlight"
            >
              <GitHub className="h-[18px] w-[18px]" />
            </a>

            <button
              ref={menuButton}
              type="button"
              onClick={() => {
                setInstant(false);
                setOpen((value) => !value);
              }}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? t.nav.close : t.nav.menu}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-starlight md:hidden"
            >
              {open ? <Close className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.label}
        inert={!open}
        className={cx(
          "fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-space px-6 pb-10 pt-20 transition-[opacity,transform] ease-out md:hidden",
          open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0",
          instant ? "duration-0" : "duration-200",
        )}
      >
        <ul className="border-b border-line">
          {menuLinks.map(([key, href], i) => (
            <li key={key} className="border-t border-line first:border-t-0">
              <Link
                ref={i === 0 ? firstLink : undefined}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={isCurrent(key) ? "location" : undefined}
                className={cx(
                  "flex items-baseline gap-5 py-4 text-[2rem] leading-tight tracking-[-0.02em] focus-visible:outline-none focus-visible:text-ember",
                  isCurrent(key) ? "text-starlight" : "text-moon",
                )}
              >
                {t.nav[key]}
              </Link>
            </li>
          ))}
        </ul>
        <a href={`mailto:${t.footer.email}`} className="mt-auto pt-10 font-mono text-[14px] text-moon hover:text-starlight">
          {t.footer.email}
        </a>
      </div>
    </>
  );
}
