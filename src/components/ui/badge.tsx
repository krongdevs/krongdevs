import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-amber-400/30 bg-amber-500/10 text-amber-300",
        secondary:
          "border-white/10 bg-white/[0.04] text-slate-300",
        outline:
          "border-white/15 bg-transparent text-slate-300",
        success:
          "border-emerald-400/25 bg-emerald-500/10 text-emerald-300",
        dev:
          "border-amber-400/25 bg-amber-500/10 text-amber-300",
      },
    },
    defaultVariants: {
      variant: "secondary",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
