import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Square buttons. On hover a contrasting fill rises from the bottom edge
 * (the site's motion verb: rise from the waterline).
 *  - ember: orange button, for charcoal and paper fields
 *  - char:  charcoal button, for ember fields
 *  - paper: paper button, for charcoal fields when ember is already used
 */
type Variant = "ember" | "char" | "paper";

const base =
  "group/btn relative isolate inline-flex items-center justify-center gap-3 overflow-hidden font-medium tracking-[-0.01em] " +
  "before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:transition-transform before:duration-500 before:ease-[var(--ease)] " +
  "hover:before:scale-y-100 active:translate-y-px transition-[color,translate] duration-300 ease-[var(--ease)] " +
  "disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  ember: "bg-ember text-char before:bg-char hover:text-paper",
  char: "bg-char text-paper before:bg-paper hover:text-char",
  paper: "bg-paper text-char before:bg-ember hover:text-char",
};

const sizes = {
  md: "h-12 px-6 text-body",
  lg: "h-14 px-7 text-body",
};

export function buttonClasses({
  variant = "ember",
  size = "md",
  className,
}: { variant?: Variant; size?: keyof typeof sizes; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Arrow({ className }: { className?: string }) {
  return (
    <ArrowUpRight
      aria-hidden
      className={cn(
        "size-[1.1em] transition-transform duration-500 ease-[var(--ease)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5",
        className,
      )}
    />
  );
}

type LinkButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: keyof typeof sizes;
  className?: string;
  icon?: boolean;
};

export function LinkButton({ href, children, variant = "ember", size = "md", className, icon = true }: LinkButtonProps) {
  const classes = buttonClasses({ variant, size, className });
  const content = (
    <>
      <span>{children}</span>
      {icon && <Arrow />}
    </>
  );

  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a href={href} className={classes} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
