"use client";

import {
  Ban,
  Type,
  Copy,
  Check,
  Code2,
  Layers,
  Activity,
  Terminal,
  Sparkles,
  ShieldCheck,
  MousePointer2,
  ArrowUpRight,
} from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";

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
      className="absolute top-3 right-3 p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all group/btn"
    >
      {copied ? (
        <Check size={14} className="text-green-400" />
      ) : (
        <Copy size={14} className="text-slate-400 group-hover/btn:text-white" />
      )}
    </button>
  );
};

const TooltipLab = () => {
  const [label, setLabel] = useState("Add to library");
  const [activeVariant, setActiveVariant] = useState<"default" | "arrow">(
    "arrow"
  );

  const positions = [
    { side: "top" as const, align: "center" as const, name: "Top Center" },
    { side: "top" as const, align: "start" as const, name: "Top Left" },
    { side: "top" as const, align: "end" as const, name: "Top Right" },
    {
      side: "bottom" as const,
      align: "center" as const,
      name: "Bottom Center",
    },
    { side: "bottom" as const, align: "start" as const, name: "Bottom Left" },
    { side: "bottom" as const, align: "end" as const, name: "Bottom Right" },
    { side: "left" as const, align: "center" as const, name: "Left Side" },
    { side: "right" as const, align: "center" as const, name: "Right Side" },
  ];

  const getTooltipCode = (side: string, align: string, variant: string) => {
    return `"use client";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipTrigger, TooltipContent,
  TooltipProvider } from "@/components/ui/tooltip";

const TooltipLab = () => {
  return (
    <div className="w-scrren h-screen flex items-center justify-center">
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline">Hover</Button>
          </TooltipTrigger>
          <TooltipContent variant="${variant}" side="${side}" align="${align}">
            ${label}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
};
export default TooltipLab;
`;
  };

  return (
    <TooltipProvider delayDuration={0}>
      <div className="min-w-300 p-12 space-y-10 max-w-7xl mx-auto bg-background text-foreground">
        {/* --- HEADER --- */}
        <div className="p-8 rounded-[40px] border shadow-2xl bg-card transition-all">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Sparkles size={24} className="text-primary animate-pulse" />
                <h1 className="text-3xl font-black tracking-tight italic uppercase">
                  Tooltip System Lab
                </h1>
              </div>
              <div className="relative group w-full max-w-sm">
                <Type
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-transparent border-b-2 border-primary/20 focus:border-primary transition-all outline-none font-bold text-lg w-full"
                />
              </div>
            </div>

            <div className="flex p-1.5 rounded-2xl border bg-muted/30">
              {(["default", "arrow"] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setActiveVariant(v)}
                  className={cn(
                    "px-8 py-2.5 rounded-xl text-[11px] font-black uppercase transition-all",
                    activeVariant === v
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* --- AUDIT MATRIX --- */}
        <div className="overflow-hidden rounded-[40px] border shadow-2xl bg-card">
          <div className="grid grid-cols-12 px-10 py-6 border-b font-black text-[11px] uppercase tracking-[0.25em] text-muted-foreground bg-muted/10">
            <div className="col-span-3 flex items-center gap-3">
              <Layers size={16} /> Alignment
            </div>
            <div className="col-span-2 flex items-center gap-3 text-foreground">
              <Activity size={16} /> Preview
            </div>
            <div className="col-span-2 flex items-center gap-3 text-blue-500">
              <MousePointer2 size={16} /> Hover State
            </div>
            <div className="col-span-5 flex items-center gap-3 text-emerald-500">
              <Code2 size={16} /> Implementation
            </div>
          </div>

          <div className="divide-y divide-border">
            {positions.map((pos, idx) => {
              const codeSnippet = getTooltipCode(
                pos.side,
                pos.align,
                activeVariant
              );
              return (
                <div
                  key={idx}
                  className="grid grid-cols-12 items-center px-10 py-12 hover:bg-muted/5 transition-colors group"
                >
                  {/* METADATA */}
                  <div className="col-span-3 space-y-1">
                    <h3 className="text-lg font-black">{pos.name}</h3>
                    <div className="flex gap-3 text-[10px] font-mono uppercase text-muted-foreground">
                      <span className="bg-muted px-2 py-0.5 rounded">
                        Side: {pos.side}
                      </span>

                      <span className="bg-muted px-2 py-0.5 rounded">
                        Align: {pos.align}
                      </span>
                    </div>
                  </div>

                  {/* STATIC PREVIEW (Open State) */}
                  <div className="col-span-2">
                    <Tooltip open={true}>
                      <TooltipTrigger asChild>
                        <div className="w-10 h-10 rounded border border-dashed flex items-center justify-center text-muted-foreground text-[10px]">
                          Ref
                        </div>
                      </TooltipTrigger>

                      <TooltipContent
                        side={pos.side}
                        align={pos.align}
                        variant={activeVariant}
                      >
                        {label}
                      </TooltipContent>
                    </Tooltip>
                  </div>

                  {/* HOVER INTERACTIVE */}
                  <div className="col-span-2">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          size="sm"
                          variant="outline"
                          className="font-bold uppercase text-[10px]"
                        >
                          Hover Me
                        </Button>
                      </TooltipTrigger>

                      <TooltipContent
                        side={pos.side}
                        align={pos.align}
                        variant={activeVariant}
                      >
                        {label}
                      </TooltipContent>
                    </Tooltip>
                  </div>

                  {/* CODE */}
                  <div className="col-span-5 pl-4">
                    <div className="relative overflow-hidden rounded-xl border border-white/5 shadow-inner group/code">
                      <pre className="p-4 h-[150px] overflow-auto no-scrollbar bg-slate-950 text-emerald-400 font-mono text-[10px] leading-relaxed">
                        <code className="whitespace-pre-wrap">
                          {codeSnippet}
                        </code>
                      </pre>
                      <CopyButton text={codeSnippet} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* --- VALIDATION FOOTER --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 rounded-4xl border bg-card flex items-start gap-4">
            <ShieldCheck className="text-emerald-500 mt-1" size={20} />

            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-1">
                Beak Precision
              </h4>

              <p className="text-xs text-muted-foreground leading-relaxed">
                The "arrow" variant utilizes sub-pixel translation to eliminate
                gaps between the container and the pointer.
              </p>
            </div>
          </div>

          <div className="p-8 rounded-4xl border bg-card flex items-start gap-4">
            <Terminal className="text-blue-500 mt-1" size={20} />
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-1">
                Collision Aware
              </h4>

              <p className="text-xs text-muted-foreground leading-relaxed">
                Built on Radix Primitives, tooltips automatically flip sides if
                space is limited in the viewport.
              </p>
            </div>
          </div>

          <div className="p-8 rounded-4xl border bg-card flex items-start gap-4">
            <ArrowUpRight className="text-purple-500 mt-1" size={20} />

            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-1">
                Zero Latency
              </h4>

              <p className="text-xs text-muted-foreground leading-relaxed">
                The Lab uses 0ms delay for instant visual auditing, while
                production defaults to 700ms.
              </p>
            </div>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
};

export default TooltipLab;
