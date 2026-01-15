import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-regular rounded-btn-base whitespace-nowrap transition-all outline-none disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        ghost: "bg-transparent",
        primary: "bg-btn-primary text-white hover:bg-btn-primary-hover",
        destructive:
          "bg-btn-destructive text-white hover:bg-btn-destructive-hover",
        secondary: "bg-btn-secondary text-black hover:bg-btn-secondary-hover",
        outline:
          "border border-btn-outline-border bg-transparent hover:bg-btn-outline-hover",
      },
      size: {
        sm: "min-h-btn-h-sm text-sm px-btn-padding-sm py-btn-padding-xs",
        xs: "min-h-btn-h-xs text-xs px-btn-padding-sm py-btn-padding-xs",
        lg: "min-h-btn-h-lg text-base px-btn-padding-xl py-btn-padding-xs",
        default: "min-h-btn-h-def text-sm px-btn-padding-md py-btn-padding-xs",
      },
    },
    defaultVariants: {
      size: "default",
      variant: "primary",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
