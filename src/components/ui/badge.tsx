import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "navy" | "blue" | "gold" | "success" | "neutral";
}

export function Badge({ className, tone = "blue", ...props }: BadgeProps) {
  const tones: Record<NonNullable<BadgeProps["tone"]>, string> = {
    navy: "bg-[#081A34] text-white",
    blue: "bg-[#0875C9]/10 text-[#0875C9] border border-[#0875C9]/20",
    gold: "bg-[#FFC738] text-[#081A34]",
    success: "bg-emerald-50 text-emerald-800 border border-emerald-200",
    neutral: "bg-slate-100 text-slate-700 border border-slate-200",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold",
        tones[tone],
        className
      )}
      {...props}
    />
  );
}
