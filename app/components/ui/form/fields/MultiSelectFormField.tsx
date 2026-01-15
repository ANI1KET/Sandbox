import { Path, Controller, FieldValues, useFormContext } from "react-hook-form";

import { MultiSelect } from "@/components/ui/multi-select";
import { FormFieldWrapper } from "@/components/ui/form/FormFieldWrapper";

interface FormMultiSelectProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  required?: boolean;
  maxBadges?: number;
  placeholder?: string;
  options: { label: string; value: string }[];
}

export function FormMultiSelect<T extends FieldValues>({
  name,
  label,
  options,
  required,
  placeholder,
  maxBadges = 3,
}: FormMultiSelectProps<T>) {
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
          <MultiSelect
            options={options}
            maxBadges={maxBadges}
            onChange={field.onChange}
            placeholder={placeholder}
            selected={field.value || []}
          />
        )}
      />
    </FormFieldWrapper>
  );
}
