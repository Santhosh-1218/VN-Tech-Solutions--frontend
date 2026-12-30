import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "w-full min-h-28 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-[#081A34] placeholder:text-slate-400 transition-colors focus:border-[#0875C9]",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
