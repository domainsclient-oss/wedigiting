import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** The brand lockup (orange mark + white "WEDIGITING") used in the header and footer. */
export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Wedigiting, home"
      className={cn("group inline-flex shrink-0 items-center", className)}
    >
      <Image
        src="/images/wedigiting-logo-white.png"
        alt=""
        aria-hidden
        width={190}
        height={30}
        loading="eager"
        sizes="190px"
        className="h-5 w-auto transition-transform min-[400px]:h-6 duration-500 ease-[var(--ease)] group-hover:-translate-y-0.5 sm:h-[30px]"
      />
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
