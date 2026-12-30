import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full min-h-12 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-[#081A34] placeholder:text-slate-400 transition-colors focus:border-[#0875C9]",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
