"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex w-full rounded-md px-3 py-2 text-sm transition-all",
          "border placeholder:text-gray-400 disabled:cursor-not-allowed disabled:opacity-50",
          "border-gray-300 focus:ring-2 focus:ring-gray-200 focus:ring-offset-2 focus:ring-offset-white focus:border-gray-300",
          "dark:border-gray-600 dark:focus:ring-2 dark:focus:ring-white dark:focus:ring-offset-2 dark:focus:ring-offset-black dark:focus:border-gray-400",
          "outline-none",
          error && [
            "border-red-400 dark:border-red-400",
            "focus:ring-red-500 dark:focus:ring-red-500",
          ],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
