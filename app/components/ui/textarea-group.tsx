import * as React from "react";

import { cn } from "@/lib/utils";

import { Label } from "@/components/ui/label";
import Textarea from "@/components/ui/textarea";

export interface TextareaGroupProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  description?: string;
  containerClassName?: string;
}

const TextareaGroup = React.forwardRef<HTMLTextAreaElement, TextareaGroupProps>(
  (
    { className, label, description, id, containerClassName, ...props },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;

    return (
      <div className={cn("grid w-full gap-2", containerClassName)}>
        {label && (
          <Label
            htmlFor={inputId}
            className="text-sm font-medium text-foreground"
          >
            {label}
          </Label>
        )}

        <Textarea
          ref={ref}
          id={inputId}
          className={cn("resize-none", className)}
          {...props}
        />

        {description && (
          <p className="text-[0.8rem] text-muted-foreground leading-relaxed">
            {description}
          </p>
        )}
      </div>
    );
  }
);
TextareaGroup.displayName = "TextareaGroup";

export default TextareaGroup;
