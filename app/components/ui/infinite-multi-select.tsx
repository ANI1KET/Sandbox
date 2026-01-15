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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

interface InfiniteMultiSelectProps {
  value?: string[];
  placeholder?: string;
  maxDisplayed?: number;
  variant?: "tick" | "checkbox";
  onValueChange: (value: string[]) => void;
  initialOptions?: { label: string; value: string }[];
  fetchData: (search: string, page: number) => Promise<any>;
}

export default function InfiniteMultiSelect({
  fetchData,
  value = [],
  onValueChange,
  variant = "tick",
  maxDisplayed = 3,
  initialOptions = [],
  placeholder = "Select countries...",
}: InfiniteMultiSelectProps) {
  const [open, setOpen] = React.useState(false);
  const observerTarget = React.useRef<HTMLDivElement>(null);

  const { state, filteredOptions, dispatch, loadMore } = useInfiniteLoader(
    fetchData,
    initialOptions
  );
  const isLoading = state.loading || state.loadingNext;

  const handleUnselect = (e: React.MouseEvent, val: string) => {
    e.stopPropagation();
    onValueChange(value.filter((v) => v !== val));
  };

  const handleClearAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    onValueChange([]);
  };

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
          variant="outline"
          className="w-full justify-between h-auto min-h-10 py-1.5 px-3 hover:bg-background"
        >
          <div className="flex flex-wrap gap-1 items-center overflow-hidden">
            {value.length > 0 ? (
              <>
                {value.slice(0, maxDisplayed).map((val) => {
                  const label =
                    state.options.find((o: any) => o.value === val)?.label ||
                    val;
                  return (
                    <Badge
                      key={val}
                      variant="secondary"
                      className="rounded-sm px-1 font-normal flex items-center gap-1"
                    >
                      {label}
                      <X
                        className="h-3 w-3 cursor-pointer"
                        onClick={(e) => handleUnselect(e, val)}
                      />
                    </Badge>
                  );
                })}

                {value.length > maxDisplayed && (
                  <span className="text-muted-foreground text-xs ml-1">
                    +{value.length - maxDisplayed} more
                  </span>
                )}
              </>
            ) : (
              <span className="text-muted-foreground">{placeholder}</span>
            )}
          </div>

          <div className="flex items-center gap-2 ml-2 shrink-0">
            {value.length > 0 && (
              <X
                className="h-4 w-4 opacity-50 hover:opacity-100"
                onClick={handleClearAll}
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
                const isSelected = value.includes(opt.value);
                return (
                  <CommandItem
                    key={opt.value}
                    onSelect={() => {
                      const newValue = isSelected
                        ? value.filter((v: any) => v !== opt.value)
                        : [...value, opt.value];
                      onValueChange(newValue);
                    }}
                  >
                    {variant === "checkbox" && (
                      <Checkbox
                        checked={isSelected}
                        className="mr-2 pointer-events-none"
                      />
                    )}

                    {variant === "tick" && (
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          isSelected ? "opacity-100" : "opacity-0"
                        )}
                      />
                    )}

                    <span className="flex-1">{opt.label}</span>

                    {variant === "checkbox" && isSelected && (
                      <Check className="ml-auto h-4 w-4 opacity-50" />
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
