"use client";

import { scrollToHash } from "@/lib/smooth-hash";

/** An in-page anchor (href="#id") that glides to its section. */
export function SmoothHashLink({ href, onClick, ...props }: React.ComponentProps<"a"> & { href: `#${string}` }) {
  return (
    <a
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        if (scrollToHash(href)) e.preventDefault();
      }}
      {...props}
    />
  );
}
