"use client";

import {
  Sparkles,
  Code2,
  Terminal,
  MousePointer2,
  Check,
  Copy,
  Bold,
  Italic,
  Underline,
  AlignCenter,
  AlignLeft,
  AlignRight,
  Type,
} from "lucide-react";
import { useState } from "react";

import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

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
      className="absolute top-3 right-3 z-30 p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
    >
      {copied ? (
        <Check size={14} className="text-green-400" />
      ) : (
        <Copy size={14} className="text-slate-400 hover:text-white" />
      )}
    </button>
  );
};

export default function ToggleGroupLab() {
  const [singleValue, setSingleValue] = useState("left");
  const [multiValue, setMultiValue] = useState(["bold"]);

  const codeSnippet = `import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignRight,
  AlignCenter,
} from "lucide-react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export default function ToggleGroupDemo() {
  return (
    <div className="w-screen h-screen flex flex-col gap-6 items-center justify-center">
      <ToggleGroup type="single" variant="outline">
        <ToggleGroupItem value="left">
          <AlignLeft />
        </ToggleGroupItem>

        <ToggleGroupItem value="center">
          <AlignCenter />
        </ToggleGroupItem>

        <ToggleGroupItem value="right">
          <AlignRight />
        </ToggleGroupItem>
      </ToggleGroup>

      <ToggleGroup type="multiple" variant="outline">
        <ToggleGroupItem value="bold" aria-label="Toggle bold">
          <Bold className="h-4 w-4" />
        </ToggleGroupItem>

        <ToggleGroupItem value="italic" aria-label="Toggle italic">
          <Italic className="h-4 w-4" />
        </ToggleGroupItem>

        <ToggleGroupItem value="underline" aria-label="Toggle underline">
          <Underline className="h-4 w-4" />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}`;

  return (
    <div className="p-12 space-y-10 max-w-7xl mx-auto bg-background text-foreground">
      {/* HEADER */}
      <div className="p-8 rounded-[40px] border shadow-2xl bg-card">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Sparkles size={24} className="text-primary" />
              <h1 className="text-3xl font-black italic uppercase tracking-tight">
                Toggle Architect
              </h1>
            </div>
            <p className="text-muted-foreground text-sm font-medium">
              Create exclusive or multi-selection button groups for toolbars and
              filters.
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted/30 border text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            <Terminal size={14} className="text-primary" /> State: Reactive
          </div>
        </div>
      </div>

      {/* LAB GRID */}
      <div className="grid grid-cols-12 gap-8 items-stretch">
        {/* PREVIEW */}
        <div className="col-span-12 lg:col-span-5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-muted-foreground/60">
            <MousePointer2 size={14} /> Interactive Preview
          </div>
          <div className="h-[400px] rounded-[32px] border bg-card flex flex-col items-center justify-center p-8 shadow-inner relative overflow-hidden group">
            <div className="space-y-12 w-full flex flex-col items-center relative z-10">
              {/* Single Selection */}
              <div className="space-y-3 flex flex-col items-center">
                <p className="text-[10px] font-bold uppercase opacity-30 tracking-widest text-center">
                  Single Selection (Alignment)
                </p>
                <ToggleGroup
                  type="single"
                  value={singleValue}
                  onValueChange={(v) => v && setSingleValue(v)}
                  variant="outline"
                >
                  <ToggleGroupItem value="left">
                    <AlignLeft size={16} />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="center">
                    <AlignCenter size={16} />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="right">
                    <AlignRight size={16} />
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>

              {/* Multiple Selection */}
              <div className="space-y-3 flex flex-col items-center">
                <p className="text-[10px] font-bold uppercase opacity-30 tracking-widest text-center">
                  Multiple Selection (Formatting)
                </p>
                <ToggleGroup
                  type="multiple"
                  value={multiValue}
                  onValueChange={setMultiValue}
                  variant="outline"
                >
                  <ToggleGroupItem value="bold">
                    <Bold size={16} />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="italic">
                    <Italic size={16} />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="underline">
                    <Underline size={16} />
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>
            </div>

            <Type className="absolute -bottom-10 -right-10 w-48 h-48 opacity-[0.02] text-primary -rotate-12" />
          </div>
        </div>

        {/* CODE */}
        <div className="col-span-12 lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-emerald-500/80">
            <Code2 size={14} /> Implementation
          </div>
          <div className="relative h-[400px] rounded-[32px] border border-white/10 bg-slate-950 shadow-2xl overflow-hidden">
            <ScrollArea className="h-full w-full">
              <pre className="p-8 text-emerald-400 font-mono text-[11px] leading-relaxed">
                <code>{codeSnippet}</code>
              </pre>
              <ScrollBar orientation="vertical" />
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
            <CopyButton text={codeSnippet} />
          </div>
        </div>
      </div>
    </div>
  );
}
