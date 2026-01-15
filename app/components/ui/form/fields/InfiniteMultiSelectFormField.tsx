import { FieldValues, useFormContext, Controller, Path } from "react-hook-form";

import InfiniteMultiSelect from "@/components/ui/infinite-multi-select";
import { FormFieldWrapper } from "@/components/ui/form/FormFieldWrapper";

export interface Option {
  label: string;
  value: string;
}

interface FormInfiniteMultiSelectProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  required?: boolean;
  placeholder?: string;
  maxDisplayed?: number;
  initialOptions?: Option[];
  variant?: "tick" | "checkbox";
  fetchData: (search: string, page: number) => Promise<any>;
}

export function FormInfiniteMultiSelect<T extends FieldValues>({
  name,
  label,
  required,
  fetchData,
  placeholder,
  variant = "tick",
  maxDisplayed = 3,
  initialOptions = [],
}: FormInfiniteMultiSelectProps<T>) {
  const {
    control,
    formState: { errors },
  } = useFormContext<T>();

  return (
    <FormFieldWrapper
      label={label}
      required={required}
      error={errors[name]?.message as string}
    >
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <InfiniteMultiSelect
            variant={variant}
            value={field.value}
            fetchData={fetchData}
            placeholder={placeholder}
            maxDisplayed={maxDisplayed}
            onValueChange={field.onChange}
            initialOptions={initialOptions}
          />
        )}
      />
    </FormFieldWrapper>
  );
}
