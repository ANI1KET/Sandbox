"use client";

import {
  Copy,
  Check,
  Layers,
  Sparkles,
  Terminal,
  Activity,
  MousePointer2,
} from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

import { Slider } from "@/components/ui/slider";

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
      className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
    >
      {copied ? (
        <Check size={14} className="text-emerald-500" />
      ) : (
        <Copy size={14} className="text-slate-400 group-hover:text-white" />
      )}
    </button>
  );
};

export default function SliderLab() {
  const [liveValue, setLiveValue] = useState([40]);
  const [committedValue, setCommittedValue] = useState([40]);
  const [variant, setVariant] = useState<"default" | "outline">("default");

  const codeSnippet = `"use client";

import { useState } from "react";
import { Slider } from "@/components/ui/slider";

export default function SliderDemo() {
  const [val, setVal] = useState([${committedValue[0]}]);

  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <div className="w-96">
        <Slider variant="outline" value={val} onValueChange={setVal} />
      </div>
    </div>
  );
}`;

  return (
    <div className="min-h-screen bg-background p-12 space-y-8 max-w-6xl mx-auto">
      {/* HEADER */}
      <div className="space-y-3 border-b pb-8">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-black italic tracking-tighter uppercase flex items-center gap-3">
            <Layers size={32} className="text-primary" /> Slider System
          </h1>
          <div className="flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary rounded-full text-[10px] font-black uppercase tracking-widest border border-primary/20">
            <Sparkles size={12} /> New York Style
          </div>
        </div>
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.3em]">
          Precision Range Control Primitives
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="p-10 border rounded-[40px] bg-card/50 backdrop-blur-sm space-y-12">
          {/* INTERACTIVE PREVIEW CARDS */}
          {[
            { id: "default", label: "Solid Variant (No Border)" },
            { id: "outline", label: "Outline Variant (With Border)" },
          ].map((item) => (
            <div
              key={item.id}
              className={cn(
                "space-y-6 transition-all duration-300",
                variant !== item.id && "opacity-40 grayscale-[0.5] scale-[0.98]"
              )}
              onMouseEnter={() => setVariant(item.id as "default" | "outline")}
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black uppercase opacity-60 tracking-widest flex items-center gap-2">
                  <Activity size={12} /> {item.label}
                </span>
                <span className="text-[10px] font-mono font-bold bg-muted px-2 py-0.5 rounded border">
                  Value: {liveValue[0]}
                </span>
              </div>

              <div className="p-10 border rounded-[32px] bg-background shadow-inner">
                <Slider
                  max={100}
                  value={liveValue}
                  variant={item.id as any}
                  onValueChange={setLiveValue}
                  onValueCommit={setCommittedValue}
                />
              </div>
            </div>
          ))}
        </div>

        {/* CODE OUTPUT SIDE */}
        <div className="flex flex-col gap-6">
          <div className="rounded-[32px] bg-slate-950 border border-white/10 shadow-2xl overflow-hidden flex-1 flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/5">
              <span className="flex items-center gap-2 text-[10px] font-bold text-emerald-500 uppercase tracking-widest">
                <Terminal size={14} /> Implementation (Released State)
              </span>
              <CopyButton text={codeSnippet} />
            </div>

            <div className="relative group/code flex-1">
              <pre className="p-8 text-emerald-400 font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre h-full">
                <code>{codeSnippet}</code>
              </pre>

              {/* Visual feedback that code is "waiting" for release */}
              {liveValue[0] !== committedValue[0] && (
                <div className="absolute top-4 right-4 animate-in fade-in zoom-in duration-200">
                  <div className="flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-[9px] font-bold text-amber-500 uppercase">
                    <MousePointer2 size={10} className="animate-bounce" />{" "}
                    Release to update code
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
