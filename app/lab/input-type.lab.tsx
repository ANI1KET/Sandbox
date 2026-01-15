"use client";

import {
  Ban,
  Puzzle,
  Activity,
  Terminal,
  AlertCircle,
  CheckCircle2,
  MousePointer2,
} from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

import { Label } from "@/components/ui/label";
import { InputType } from "@/components/ui/input-type";

const PROTOCOLS = ["http://", "https://", "ftp://"];
const CURRENCIES = ["USD", "NPR", "INR", "JPY", "GBP", "EUR"];

const InputTypeLab = ({ isDark }: { isDark: boolean }) => {
  const [inputValue, setInputValue] = useState("");

  const states = [
    {
      id: "default",
      label: "Default",
      icon: <Activity size={14} />,
      color: "border-slate-200",
    },
    {
      id: "focused",
      label: "Focused",
      icon: <MousePointer2 size={14} />,
      color: "border-blue-500 ring-2 ring-blue-500/20",
    },
    {
      id: "error",
      label: "Error",
      icon: <AlertCircle size={14} />,
      color: "border-red-500",
    },
    {
      id: "disabled",
      label: "Disabled",
      icon: <Ban size={14} />,
      color: "border-slate-100 opacity-50 bg-slate-50",
      disabled: true,
    },
  ];

  return (
    <div className="max-w-6xl w-full space-y-10 mx-auto p-12">
      {/* --- HEADER --- */}
      <div
        className={cn(
          "p-8 rounded-4xl border flex justify-between items-center",
          isDark
            ? "bg-slate-900/50 border-white/5"
            : "bg-white border-slate-200"
        )}
      >
        <div className="flex items-center gap-4">
          <div className="p-3 bg-green-500/10 rounded-2xl">
            <Puzzle className="text-green-500" size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-black italic uppercase tracking-tighter">
              Native Selector Lab
            </h1>
            <p className="text-[10px] font-bold text-slate-500 opacity-60 uppercase">
              Accessible Input Compositions
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 rounded-full text-green-600 font-mono text-[10px] font-bold">
          <Terminal size={14} /> Real Select Events Active
        </div>
      </div>

      {/* --- AUDIT GRID --- */}
      <div className="grid grid-cols-1 gap-6">
        {states.map((state) => (
          <div
            key={state.id}
            className={cn(
              "p-8 rounded-4xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-8",
              isDark
                ? "bg-white/5 border-white/5"
                : "bg-white border-slate-100 shadow-sm"
            )}
          >
            <div className="w-48 shrink-0">
              <div className="flex items-center gap-2 text-green-500 font-black text-[10px] uppercase mb-1">
                {state.icon} {state.label}
              </div>
              <p className="text-[11px] text-slate-500 leading-tight">
                Using native &lt;select&gt;
              </p>
            </div>

            <div className="flex-1 max-w-xl">
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase opacity-60 ml-1">
                  Payment & Currency
                </Label>
                <div
                  className={cn(
                    "flex items-center h-12 rounded-xl border-2 transition-all overflow-hidden bg-white dark:bg-slate-950",
                    state.color,
                    isDark && state.id === "default" && "border-white/10"
                  )}
                >
                  {/* Amount Input */}
                  <input
                    disabled={state.disabled}
                    placeholder="0.00"
                    onChange={(e) => setInputValue(e.target.value)}
                    className="flex-1 bg-transparent border-0 focus:outline-none h-full text-sm font-bold px-4"
                  />

                  {/* Divider */}
                  <div className="w-px h-6 bg-slate-200 dark:bg-white/10" />

                  {/* Accessible Selector */}
                  <InputType
                    options={CURRENCIES}
                    className="min-w-22.5"
                    disabled={state.disabled}
                    onValueChange={(val) => console.log(val)}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InputTypeLab;
