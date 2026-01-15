"use client";

import { useTheme as useNextTheme } from "next-themes";
import { Check, Moon, Sun, Palette } from "lucide-react";

import { cn } from "@/lib/utils";
import { useTheme } from "@/providers/theme.provider";

export function ThemeSwitcher({ className }: { className?: string }) {
  const { setTheme: setMode, resolvedTheme } = useNextTheme();
  const { theme: currentTheme, setTheme: setColor, themes } = useTheme();

  return (
    <div
      className={cn(
        "flex flex-col gap-6 p-4 rounded-3xl border bg-card/50 backdrop-blur-sm shadow-xl",
        className
      )}
    >
      <div className="flex items-center gap-2 px-1">
        <Palette size={14} className="text-primary animate-pulse" />
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
          Appearance Lab
        </p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-5 gap-3">
          {themes.map((t) => {
            const isActive = currentTheme === t.name;
            return (
              <button
                key={t.name}
                onClick={() => setColor(t.name)}
                className={cn(
                  "group relative flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 ease-out",
                  "hover:scale-105 active:scale-90",
                  isActive
                    ? "ring-2 ring-offset-2 ring-offset-background ring-primary shadow-lg"
                    : "hover:ring-2 hover:ring-muted"
                )}
                title={t.label}
              >
                <div
                  className="h-full w-full rounded-full transition-transform duration-500 group-hover:rotate-12"
                  style={{ backgroundColor: `hsl(${t.activeColor})` }}
                />
                {isActive && (
                  <div className="absolute inset-0 flex items-center justify-center animate-in zoom-in-50 duration-300">
                    <Check className="h-4 w-4 text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative flex items-center bg-muted/50 p-1 rounded-2xl border border-border/50">
        <div
          className={cn(
            "absolute h-[calc(100%-8px)] w-[calc(50%-4px)] bg-background rounded-xl shadow-sm transition-all duration-300 ease-in-out border border-border/20",
            resolvedTheme === "dark" ? "translate-x-full" : "translate-x-0"
          )}
        />

        <button
          onClick={() => setMode("light")}
          className={cn(
            "relative z-10 flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold transition-colors duration-300",
            resolvedTheme === "light"
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Sun
            size={14}
            className={cn(
              "transition-transform duration-500",
              resolvedTheme === "light" && "rotate-360"
            )}
          />
          Light
        </button>

        <button
          onClick={() => setMode("dark")}
          className={cn(
            "relative z-10 flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold transition-colors duration-300",
            resolvedTheme === "dark"
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Moon
            size={14}
            className={cn(
              "transition-transform duration-500",
              resolvedTheme === "dark" && "rotate-360"
            )}
          />
          Dark
        </button>
      </div>
    </div>
  );
}
