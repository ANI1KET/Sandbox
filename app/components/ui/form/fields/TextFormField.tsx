import * as React from "react";
import { useFormContext, FieldValues, Path } from "react-hook-form";

import { cn } from "@/lib/utils";

import { Input } from "@/components/ui/input";
import { FormFieldWrapper } from "../FormFieldWrapper";

interface FormInputProps<T extends FieldValues>
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "name"> {
  name: Path<T>;
  label?: string;
  icon?: React.ReactNode;
  rightElement?: React.ReactNode;
}

export function FormInput<T extends FieldValues>({
  icon,
  name,
  label,
  required,
  rightElement,
  ...props
}: FormInputProps<T>) {
  const {
    register,
    formState: { errors },
  } = useFormContext<T>();
  const error = (errors[name]?.message as string) || undefined;

  return (
    <FormFieldWrapper label={label} error={error} required={required}>
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 z-10">
            {icon}
          </div>
        )}

        <Input
          {...register(name)}
          {...props}
          className={cn(
            icon ? "pl-9" : "",
            rightElement ? "pr-9" : "",
            error ? "border-red-500" : "",
            props.className
          )}
        />

        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 z-10">
            {rightElement}
          </div>
        )}
      </div>
    </FormFieldWrapper>
  );
}
