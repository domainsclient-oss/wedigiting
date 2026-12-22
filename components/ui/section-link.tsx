"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { scrollToHash, splitHref } from "@/lib/smooth-hash";

/**
 * A link to a section ("/#services", "#main"). On the section's own page it
 * glides there quickly; from any other page it navigates as a normal link.
 */
export function SectionLink({ href, onClick, ...props }: React.ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();
  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        const { path, hash } = href.startsWith("#") ? { path: pathname, hash: href.slice(1) } : splitHref(href);
        if (hash && path === pathname && scrollToHash(hash)) e.preventDefault();
      }}
      {...props}
    />
  );
}
