"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "./LangProvider";
import { Check, Copy } from "./Icons";
import { cx } from "@/lib/cx";

// Copies the address and says so. Falls back to opening the mail app.
export default function CopyEmail({ variant = "ghost", className = "" }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(t.footer.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${t.footer.email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className={cx("btn", variant === "primary" ? "btn-primary" : "btn-ghost", className)}
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      <span>{copied ? t.footer.copied : t.footer.copy}</span>
    </button>
  );
}
