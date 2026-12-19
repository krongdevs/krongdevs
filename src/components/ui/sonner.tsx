"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

export function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      theme="dark"
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast:
            "group border border-white/10 bg-[#0B1221]/95 text-slate-100 shadow-2xl backdrop-blur-xl rounded-xl font-sans",
          description: "text-slate-400 text-xs font-mono",
          actionButton: "bg-amber-500 text-slate-950 font-medium",
          cancelButton: "bg-white/10 text-slate-200",
        },
      }}
      {...props}
    />
  );
}
