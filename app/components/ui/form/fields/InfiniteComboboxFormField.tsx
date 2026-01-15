import { FieldValues, useFormContext, Controller, Path } from "react-hook-form";

import InfiniteCombobox from "@/components/ui/infinite-combobox";
import { FormFieldWrapper } from "@/components/ui/form/FormFieldWrapper";

export interface Option {
  label: string;
  value: string;
}

interface FormInfiniteComboboxProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  required?: boolean;
  placeholder?: string;
  initialOptions?: Option[];
  variant?: "tick" | "checkbox";
  fetchData: (search: string, page: number) => Promise<any>;
}

export function FormInfiniteCombobox<T extends FieldValues>({
  name,
  label,
  required,
  fetchData,
  placeholder,
  variant = "tick",
  initialOptions = [],
}: FormInfiniteComboboxProps<T>) {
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
          <InfiniteCombobox
            variant={variant}
            value={field.value}
            fetchData={fetchData}
            placeholder={placeholder}
            onValueChange={field.onChange}
            initialOptions={initialOptions}
          />
        )}
      />
    </FormFieldWrapper>
  );
}
