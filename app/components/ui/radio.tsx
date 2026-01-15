"use client";

import * as React from "react";
import { Circle, Check } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";

import { cn } from "@/lib/utils";

const radioVariants = cva(
  "peer aspect-square shrink-0 rounded-full border border-primary dark:border-white text-primary dark:text-white ring-offset-background focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:focus-visible:ring-white focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        lg: "h-5 w-5",
        default: "h-4 w-4",
        sm: "h-[14px] w-[14px]",
      },
    },
    defaultVariants: { size: "default" },
  }
);

const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>(({ className, ...props }, ref) => (
  <RadioGroupPrimitive.Root
    className={cn("grid gap-2", className)}
    {...props}
    ref={ref}
  />
));

const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item> &
    VariantProps<typeof radioVariants> & { iconType?: "dot" | "check" }
>(({ className, size, iconType = "dot", ...props }, ref) => (
  <RadioGroupPrimitive.Item
    ref={ref}
    className={cn(radioVariants({ size, className }))}
    {...props}
  >
    <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
      {iconType === "check" ? (
        <Check
          className={cn(
            size === "sm"
              ? "h-2.5 w-2.5"
              : size === "lg"
              ? "h-3.5 w-3.5"
              : "h-3 w-3",
            ""
          )}
        />
      ) : (
        <Circle
          className={cn(
            size === "sm"
              ? "h-1.5 w-1.5"
              : size === "lg"
              ? "h-2.5 w-2.5"
              : "h-2 w-2",
            "fill-current text-current"
          )}
        />
      )}
    </RadioGroupPrimitive.Indicator>
  </RadioGroupPrimitive.Item>
));

export { RadioGroup, RadioGroupItem };
