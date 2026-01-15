import { Path, Controller, FieldValues, useFormContext } from "react-hook-form";

import Combobox from "@/components/ui/combobox";
import { FormFieldWrapper } from "@/components/ui/form/FormFieldWrapper";

interface FormComboboxProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  options: { label: string; value: string }[];
}

export function FormCombobox<T extends FieldValues>({
  name,
  label,
  options,
  required,
  disabled,
  placeholder,
}: FormComboboxProps<T>) {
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
          <Combobox
            options={options}
            value={field.value}
            disabled={disabled}
            placeholder={placeholder}
            onValueChange={field.onChange}
          />
        )}
      />
    </FormFieldWrapper>
  );
}
