"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

/** Elements already revealed. Kept across navigations so persistent parts (footer) don't replay. */
const shown = new WeakSet<Element>();

/**
 * One observer for every [data-reveal] element on the page. Elements are only
 * hidden while the `js` class is on <html>, so content never stays invisible
 * when script fails. Stagger with style={{ "--d": "70ms" }}.
 *
 * The reveal plays through the Web Animations API rather than by setting an
 * attribute: the observer can reach nodes React has not hydrated yet, and an
 * added attribute there is reported as a hydration mismatch.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const play = (el: Element, keyframes: Keyframe[], duration: number, delay: number) =>
      el.animate(keyframes, {
        duration: reduce ? 0 : duration,
        delay: reduce ? 0 : delay,
        easing: EASE,
        fill: "forwards",
      });

    const open = (child: Element, delay = 0, duration = 1100) =>
      play(child, [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], duration, delay);

    const show = (el: Element) => {
      io.unobserve(el);
      if (shown.has(el)) return;
      shown.add(el);
      const delay = parseFloat(getComputedStyle(el).getPropertyValue("--d")) || 0;
      if (el.getAttribute("data-reveal") === "picture") {
        for (const child of Array.from(el.children)) open(child, delay);
      } else {
        play(el, [{ opacity: 0, translate: "0 24px" }, { opacity: 1, translate: "0 0" }], 900, delay);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Also reveal anything already scrolled past, e.g. after End or an anchor jump.
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) show(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const pending = () => Array.from(document.querySelectorAll("[data-reveal]")).filter((el) => !shown.has(el));
    const scan = () => {
      pending().forEach((el) => io.observe(el));
      // A picture already open keeps any child React swaps in later visible.
      document.querySelectorAll('[data-reveal="picture"]').forEach((el) => {
        if (!shown.has(el)) return;
        for (const child of Array.from(el.children)) if (child.getAnimations().length === 0) open(child, 0, 0);
      });
    };
    scan();

    // A fast jump can carry an element from below the fold to above it between two
    // observer checks, so it never "intersects". Catch those once scrolling settles.
    let frame = 0;
    const catchUp = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() =>
        pending().forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight * 0.92) show(el);
        }),
      );
    };
    window.addEventListener("scroll", catchUp, { passive: true });

    // Elements rendered later (route segments streaming in) are picked up too.
    // Batched to one scan per frame: live scenes add and remove nodes constantly.
    let scanFrame = 0;
    const mo = new MutationObserver(() => {
      if (scanFrame) return;
      scanFrame = requestAnimationFrame(() => {
        scanFrame = 0;
        scan();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(scanFrame);
      window.removeEventListener("scroll", catchUp);
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
