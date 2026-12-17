import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Wordmark: the brand's orange "W" square beside the name. Colour follows the field via currentColor. */
export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Wedigiting, home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <LogoMark className="size-8 transition-transform duration-500 ease-[var(--ease)] group-hover:-translate-y-0.5" />
      <span className="text-[1.25rem] font-semibold tracking-[-0.04em] [font-variation-settings:'wdth'_88]">Wedigiting</span>
    </Link>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/images/favicon-32x32.png"
      alt=""
      aria-hidden
      width={32}
      height={32}
      unoptimized
      className={cn("shrink-0 object-contain", className)}
    />
  );
}
