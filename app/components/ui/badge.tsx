import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center font-semibold text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-ring",
  {
    variants: {
      variant: {
        default: "bg-primary-500 text-white border-transparent",
        destructive: "bg-btn-destructive text-white border-transparent",
        secondary:
          "bg-gray-200/60 text-gray-900 border-transparent dark:text-white dark:bg-gray-800",
        outline:
          "bg-transparent text-gray-900 border border-gray-200 dark:border-gray-700 dark:text-white",
      },
      shape: {
        pill: "rounded-full",
        rounded: "rounded-btn-base",
      },
    },
    defaultVariants: {
      shape: "rounded",
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, shape, ...props }: BadgeProps) {
  return (
    <div
      className={cn(badgeVariants({ variant, shape }), className)}
      style={{
        paddingTop: "4px",
        paddingLeft: "8px",
        paddingRight: "8px",
        paddingBottom: "4px",
        whiteSpace: "nowrap",
      }}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
