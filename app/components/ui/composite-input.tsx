"use client";

import { useState } from "react";
import { AlertCircle } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Select,
  SelectItem,
  SelectValue,
  SelectContent,
  SelectTrigger,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

interface CompositeInputProps {
  label: string;
  error?: string;
  required?: boolean;
  prefixText?: string;
  suffixText?: string;
  placeholder?: string;
  side?: "left" | "right";
  defaultSelectValue?: string;
  onValueUpdate?: (data: {
    text: string;
    select: string;
    prefixText: string | undefined;
    suffixText: string | undefined;
  }) => void;
  // onValueUpdate?: (value: string) => void;
  selectOptions?: { label: string; value: string }[];
}

const CompositeInput = ({
  label,
  error,
  required,
  prefixText,
  suffixText,
  placeholder,
  selectOptions,
  side = "left",
  onValueUpdate,
  defaultSelectValue = "",
}: CompositeInputProps) => {
  const [inputValue, setInputValue] = useState("");
  const [selectedValue, setSelectedValue] = useState(defaultSelectValue);

  const handleChange = (text: string, selection: string) => {
    // let result = "";

    // if (selection) result = `${selection}.${text}`;
    // else if (prefixText) result = `${prefixText}${text}`;
    // else result = `${text}${suffixText}`;

    // if (onValueUpdate) onValueUpdate(result);
    if (onValueUpdate)
      onValueUpdate({ text, select: selection, prefixText, suffixText });
  };

  return (
    <div className="w-full space-y-1.5">
      <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/90">
        {label} {required && <span className="text-red-500">*</span>}
      </Label>

      <div
        className={cn(
          "bg-background border-input",
          "flex items-center overflow-hidden rounded-md border transition-all duration-200",
          error &&
            "border-red-500/50 focus-within:border-red-500 focus-within:ring-red-500/10"
        )}
      >
        {side === "left" && (
          <div className="flex items-center shrink-0">
            {prefixText && (
              <div className="px-3 text-sm text-muted-foreground font-medium select-none h-10 flex items-center bg-muted/20">
                {prefixText}
              </div>
            )}

            {selectOptions && (
              <Select
                defaultValue={defaultSelectValue}
                onValueChange={(val) => {
                  setSelectedValue(val);
                  handleChange(inputValue, val);
                }}
              >
                <SelectTrigger className="w-fit min-w-17.5 border-none shadow-none focus:ring-0 focus:ring-offset-0 bg-transparent h-10 px-3 rounded-none outline-none ring-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {selectOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <div className="bg-black dark:bg-white h-10 w-px shrink-0" />
          </div>
        )}

        <input
          value={inputValue}
          placeholder={placeholder}
          onChange={(e) => {
            setInputValue(e.target.value);
            handleChange(e.target.value, selectedValue);
          }}
          className="bg-transparent h-10 flex-1 px-3 outline-none border-none ring-0 text-sm placeholder:text-muted-foreground/50 w-full"
        />

        {side === "right" && (
          <div className="flex items-center shrink-0">
            <div className="bg-black dark:bg-white h-10 w-px shrink-0" />

            {suffixText && (
              <div className="px-3 text-sm text-muted-foreground font-medium select-none h-10 flex items-center bg-muted/20">
                {suffixText}
              </div>
            )}

            {selectOptions && (
              <Select defaultValue={defaultSelectValue}>
                <SelectTrigger className="w-fit min-w-[80px] border-none shadow-none focus:ring-0 focus:ring-offset-0 bg-transparent h-10 px-3 rounded-none outline-none ring-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {selectOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
        )}
      </div>

      {error && (
        <p className="text-sm font-medium text-red-500 flex items-center gap-1.5 mt-1">
          <AlertCircle size={14} /> {error}
        </p>
      )}
    </div>
  );
};

export { CompositeInput };
