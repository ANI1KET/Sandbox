import { useFormContext, Controller, FieldValues, Path } from "react-hook-form";

import { Checkbox } from "@/components/ui/checkbox";

export function FormCheckbox<T extends FieldValues>({
  name,
  label,
  required,
}: {
  name: Path<T>;
  label?: string;
  required?: boolean;
}) {
  const {
    control,
    formState: { errors },
  } = useFormContext<T>();
  return (
    <div className="flex flex-col gap-1">
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <div className="flex items-center space-x-2">
            <Checkbox
              id={name}
              checked={field.value}
              onCheckedChange={field.onChange}
            />

            <label
              htmlFor={name}
              className="text-sm font-medium cursor-pointer"
            >
              {label} {required && "*"}
            </label>
          </div>
        )}
      />

      {errors[name] && (
        <p className="text-xs text-red-500">
          {errors[name]?.message as string}
        </p>
      )}
    </div>
  );
}
