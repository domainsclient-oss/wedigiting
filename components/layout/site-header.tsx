"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowDownRight, ChevronDown, ChevronRight } from "lucide-react";
import { Logo } from "./logo";
import { mainNav, servicesMenu, site, whatsappLink } from "@/lib/site";
import { scrollToHash, splitHref } from "@/lib/smooth-hash";
import { cn } from "@/lib/utils";
import { Arrow, buttonClasses } from "@/components/ui/link-button";

const ease = [0.16, 1, 0.3, 1] as const;

function isActive(pathname: string, item: { href: string; menu?: boolean }) {
  // Both service divisions light up "Services".
  if (item.menu) return servicesMenu.some((g) => pathname.startsWith(g.href));
  if (item.href === "/") return pathname === "/";
  return pathname.startsWith(item.href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [atTop, setAtTop] = useState(true);
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const [hovered, setHovered] = useState<number | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  // The division whose services fly out to the right of the dropdown.
  const [flyout, setFlyout] = useState<number | null>(null);
  const pendingHash = useRef<string | null>(null);
  const { scrollY } = useScroll();

  // Close the menu whenever the route changes.
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
    setServicesOpen(false);
  }

  // After moving to another page from the services dropdown, glide to the chosen section.
  useEffect(() => {
    const hash = pendingHash.current;
    if (!hash) return;
    pendingHash.current = null;
    let frame = 0;
    let tries = 0;
    // Arriving on a new page: land on the section at once rather than gliding down from the top.
    const seek = () => {
      if (scrollToHash(hash, { instant: true }) || ++tries > 60) return;
      frame = requestAnimationFrame(seek);
    };
    frame = requestAnimationFrame(seek);
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  /** Section links in the dropdown: smooth-scroll in place, or navigate then scroll. */
  const goToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const { path, hash } = splitHref(href);
    if (!hash) return;
    e.preventDefault();
    setServicesOpen(false);
    setOpen(false);
    if (path === pathname) {
      scrollToHash(hash);
    } else {
      pendingHash.current = hash;
      router.push(path);
    }
  };

  useEffect(() => {
    if (!servicesOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setServicesOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [servicesOpen]);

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
  const underlineAt = hovered ?? mainNav.findIndex((item) => isActive(pathname, item));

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
                const active = isActive(pathname, item);
                const isServices = !!item.menu;
                const openServices = () => {
                  if (!servicesOpen) setFlyout(null);
                  setServicesOpen(true);
                };
                return (
                  <li
                    key={item.href}
                    className={cn(isServices && "relative")}
                    onPointerEnter={isServices ? openServices : undefined}
                    onPointerLeave={isServices ? () => setServicesOpen(false) : undefined}
                    onFocus={isServices ? openServices : undefined}
                    onBlur={
                      isServices
                        ? (e) => {
                            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setServicesOpen(false);
                          }
                        : undefined
                    }
                  >
                    {(() => {
                      const pillClass = cn(
                        "relative isolate flex h-9 items-center gap-2 rounded-full px-4 text-[0.9375rem] transition-opacity duration-300",
                        active || underlineAt === i ? "opacity-100" : "opacity-75",
                      );
                      const pill = (
                    <>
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
                      {isServices && (
                        <ChevronDown
                          aria-hidden
                          className={cn(
                            "-mr-1 size-3.5 transition-transform duration-300",
                            servicesOpen && "rotate-180",
                          )}
                          strokeWidth={2}
                        />
                      )}
                    </>
                      );
                      // "Services" only opens the dropdown; the divisions inside it carry the links.
                      return isServices ? (
                        <button
                          type="button"
                          aria-haspopup="true"
                          aria-expanded={servicesOpen}
                          onPointerEnter={() => setHovered(i)}
                          onFocus={() => setHovered(i)}
                          onBlur={() => setHovered(null)}
                          onClick={openServices}
                          className={cn(pillClass, "cursor-default")}
                        >
                          {pill}
                        </button>
                      ) : (
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          onPointerEnter={() => setHovered(i)}
                          onFocus={() => setHovered(i)}
                          onBlur={() => setHovered(null)}
                          className={pillClass}
                        >
                          {pill}
                        </Link>
                      );
                    })()}

                    {isServices && (
                      <AnimatePresence>
                        {servicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.25, ease }}
                            className="absolute top-full left-1/2 z-50 -translate-x-[14rem] pt-3"
                          >
                            <ul className="w-max min-w-[17rem] border border-paper/12 bg-char/95 p-2 text-paper shadow-[0_1.5rem_4rem_rgb(0_0_0/0.45)] backdrop-blur-md">
                              {servicesMenu.map((g, gi) =>
                                g.flat ? (
                                  // No heading: this division's services are rows of the list itself.
                                  g.items.map((s) => (
                                    <li key={s.href}>
                                      <Link
                                        href={s.href}
                                        onPointerEnter={() => setFlyout(null)}
                                        onFocus={() => setFlyout(null)}
                                        onClick={(e) => goToSection(e, s.href)}
                                        className="group/s flex items-center gap-2.5 px-3 py-3 text-[0.9375rem] whitespace-nowrap text-paper/70 transition-colors duration-300 hover:bg-paper/[0.06] hover:text-paper"
                                      >
                                        <span
                                          aria-hidden
                                          className="size-1.5 shrink-0 rounded-full bg-paper/25 transition-colors duration-300 group-hover/s:bg-ember"
                                        />
                                        {s.label}
                                      </Link>
                                    </li>
                                  ))
                                ) : (
                                  <li key={g.href} className="relative">
                                    {/* Division: hover to fly its services out to the right */}
                                    <Link
                                      href={g.href}
                                      onPointerEnter={() => setFlyout(gi)}
                                      onFocus={() => setFlyout(gi)}
                                      onClick={() => setServicesOpen(false)}
                                      aria-expanded={flyout === gi}
                                      className={cn(
                                        "flex items-center justify-between gap-3 px-3 py-3 text-[0.9375rem] transition-colors duration-300",
                                        flyout === gi ? "bg-paper/[0.06] text-paper" : "text-paper/70 hover:text-paper",
                                      )}
                                    >
                                      <span className="flex items-center gap-2.5">
                                        <span
                                          aria-hidden
                                          className={cn(
                                            "size-1.5 rounded-full transition-colors duration-300",
                                            flyout === gi ? "bg-ember" : "bg-paper/25",
                                          )}
                                        />
                                        {g.label}
                                      </span>
                                      <ChevronRight
                                        aria-hidden
                                        className={cn("size-3.5 transition-colors", flyout === gi ? "text-ember" : "text-paper/40")}
                                        strokeWidth={2}
                                      />
                                    </Link>

                                    <AnimatePresence>
                                      {flyout === gi && (
                                        <motion.ul
                                          initial={{ opacity: 0, x: -6 }}
                                          animate={{ opacity: 1, x: 0 }}
                                          exit={{ opacity: 0, x: -6 }}
                                          transition={{ duration: 0.25, ease }}
                                          // Flush against the panel's right edge, so the pointer never crosses a gap.
                                          className="absolute top-0 left-full -mt-[calc(0.5rem+1px)] ml-[calc(0.5rem+1px)] w-[18rem] border border-paper/12 bg-char/95 p-2 shadow-[0_1.5rem_4rem_rgb(0_0_0/0.45)] backdrop-blur-md"
                                        >
                                          {g.items.map((s) => (
                                            <li key={s.href}>
                                              <Link
                                                href={s.href}
                                                onFocus={() => setFlyout(gi)}
                                                onClick={(e) => goToSection(e, s.href)}
                                                className="group/s flex items-center gap-2 px-3 py-2 text-small text-paper/75 transition-colors duration-300 hover:bg-paper/[0.04] hover:text-paper"
                                              >
                                                <span className="flex-1 transition-transform duration-300 ease-[var(--ease)] group-hover/s:translate-x-1">
                                                  {s.label}
                                                </span>
                                                <ArrowDownRight
                                                  aria-hidden
                                                  className="size-3.5 shrink-0 text-ember opacity-0 transition-opacity duration-300 group-hover/s:opacity-100"
                                                />
                                              </Link>
                                            </li>
                                          ))}
                                        </motion.ul>
                                      )}
                                    </AnimatePresence>
                                  </li>
                                ),
                              )}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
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
                  const active = isActive(pathname, item);
                  return (
                    <li key={item.href} className="overflow-hidden">
                      <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: "0%" }}
                        transition={{ delay: 0.15 + i * 0.05, duration: 0.7, ease }}
                      >
                        {item.menu ? (
                          // Heading only: the division links below it are the destinations.
                          <p className="display block py-1 text-[clamp(2.75rem,13vw,5rem)]">{item.label}</p>
                        ) : (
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
                        )}
                        {item.menu && (
                          <div className="flex flex-wrap gap-x-6 gap-y-1 pb-2 text-lead">
                            {servicesMenu.flatMap((g) =>
                              g.flat
                                ? g.items.map((s) => (
                                    <Link
                                      key={s.href}
                                      href={s.href}
                                      onClick={(e) => goToSection(e, s.href)}
                                      className="link-line w-fit opacity-80"
                                    >
                                      {s.label}
                                    </Link>
                                  ))
                                : [
                                    <Link
                                      key={g.href}
                                      href={g.href}
                                      onClick={() => setOpen(false)}
                                      aria-current={pathname === g.href ? "page" : undefined}
                                      className="link-line w-fit opacity-80"
                                    >
                                      {g.label}
                                    </Link>,
                                  ],
                            )}
                          </div>
                        )}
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
