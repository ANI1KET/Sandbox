"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import * as SwitchPrimitives from "@radix-ui/react-switch";

import { cn } from "@/lib/utils";

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root> & {
    size?: "sm" | "lg";
    isLoading?: boolean;
  }
>(({ className, size = "lg", isLoading, disabled, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      "peer inline-flex shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=unchecked]:bg-slate-200 dark:data-[state=unchecked]:bg-slate-800 data-[state=checked]:bg-primary",
      size === "lg" ? "h-6 w-11" : "h-4 w-7",
      className
    )}
    disabled={disabled || isLoading}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        "pointer-events-none flex items-center justify-center rounded-full shadow-lg ring-0 transition-all bg-background",
        isLoading && "animate-pulse",
        size === "lg"
          ? "h-5 w-5 data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
          : "h-3 w-3 data-[state=checked]:translate-x-3 data-[state=unchecked]:translate-x-0"
      )}
    >
      {isLoading && (
        <Loader2
          className={cn(
            "animate-spin text-black dark:text-white",
            size === "lg" ? "h-3 w-3" : "h-2 w-2"
          )}
        />
      )}
    </SwitchPrimitives.Thumb>
  </SwitchPrimitives.Root>
));
Switch.displayName = "Switch";

export { Switch };
