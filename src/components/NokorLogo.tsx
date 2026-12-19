import Image from "next/image";
import { cn } from "@/lib/utils";

interface NokorLogoMarkProps {
  className?: string;
  size?: number;
  priority?: boolean;
}

/**
 * Official Nokor Labs brand mark (geometric N + Khmer Prasat spire).
 */
export function NokorLogoMark({
  className,
  size = 34,
  priority = false,
}: NokorLogoMarkProps) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 overflow-hidden rounded-lg ring-1 ring-white/15 shadow-[0_0_16px_-4px_rgba(245,158,11,0.35)]",
        className
      )}
    >
      <Image
        src="/nokorlabs-logo.png"
        alt="Nokor Labs logo"
        width={size}
        height={size}
        priority={priority}
        className="h-full w-full object-cover"
      />
    </span>
  );
}

interface NokorWordmarkProps {
  className?: string;
  size?: "sm" | "md";
  priority?: boolean;
}

export function NokorBrand({
  className,
  size = "md",
  priority = false,
}: NokorWordmarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <NokorLogoMark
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
        <span className="text-slate-50">nokor</span>
        <span className="text-amber-400">labs</span>
      </span>
    </span>
  );
}
