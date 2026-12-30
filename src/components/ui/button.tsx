import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "gold" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", type = "button", ...props }, ref) => {
    const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
      primary:
        "bg-[#0875C9] text-white hover:bg-[#065FA3] shadow-sm disabled:opacity-60",
      secondary:
        "bg-[#081A34] text-white hover:bg-[#0F294D] shadow-sm disabled:opacity-60",
      gold:
        "bg-[#FFC738] text-[#081A34] font-semibold hover:bg-[#E0A81E] shadow-sm disabled:opacity-60",
      outline:
        "border border-slate-300 bg-white text-[#081A34] hover:bg-slate-50 disabled:opacity-60",
      ghost:
        "text-[#081A34] hover:bg-slate-100 disabled:opacity-60",
    };
    const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
      sm: "min-h-10 px-3.5 py-2 text-sm",
      md: "min-h-12 px-5 py-2.5 text-sm",
      lg: "min-h-12 px-6 py-3 text-base",
    };

    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors cursor-pointer disabled:cursor-not-allowed",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
