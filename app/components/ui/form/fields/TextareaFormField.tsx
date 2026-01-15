import { useFormContext, FieldValues, Path } from "react-hook-form";

import Textarea from "@/components/ui/textarea";
import { FormFieldWrapper } from "../FormFieldWrapper";

export function FormTextarea<T extends FieldValues>({
  name,
  label,
  required,
  ...props
}: {
  name: Path<T>;
  label?: string;
  required?: boolean;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const {
    register,
    formState: { errors },
  } = useFormContext<T>();
  return (
    <FormFieldWrapper
      label={label}
      required={required}
      error={errors[name]?.message as string}
    >
      <Textarea {...register(name)} {...props} />
    </FormFieldWrapper>
  );
}
