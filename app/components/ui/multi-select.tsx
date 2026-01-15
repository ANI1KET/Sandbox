"use client";

import { Check, ChevronsUpDown, X } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandItem,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandSeparator,
} from "@/components/ui/command";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

interface Option {
  label: string;
  value: string;
}

interface MultiSelectProps {
  options: Option[];
  selected: string[];
  className?: string;
  maxBadges?: number;
  placeholder?: string;
  onChange: (value: string[]) => void;
}

export function MultiSelect({
  options,
  selected,
  onChange,
  className,
  maxBadges = 3,
  placeholder = "Select items...",
}: MultiSelectProps) {
  const handleUnselect = (item: string) => {
    onChange(selected.filter((i) => i !== item));
  };

  const getLabel = (value: string) => {
    return options.find((o) => o.value === value)?.label || value;
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "w-full justify-between min-h-btn-h-def h-auto py-2 pr-2",
            className
          )}
        >
          <div className="flex flex-wrap items-center gap-1">
            {selected.length === 0 ? (
              <span className="text-muted-foreground">{placeholder}</span>
            ) : (
              <>
                {selected.slice(0, maxBadges).map((item) => (
                  <Badge
                    key={item}
                    variant="secondary"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUnselect(item);
                    }}
                    className="flex items-center gap-1"
                  >
                    {getLabel(item)}
                    <X className="h-3 w-3 cursor-pointer" />
                  </Badge>
                ))}
                {selected.length > maxBadges && (
                  <Badge variant="secondary" className="mr-1">
                    +{selected.length - maxBadges} more
                  </Badge>
                )}
              </>
            )}
          </div>
          <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className="w-(--radix-popover-trigger-width) p-0 overflow-hidden"
      >
        <Command>
          <CommandInput placeholder="Search..." />
          <CommandList className="max-h-[300px] overflow-y-auto overflow-x-hidden no-scrollbar">
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup>
              {options.map((option) => {
                const isSelected = selected.includes(option.value);
                return (
                  <CommandItem
                    key={option.value}
                    onSelect={() => {
                      if (isSelected) {
                        onChange(selected.filter((s) => s !== option.value));
                      } else {
                        onChange([...selected, option.value]);
                      }
                    }}
                  >
                    {/* <div
                      className={cn(
                        "border-primary",
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "opacity-50 [&_svg]:invisible"
                      )}
                    >
                      <Check className={cn("h-4 w-4")} />
                    </div> */}
                    <Checkbox
                      checked={isSelected}
                      className={cn("mr-2 pointer-events-none")}
                    ></Checkbox>
                    <span>{option.label}</span>
                  </CommandItem>
                );
              })}
            </CommandGroup>

            {selected.length > 0 && (
              <>
                <CommandSeparator />
                <CommandGroup>
                  <CommandItem
                    onSelect={() => onChange([])}
                    className="justify-center text-center text-destructive focus:bg-destructive focus:text-destructive-foreground cursor-pointer"
                  >
                    Clear selection
                  </CommandItem>
                </CommandGroup>
              </>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
