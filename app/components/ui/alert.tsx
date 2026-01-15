import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const alertVariants = cva(
  "relative flex flex-col justify-center border transition-colors overflow-hidden",
  {
    variants: {
      variant: {
        info: "bg-alert-info-bg border-alert-info-br text-alert-info dark:bg-alert-dark-info-bg dark:border-alert-dark-info-br dark:text-alert-dark-info",
        default:
          "bg-alert-default-bg border-alert-default-br text-alert-default dark:bg-alert-dark-default-bg dark:border-alert-dark-default-br dark:text-alert-dark-default",
        success:
          "bg-alert-success-bg border-alert-success-br text-alert-success dark:bg-alert-dark-success-bg dark:border-alert-dark-success-br dark:text-alert-dark-success",
        warning:
          "bg-alert-warning-bg border-alert-warning-br text-alert-warning dark:bg-alert-dark-warning-bg dark:border-alert-dark-warning-br dark:text-alert-dark-warning",
        destructive:
          "bg-alert-destructive-bg border-alert-destructive-br text-alert-destructive dark:bg-alert-dark-destructive-bg dark:border-alert-dark-destructive-br dark:text-alert-dark-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const badgeVariants = cva(
  "rounded border font-semibold border-gray-200 dark:border-gray-800 text-xs flex items-center justify-center",
  {
    variants: {
      variant: {
        info: "bg-alert-info-bg text-alert-info dark:bg-alert-dark-info-bg dark:text-alert-dark-info",
        default:
          "bg-alert-default-bg text-alert-default dark:bg-alert-dark-default-bg dark:text-alert-dark-default",
        success:
          "bg-alert-success-bg text-alert-success dark:bg-alert-dark-success-bg dark:text-alert-dark-success",
        warning:
          "bg-alert-warning-bg text-alert-warning dark:bg-alert-dark-warning-bg dark:text-alert-dark-warning",
        destructive:
          "bg-alert-destructive-bg text-alert-destructive dark:bg-alert-dark-destructive-bg dark:text-alert-dark-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>
>(({ className, variant, children, ...props }, ref) => (
  <div
    ref={ref}
    style={{
      borderRadius: "var(--radius-alert)",
      borderLeft: `4px solid var(--color-alert-${variant || "default"})`,
    }}
    className={cn(alertVariants({ variant }), className)}
    {...props}
  >
    <div className="flex gap-2 p-alert-padding-md">
      <div className="h-3.5 w-3.5 mt-0.5 rounded-full border border-dashed border-current shrink-0" />
      <div className="flex-1 flex flex-col gap-1.5">{children}</div>
    </div>
  </div>
));
Alert.displayName = "Alert";

const AlertTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn("font-semibold text-sm leading-tight mb-1", className)}
    {...props}
  />
));
AlertTitle.displayName = "AlertTitle";

const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-xs font-regualr leading-none", className)}
    {...props}
  />
));
AlertDescription.displayName = "AlertDescription";

const AlertContentRow = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center justify-between w-full gap-1">
    {children}
  </div>
);

export interface AlertBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

const AlertBadge = React.forwardRef<HTMLSpanElement, AlertBadgeProps>(
  ({ className, variant, ...props }, ref) => (
    <span
      ref={ref}
      className={cn("px-2 py-0.5", badgeVariants({ variant }), className)}
      {...props}
    />
  )
);
AlertBadge.displayName = "AlertBadge";

export { Alert, AlertTitle, AlertDescription, AlertBadge, AlertContentRow };
