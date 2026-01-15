"use client";

import React, { useState } from "react";
import {
  Sparkles,
  Zap,
  Timer,
  Code2,
  Check,
  Copy,
  Terminal,
  MousePointer2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

// --- Reusable Copy Button ---
const CopyButton = ({ text }: { text: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="absolute top-3 right-3 z-30 p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all group/btn"
    >
      {copied ? (
        <Check size={14} className="text-green-400" />
      ) : (
        <Copy size={14} className="text-slate-400 group-hover/btn:text-white" />
      )}
    </button>
  );
};

const SwitchLab = () => {
  // States for Simple Switch
  const [simpleOn, setSimpleOn] = useState(false);

  // States for Async Switch
  const [asyncOn, setAsyncOn] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAsyncToggle = async (checked: boolean) => {
    setLoading(true);
    // Simulating API Latency
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setAsyncOn(checked);
    setLoading(false);
  };

  const simpleCode = `import React, { useState } from "react";

import { Switch } from "@/components/ui/switch";

export default function SimpleSwitchDemo() {
  const [isOn, setIsOn] = useState(${simpleOn});

  return (
    <div className="w-screen h-screen flex items-center justify-center gap-4">
      <Switch
        checked={isOn}
        onCheckedChange={setIsOn}
      />
      <span className="text-sm font-medium">
        {isOn ? "Active" : "Inactive"}
      </span>
    </div>
  );
}`;

  const asyncCode = `import { useState } from "react";

import { Switch } from "@/components/ui/switch";

export default function AsyncSwitchDemo() {
  const [isOn, setIsOn] = useState(${asyncOn});
  const [loading, setLoading] = useState(false);

  const handleToggle = async (checked: boolean) => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1500));
    setIsOn(checked);
    setLoading(false);
  };

  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <Switch
        checked={isOn}
        isLoading={loading}
        onCheckedChange={handleToggle}
      />
    </div>
  );
}
`;

  return (
    <div className="p-12 space-y-10 max-w-7xl mx-auto bg-background text-foreground">
      {/* --- HEADER --- */}
      <div className="p-8 rounded-[40px] border shadow-2xl bg-card">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Sparkles size={24} className="text-primary" />
              <h1 className="text-3xl font-black italic uppercase tracking-tight">
                Switch Architect
              </h1>
            </div>
            <p className="text-muted-foreground text-sm font-medium">
              Synchronized interaction patterns for stateful toggles.
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted/30 border text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            <Terminal size={14} className="text-primary" /> System: Optimized
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-12">
        {/* --- CASE 1: SIMPLE SWITCH SECTION --- */}
        <div className="grid grid-cols-12 gap-8 items-stretch">
          <div className="col-span-12 lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-muted-foreground/60">
              <Zap size={14} className="text-amber-500" /> 01. Simple
              Implementation
            </div>
            <div className="h-[280px] rounded-[32px] border bg-card flex flex-col items-center justify-center gap-6 shadow-inner relative group">
              <div className="absolute top-4 left-6 flex items-center gap-2 opacity-20 group-hover:opacity-100 transition-opacity">
                <MousePointer2 size={12} />
                <span className="text-[10px] font-bold uppercase italic">
                  Interactive
                </span>
              </div>
              <Switch checked={simpleOn} onCheckedChange={setSimpleOn} />
              <div className="text-center space-y-1">
                <p className="text-xs font-black uppercase tracking-widest">
                  State:{" "}
                  <span className="text-primary">
                    {simpleOn ? "ON" : "OFF"}
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-emerald-500/80">
              <Code2 size={14} /> Source Code
            </div>
            <div className="relative h-[280px] rounded-[32px] border border-white/10 bg-slate-950 shadow-2xl overflow-hidden group/code">
              <ScrollArea className="h-full w-full">
                <pre className="p-8 text-emerald-400 font-mono text-[11px] leading-relaxed">
                  <code>{simpleCode}</code>
                </pre>
                <ScrollBar orientation="vertical" />
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
              <CopyButton text={simpleCode} />
            </div>
          </div>
        </div>

        {/* --- CASE 2: ASYNC SWITCH SECTION --- */}
        <div className="grid grid-cols-12 gap-8 items-stretch">
          <div className="col-span-12 lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-muted-foreground/60">
              <Timer size={14} className="text-blue-500" /> 02. Async
              Implementation
            </div>
            <div className="h-[280px] rounded-[32px] border bg-card flex flex-col items-center justify-center gap-6 shadow-inner relative group">
              <div className="absolute top-4 left-6 flex items-center gap-2 opacity-20 group-hover:opacity-100 transition-opacity">
                <MousePointer2 size={12} />
                <span className="text-[10px] font-bold uppercase italic">
                  Interactive
                </span>
              </div>
              <Switch
                checked={asyncOn}
                onCheckedChange={handleAsyncToggle}
                isLoading={loading}
              />
              <div className="text-center space-y-1">
                <p className="text-xs font-black uppercase tracking-widest">
                  Status:{" "}
                  <span className="text-blue-500">
                    {loading ? "SYNCING..." : "READY"}
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-emerald-500/80">
              <Code2 size={14} /> Source Code
            </div>
            <div className="relative h-[280px] rounded-[32px] border border-white/10 bg-slate-950 shadow-2xl overflow-hidden group/code">
              <ScrollArea className="h-full w-full">
                <pre className="p-8 text-emerald-400 font-mono text-[11px] leading-relaxed">
                  <code>{asyncCode}</code>
                </pre>
                <ScrollBar orientation="vertical" />
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
              <CopyButton text={asyncCode} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SwitchLab;
