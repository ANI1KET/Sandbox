"use client";

import * as Icons from "lucide-react";
import React, { useState } from "react";
import { ChevronDown, LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";

export interface SubItem {
  id: string;
  label: string;
  subItems?: SubItem[];
}

interface MenuSelectorProps {
  id: string;
  label: string;
  disabled?: boolean;
  subItems?: SubItem[];
  isCollapsed?: boolean;
  activeId: string | null;
  icon?: LucideIcon | string;
  children?: React.ReactNode;
  onSelect: (id: string) => void;
  variant?: "button" | "accordion" | "bullet";
}

const MenuSelector = ({
  id,
  icon,
  label,
  activeId,
  children,
  onSelect,
  subItems = [],
  disabled = false,
  variant = "button",
  isCollapsed = false,
}: MenuSelectorProps) => {
  // const isActive = activeId === id;
  const isActive =
    activeId === id || subItems.some((sub) => sub.id === activeId);
  const [isOpen, setIsOpen] = useState(false);

  // Resolve Icon if it's passed as a string from JSON
  const Icon = typeof icon === "string" ? (Icons as any)[icon] : icon;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled) return;

    if (variant === "accordion" && !isCollapsed) {
      setIsOpen(!isOpen);
    }
    onSelect(id);
  };

  const itemContent = (
    <Button
      variant={"ghost"}
      disabled={disabled}
      onClick={handleClick}
      className={cn(
        "cursor-pointer hover:bg-primary-50/50 transition-all",
        isCollapsed ? "justify-center px-0" : "w-full justify-between px-3",
        isActive && "bg-primary text-white hover:bg-primary hover:text-white"
      )}
    >
      <div className="flex items-center gap-3 overflow-hidden">
        {variant === "bullet" ? (
          <div
            className={cn(
              "w-1.5 h-1.5 rounded-full ml-1 shrink-0",
              isActive ? "bg-white" : "bg-primary dark:bg-slate-400"
            )}
          />
        ) : (
          Icon && <Icon size={18} className={cn("shrink-0")} />
        )}

        {!isCollapsed && (
          <span className="truncate text-sm font-medium">{label}</span>
        )}
      </div>

      {!isCollapsed && variant === "accordion" && (
        <ChevronDown
          size={14}
          className={cn(
            "transition-transform duration-300 shrink-0",
            isOpen && "rotate-180"
          )}
        />
      )}
    </Button>
  );

  return (
    <div className="w-full">
      {isCollapsed ? (
        <TooltipProvider delayDuration={0}>
          <Tooltip open={disabled ? false : undefined}>
            <TooltipTrigger asChild>{itemContent}</TooltipTrigger>

            <TooltipContent
              side="right"
              variant="arrow"
              sideOffset={10}
              className="p-2 shadow-2xl min-w-[140px]"
            >
              <div className="flex flex-col gap-1">
                <p className="text-[10px] font-bold uppercase opacity-50 px-2 pb-1 border-b -mx-2 mb-1">
                  {label}
                </p>

                {subItems.length > 0 ? (
                  subItems.map((sub) => (
                    <div
                      key={sub.id}
                      onClick={() => onSelect(sub.id)}
                      className="cursor-pointer hover:bg-white/10 dark:hover:bg-black/10 px-2 py-1.5 rounded text-xs"
                    >
                      {sub.label}
                    </div>
                  ))
                ) : (
                  <div
                    onClick={() => onSelect(id)}
                    className="cursor-pointer hover:bg-white/10 dark:hover:bg-black/10 px-2 py-1.5 rounded text-xs"
                  >
                    Open {label}
                  </div>
                )}
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      ) : (
        itemContent
      )}

      {/* Accordion Content */}
      {!isCollapsed && variant === "accordion" && (
        <div
          className={cn(
            "grid transition-all duration-300 ease-in-out overflow-hidden",
            isOpen
              ? "grid-rows-[1fr] opacity-100 mt-1"
              : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="min-h-0 flex flex-col gap-1">{children}</div>
        </div>
      )}
    </div>
  );
};

export default MenuSelector;
