import { ReactNode } from "react";

import { Label } from "@/components/ui/label";

interface FormFieldWrapperProps {
  label?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}

export function FormFieldWrapper({
  label,
  error,
  required,
  children,
}: FormFieldWrapperProps) {
  return (
    <div className="flex flex-col gap-1.5 w-full text-left">
      {label && (
        <Label className="text-sm font-semibold">
          {label} {required && <span className="text-red-500">*</span>}
        </Label>
      )}

      {children}

      {error && (
        <p className="text-[0.8rem] font-medium text-red-500 animate-in fade-in slide-in-from-top-1">
          {error}
        </p>
      )}
    </div>
  );
}
