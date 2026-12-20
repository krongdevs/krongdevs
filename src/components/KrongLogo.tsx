import Image from "next/image";
import krongLogo from "../../public/krongdevs-logo.png";
import { cn } from "@/lib/utils";

interface KrongLogoMarkProps {
  className?: string;
  size?: number;
  priority?: boolean;
}

/**
 * Official KrongDevs brand mark (geometric K + Khmer Prasat spire).
 */
export function KrongLogoMark({
  className,
  size = 34,
  priority = false,
}: KrongLogoMarkProps) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 overflow-hidden rounded-lg ring-1 ring-slate-900/10 dark:ring-white/15 shadow-[0_0_16px_-4px_rgba(245,158,11,0.35)]",
        className
      )}
    >
      <Image
        src={krongLogo}
        alt="KrongDevs logo"
        width={size}
        height={size}
        priority={priority}
        className="h-full w-full object-cover"
      />
    </span>
  );
}

interface KrongWordmarkProps {
  className?: string;
  size?: "sm" | "md";
  priority?: boolean;
}

export function KrongBrand({
  className,
  size = "md",
  priority = false,
}: KrongWordmarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <KrongLogoMark
        size={size === "sm" ? 28 : 34}
        priority={priority}
        className={cn(
          "transition-transform duration-300 group-hover:scale-105",
          size === "sm" ? "h-7 w-7" : "h-8 w-8"
        )}
      />
      <span
        className={cn(
          "font-semibold tracking-tight leading-none",
          size === "sm" ? "text-base" : "text-lg"
        )}
      >
        <span className="text-slate-900 dark:text-slate-50">krong</span>
        <span className="text-amber-600 dark:text-amber-400">devs</span>
      </span>
    </span>
  );
}
