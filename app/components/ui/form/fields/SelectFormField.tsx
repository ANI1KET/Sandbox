import {
  Path,
  PathValue,
  Controller,
  FieldValues,
  useFormContext,
} from "react-hook-form";

import {
  Select,
  SelectItem,
  SelectValue,
  SelectTrigger,
  SelectContent,
} from "@/components/ui/select";
import { FormFieldWrapper } from "../FormFieldWrapper";

interface FormSelectProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  required?: boolean;
  placeholder?: string;
  options: { label: string; value: PathValue<T, Path<T>> }[];
}

export function FormSelect<T extends FieldValues>({
  name,
  label,
  options,
  required,
  placeholder,
}: FormSelectProps<T>) {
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
          <Select onValueChange={field.onChange} value={field.value || ""}>
            <SelectTrigger>
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>

            <SelectContent>
              {options.map((opt) => (
                <SelectItem key={String(opt.value)} value={String(opt.value)}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
    </FormFieldWrapper>
  );
}
