"use client";

import { X, UploadCloud, FileText } from "lucide-react";
import React, { useMemo, useRef, useState } from "react";
import { useFormContext, FieldValues, Path } from "react-hook-form";

import { cn } from "@/lib/utils";

import { Input } from "@/components/ui/input";
import { FormFieldWrapper } from "../FormFieldWrapper";

interface FormFileUploadProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  accept: string[];
  required?: boolean;
  multiple?: boolean;
}

export function FormFileUpload<T extends FieldValues>({
  name,
  label,
  accept,
  required,
  multiple = false,
}: FormFileUploadProps<T>) {
  const {
    watch,
    setValue,
    clearErrors,
    formState: { errors },
  } = useFormContext<T>();

  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const selectedValue = watch(name) as File | FileList | null | undefined;

  const error = (errors[name]?.message as string) || undefined;
  const acceptString = useMemo(() => accept.join(", "), [accept]);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const result = multiple ? files : files[0];

    setValue(name, result as any, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inputRef.current) inputRef.current.value = "";
    setValue(name, null as any, { shouldValidate: true });
    clearErrors(name);
  };

  return (
    <FormFieldWrapper label={label} error={error} required={required}>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        onDragLeave={() => setIsDragging(false)}
        className={cn(
          "relative group rounded-xl transition-all duration-200",
          isDragging ? "ring-2 ring-primary ring-offset-2" : ""
        )}
      >
        <Input
          type="file"
          ref={inputRef}
          multiple={multiple}
          accept={acceptString}
          onChange={(e) => handleFiles(e.target.files)}
          className={cn(
            "h-32 cursor-pointer bg-transparent border-dashed border-2",
            "file:hidden text-transparent",
            error
              ? "border-destructive focus-visible:ring-destructive"
              : "border-muted-foreground/20"
          )}
        />

        <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center gap-2">
          {!selectedValue ? (
            <>
              <UploadCloud
                className={cn(
                  "h-8 w-8 text-muted-foreground transition-colors",
                  isDragging ? "text-primary" : "group-hover:text-primary"
                )}
              />

              <p className="text-sm font-medium text-muted-foreground">
                Click to upload or drag and drop
              </p>
            </>
          ) : (
            <div className="flex flex-col items-center gap-1 px-4 w-full">
              <div className="flex items-center gap-2 text-primary font-semibold">
                <FileText className="h-5 w-5" />

                <span className="text-sm truncate max-w-[200px]">
                  {selectedValue instanceof FileList
                    ? `${selectedValue.length} files selected`
                    : selectedValue.name}
                </span>
              </div>

              <p className="text-[10px] text-muted-foreground truncate w-full text-center px-8">
                {selectedValue instanceof FileList
                  ? Array.from(selectedValue)
                      .map((f) => f.name)
                      .join(", ")
                  : "Ready for upload"}
              </p>
            </div>
          )}
        </div>

        {selectedValue && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute top-2 right-2 p-1.5 rounded-full bg-background border shadow-sm hover:bg-muted transition-colors z-10"
          >
            <X className="h-3 w-3 text-muted-foreground" />
          </button>
        )}
      </div>
    </FormFieldWrapper>
  );
}
