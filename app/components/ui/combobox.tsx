"use client";

import { Check, ChevronsUpDown } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Command,
  CommandItem,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandInput,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

interface Option {
  value: string;
  label: string;
}

interface ComboboxProps {
  value: string;
  options: Option[];
  disabled?: boolean;
  className?: string;
  placeholder?: string;
  onValueChange: (value: string) => void;
}

export default function Combobox({
  value,
  options,
  className,
  onValueChange,
  disabled = false,
  placeholder = "Select option...",
}: ComboboxProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          role="combobox"
          variant="outline"
          disabled={disabled}
          className={cn("w-full justify-between font-normal", className)}
        >
          <span className="truncate">
            {value
              ? options.find((opt) => opt.value === value)?.label
              : placeholder}
          </span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className="p-0 shadow-2xl w-(--radix-popover-trigger-width) min-w-(--radix-popover-trigger-width)"
      >
        <Command>
          <CommandInput placeholder="Search..." />
          <CommandList className="max-h-[300px] overflow-y-auto">
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.value}
                  className="flex items-center justify-between"
                  onSelect={(currentValue) =>
                    onValueChange(currentValue === value ? "" : currentValue)
                  }
                >
                  {option.label}

                  <Check
                    className={cn(
                      "ml-auto h-4 w-4",
                      value === option.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
