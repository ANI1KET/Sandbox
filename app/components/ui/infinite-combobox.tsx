"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Loader2, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { useInfiniteLoader } from "./form/useInfiniteLoader";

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
import { Checkbox } from "@/components/ui/checkbox";

interface InfiniteComboboxProps {
  value?: string;
  placeholder?: string;
  variant?: "tick" | "checkbox";
  onValueChange: (value: string) => void;
  initialOptions?: { label: string; value: string }[];
  fetchData: (search: string, page: number) => Promise<any>;
}

export default function InfiniteCombobox({
  value,
  fetchData,
  onValueChange,
  variant = "tick",
  initialOptions = [],
  placeholder = "Select a country...",
}: InfiniteComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const observerTarget = React.useRef<HTMLDivElement>(null);

  const { state, filteredOptions, dispatch, loadMore } = useInfiniteLoader(
    fetchData,
    initialOptions
  );
  const isLoading = state.loading || state.loadingNext;

  const selectedLabel = React.useMemo(() => {
    return (
      state.options.find((opt: any) => opt.value === value)?.label || value
    );
  }, [value, state.options]);

  React.useEffect(() => {
    if (!open || !state.hasNextPage) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !state.loading && !state.loadingNext) {
          loadMore();
        }
      },
      { threshold: 0.1, rootMargin: "100px" }
    );
    if (observerTarget.current) observer.observe(observerTarget.current);
    return () => observer.disconnect();
  }, [open, state.hasNextPage, state.loading, state.loadingNext, loadMore]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          role="combobox"
          variant="outline"
          className="w-full justify-between h-10 px-3"
        >
          <span className="truncate">
            {value ? selectedLabel : placeholder}
          </span>

          <div className="flex items-center gap-2 shrink-0">
            {value && (
              <X
                className="h-4 w-4 opacity-50 hover:opacity-100 cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  onValueChange("");
                }}
              />
            )}
            <ChevronsUpDown className="h-4 w-4 opacity-50" />
          </div>
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className="p-0 w-(--radix-popover-trigger-width)"
      >
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Search..."
            onValueChange={(s) => dispatch({ type: "SET_SEARCH", payload: s })}
          />

          <CommandList className="max-h-[300px]">
            {filteredOptions.length === 0 && !state.loading && (
              <CommandEmpty>No results found.</CommandEmpty>
            )}

            <CommandGroup>
              {filteredOptions.map((opt: any) => {
                const isSelected = value === opt.value;
                return (
                  <CommandItem
                    key={opt.value}
                    onSelect={() => {
                      onValueChange(opt.value);
                      setOpen(false);
                    }}
                    className="flex items-center gap-2"
                  >
                    {variant === "checkbox" && (
                      <Checkbox
                        checked={isSelected}
                        className="pointer-events-none"
                      />
                    )}

                    {variant === "tick" && (
                      <Check
                        className={cn(
                          "h-4 w-4",
                          isSelected ? "opacity-100" : "opacity-0"
                        )}
                      />
                    )}

                    <span className="flex-1">{opt.label}</span>

                    {variant === "checkbox" && isSelected && (
                      <Check className="h-4 w-4 ml-auto opacity-50" />
                    )}
                  </CommandItem>
                );
              })}
            </CommandGroup>

            <div
              ref={observerTarget}
              className={cn(
                "flex items-center justify-center",
                isLoading ? "h-6" : "h-0"
              )}
            >
              {isLoading && (
                <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
              )}
            </div>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
