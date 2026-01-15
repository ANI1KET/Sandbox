// import * as React from "react";
// import { ChevronDown } from "lucide-react";

// import { cn } from "@/lib/utils";

// export interface AddonProps
//   extends React.ButtonHTMLAttributes<HTMLButtonElement> {
//   label: string;
// }

// const InputType = React.forwardRef<HTMLButtonElement, AddonProps>(
//   ({ className, label, ...props }, ref) => {
//     return (
//       <button
//         ref={ref}
//         type="button"
//         className={cn(
//           "flex h-full items-center gap-1 px-3 text-xs font-bold text-foreground hover:bg-muted/50 transition-colors",
//           className
//         )}
//         {...props}
//       >
//         {label}
//         <ChevronDown size={12} className="text-muted-foreground" />
//       </button>
//     );
//   }
// );
// InputType.displayName = "InputType";

// export { InputType };

"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

interface InputTypeProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: string[];
  onValueChange?: (value: string) => void;
}

export const InputType = ({
  options,
  className,
  defaultValue,
  onValueChange,
  ...props
}: InputTypeProps) => {
  return (
    <div className="relative h-full group">
      <select
        {...props}
        onChange={(e) => {
          onValueChange?.(e.target.value);
          props.onChange?.(e);
        }}
        className={cn(
          "h-full pl-3 pr-8 py-0 bg-transparent cursor-pointer",
          "text-[11px] font-black tracking-tight text-slate-600 dark:text-slate-400",
          "appearance-none outline-none border-0 ring-0 focus:ring-0",
          "hover:bg-slate-200 dark:hover:bg-white/10 transition-colors",
          className
        )}
      >
        {options.map((opt) => (
          <option
            key={opt}
            value={opt}
            className="bg-white dark:bg-slate-900 text-sm"
          >
            {opt}
          </option>
        ))}
      </select>

      <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
        <ChevronDown
          size={12}
          className="text-slate-400 group-hover:text-primary transition-colors"
        />
      </div>
    </div>
  );
};
