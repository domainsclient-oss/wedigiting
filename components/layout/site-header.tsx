"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Logo } from "./logo";
import { mainNav, site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Arrow, buttonClasses } from "@/components/ui/link-button";

const ease = [0.16, 1, 0.3, 1] as const;

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [atTop, setAtTop] = useState(true);
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const [hovered, setHovered] = useState<number | null>(null);
  const { scrollY } = useScroll();

  // Close the menu whenever the route changes.
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  // Always pinned; turns solid once the page leaves the top.
  useMotionValueEvent(scrollY, "change", (y) => {
    setAtTop(y < 40);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = !atTop && !open;
  // Every page now opens on a charcoal hero, so the bar starts in paper type.
  const darkTop = true;
  const underlineAt = hovered ?? mainNav.findIndex((item) => isActive(pathname, item.href));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[translate,background-color,color] duration-500 ease-[var(--ease)]",
          solid
            ? "bg-char/80 text-paper backdrop-blur-md"
            : cn("bg-transparent", darkTop && !open ? "text-paper" : "text-char"),
        )}
      >
        <div className="container-site flex h-18 items-center justify-between gap-3 sm:gap-6 md:h-20">
          <Logo onClick={() => setOpen(false)} />

          <nav aria-label="Main" className="hidden lg:ml-auto lg:block" onPointerLeave={() => setHovered(null)}>
            <ul className="flex items-center gap-0.5 rounded-full border border-current/12 bg-current/[0.04] p-1 backdrop-blur-md">
              {mainNav.map((item, i) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onPointerEnter={() => setHovered(i)}
                      onFocus={() => setHovered(i)}
                      onBlur={() => setHovered(null)}
                      className={cn(
                        "relative isolate flex h-9 items-center gap-2 rounded-full px-4 text-[0.9375rem] transition-opacity duration-300",
                        active || underlineAt === i ? "opacity-100" : "opacity-75",
                      )}
                    >
                      {underlineAt === i && (
                        <motion.span
                          layoutId="nav-highlight"
                          aria-hidden
                          transition={{ type: "spring", stiffness: 380, damping: 34 }}
                          className="absolute inset-0 -z-10 rounded-full bg-current/10"
                        />
                      )}
                      {active && <span aria-hidden className="size-1.5 rounded-full bg-ember" />}
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className={buttonClasses({
                variant: open ? "char" : "ember",
                className: cn(
                  "h-11 gap-2 px-4 whitespace-nowrap sm:gap-3 sm:px-5",
                  darkTop && !solid && !open && "shadow-[0_0_2.5rem_rgb(255_90_31/0.35)]",
                ),
              })}
            >
              Let&apos;s talk <Arrow />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex h-11 items-center px-2 text-body font-medium underline decoration-2 underline-offset-[0.35em] lg:hidden"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease }}
            className="field-ember fixed inset-0 z-40 overflow-y-auto lg:hidden"
          >
            <nav aria-label="Mobile" className="container-site flex min-h-full flex-col justify-between pt-28 pb-10">
              <ul className="flex flex-col gap-1">
                {mainNav.map((item, i) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href} className="overflow-hidden">
                      <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: "0%" }}
                        transition={{ delay: 0.15 + i * 0.05, duration: 0.7, ease }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "display block py-1 text-[clamp(2.75rem,13vw,5rem)]",
                            active && "underline decoration-[0.06em] underline-offset-[0.12em]",
                          )}
                        >
                          {item.label}
                        </Link>
                      </motion.div>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-12 grid gap-2 text-lead">
                <a href={site.phone.href} className="link-line w-fit">
                  {site.phone.display}
                </a>
                <a href={site.email.href} className="link-line w-fit">
                  {site.email.display}
                </a>
                <a
                  href={whatsappLink("Hi Wedigiting, I'd like to discuss a project.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line w-fit"
                >
                  WhatsApp us
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
