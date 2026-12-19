import { cn } from "@/lib/utils";

interface NokorLogoMarkProps {
  className?: string;
}

/**
 * Minimalist geometric "N" crowned by a Khmer Prasat spire silhouette.
 * Uses currentColor for the structural "N" so it adapts across light and dark contexts,
 * paired with Nokor Labs signature gold (#F59E0B / #FBBF24) for the spire.
 */
export function NokorLogoMark({ className }: NokorLogoMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-8 w-8 shrink-0", className)}
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="8.5"
        className="fill-slate-950/90 stroke-white/15"
        strokeWidth="1.25"
      />
      {/* Prasat spire tiers */}
      <path d="M18 4.6L20.4 8.5H15.6L18 4.6Z" fill="#FBBF24" />
      <path d="M13.6 10.1H22.4L21.1 12H14.9L13.6 10.1Z" fill="#F59E0B" />
      {/* Geometric N */}
      <path
        d="M10.2 28.8V14.4H13.7L22.3 24.2V14.4H25.8V28.8H22.3L13.7 19V28.8H10.2Z"
        fill="currentColor"
      />
      {/* Subtle gold architectural diagonal accent */}
      <path
        d="M13.7 14.4L22.3 24.2"
        stroke="#FBBF24"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeOpacity="0.9"
      />
    </svg>
  );
}

interface NokorWordmarkProps {
  className?: string;
  size?: "sm" | "md";
}

export function NokorBrand({ className, size = "md" }: NokorWordmarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <NokorLogoMark
        className={cn(
          "text-slate-50 transition-transform duration-300 group-hover:scale-105",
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
