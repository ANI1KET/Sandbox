import {
  Path,
  PathValue,
  Controller,
  FieldValues,
  useFormContext,
} from "react-hook-form";

import { FormFieldWrapper } from "../FormFieldWrapper";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio";

interface FormRadioGroupProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  required?: boolean;
  options: { label: string; value: PathValue<T, Path<T>> }[];
}

export function FormRadioGroup<T extends FieldValues>({
  name,
  label,
  options,
  required,
}: FormRadioGroupProps<T>) {
  const {
    control,
    formState: { errors },
  } = useFormContext<T>();
  const error = (errors[name]?.message as string) || undefined;

  return (
    <FormFieldWrapper label={label} error={error} required={required}>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <RadioGroup
            value={field.value}
            onValueChange={field.onChange}
            className="flex flex-col gap-2 pt-2"
          >
            {options.map((opt) => (
              <div
                key={String(opt.value)}
                className="flex items-center space-x-2"
              >
                <RadioGroupItem
                  value={String(opt.value)}
                  id={`${name}-${String(opt.value)}`}
                />

                <label
                  className="text-sm cursor-pointer"
                  htmlFor={`${name}-${String(opt.value)}`}
                >
                  {opt.label}
                </label>
              </div>
            ))}
          </RadioGroup>
        )}
      />
    </FormFieldWrapper>
  );
}
