"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LangProvider, useLang } from "@/components/LangProvider";
import Starfield from "@/components/Starfield";

export default function NotFound() {
  return (
    <LangProvider>
      <Starfield />
      <Lost />
    </LangProvider>
  );
}

function Lost() {
  const { t } = useLang();
  const pathname = usePathname();
  // The not-found HTML is generated without a path, so it is filled in after mount.
  const [path, setPath] = useState("");

  useEffect(() => {
    setPath(pathname ?? "");
  }, [pathname]);

  return (
    <main id="main" className="relative flex min-h-[100svh] items-center px-6 pt-16 md:px-10">
      <div className="mx-auto w-full max-w-[1200px]">
        <p className="font-mono text-[14px] text-ember">
          $ cd <span className="text-starlight">{path}</span>
        </p>
        <p className="mt-2 font-mono text-[13px] text-dust">
          cd: {path}: {t.notFound.error}
        </p>
        <h1 className="mt-12 font-pixel text-[clamp(5rem,16vw,13rem)] leading-[0.85] tracking-[-0.04em]">404</h1>
        <p className="mt-6 max-w-[44ch] text-lg leading-[1.5] text-moon">{t.notFound.hint}</p>
        <Link href="/" className="btn btn-primary mt-10">
          {t.notFound.back}
        </Link>
      </div>
    </main>
  );
}
