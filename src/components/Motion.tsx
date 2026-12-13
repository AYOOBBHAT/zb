"use client";

import { useEffect } from "react";

/**
 * Site-wide motion layer:
 * - reveals [data-reveal] elements as they scroll into view
 * - drives the scroll progress bar and the "scrolled" header state
 * - feeds pointer + scroll position to the hero as CSS variables for parallax
 */
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Scroll reveal
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el) => io.observe(el));

    // Scroll progress, header state, hero parallax
    const header = document.querySelector("header.site");
    const hero = document.querySelector<HTMLElement>(".hero");
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        const max = root.scrollHeight - window.innerHeight;
        root.style.setProperty("--progress", String(max > 0 ? y / max : 0));
        header?.classList.toggle("scrolled", y > 12);
        if (hero && !reduced && y < hero.offsetHeight * 1.2) {
          hero.style.setProperty("--scroll", String(y));
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Pointer tilt on the hero document (fine pointers only)
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      if (!hero) return;
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      hero.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };
    const onLeave = () => {
      hero?.style.setProperty("--mx", "0");
      hero?.style.setProperty("--my", "0");
    };
    if (hero && fine && !reduced) {
      hero.addEventListener("pointermove", onMove);
      hero.addEventListener("pointerleave", onLeave);
    }

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      hero?.removeEventListener("pointermove", onMove);
      hero?.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div className="scroll-progress" aria-hidden="true" />;
}
