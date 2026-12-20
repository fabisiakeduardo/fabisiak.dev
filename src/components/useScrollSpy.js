"use client";

import { useEffect, useState } from "react";

// Returns the id of the section currently in view, or "" while the hero is on screen.
export function useScrollSpy(ids) {
  const [active, setActive] = useState("");
  const key = ids.join("|");

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const line = window.scrollY + window.innerHeight * 0.38;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= line) current = id;
      }
      setActive(current);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return active;
}
