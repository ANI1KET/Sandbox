"use client";

import {
  Copy,
  Check,
  Layers,
  Code2,
  Sparkles,
  MousePointer2,
  ListOrdered,
  Image as ImageIcon,
  ChevronRight,
  Maximize2,
  ScrollText,
} from "lucide-react";
import React, { useState } from "react";

import { cn } from "@/lib/utils";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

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
      className="absolute top-3 right-3 z-20 p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all group/btn"
    >
      {copied ? (
        <Check size={14} className="text-green-400" />
      ) : (
        <Copy size={14} className="text-slate-400 group-hover/btn:text-white" />
      )}
    </button>
  );
};

const ScrollAreaLab = () => {
  const scrollConfigs = [
    {
      id: "list",
      name: "List Content",
      icon: <ListOrdered size={16} />,
      description: "Standard vertical list with subtle separators.",
      height: "h-[200px]",
      width: "w-full",
      render: () => (
        <div className="p-4">
          <h4 className="mb-4 text-sm font-black uppercase tracking-widest text-primary">
            Versions
          </h4>
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              className="text-sm py-3 border-b border-border/40 last:border-0 hover:bg-muted/50 px-2 rounded-sm transition-colors"
            >
              v1.2.0-beta.{50 - i}
            </div>
          ))}
        </div>
      ),
    },
    {
      id: "horizontal",
      name: "Horizontal",
      icon: <ChevronRight size={16} />,
      description: "Horizontal scrolling for image galleries or tabs.",
      height: "h-[180px]",
      width: "w-full",
      render: () => (
        <div className="flex w-max space-x-4 p-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <figure key={i} className="shrink-0 space-y-2">
              <div className="overflow-hidden rounded-md bg-muted aspect-video w-[200px] flex items-center justify-center">
                <ImageIcon className="text-muted-foreground/20" size={40} />
              </div>
              <figcaption className="text-xs text-muted-foreground text-center">
                Artwork {i + 1}
              </figcaption>
            </figure>
          ))}
        </div>
      ),
    },
    {
      id: "mixed",
      name: "Both Axis",
      icon: <Maximize2 size={16} />,
      description: "Large canvas scrolling in both directions.",
      height: "h-[250px]",
      width: "w-full",
      render: () => (
        <div className="w-[800px] h-[500px] p-8 bg-linear-to-br from-primary/5 via-background to-secondary/5 border-2 border-dashed border-border/50 flex items-center justify-center relative">
          <div className="text-center space-y-2">
            <div className="p-4 bg-background border rounded-xl shadow-2xl inline-block font-mono text-xs">
              Fixed Center Point (800x500 Canvas)
            </div>
          </div>
          <div className="absolute top-4 left-4 text-[10px] uppercase font-black opacity-20">
            Top-Left Origin
          </div>
          <div className="absolute bottom-4 right-4 text-[10px] uppercase font-black opacity-20">
            Bottom-Right Bound
          </div>
        </div>
      ),
    },
  ] as const;

  const getCodeSnippet = (id: string) => {
    if (id === "list") {
      return `import { ScrollArea } from "@/components/ui/scroll-area";

export default function ListDemo() {
  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <ScrollArea className="h-[200px] w-[300px] rounded-xl border bg-background/50">
        <div className="p-4">
          <h4 className="mb-4 text-sm font-black uppercase tracking-widest text-primary">
            Versions
          </h4>
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              className="text-sm py-3 border-b border-border/40 last:border-0 hover:bg-muted/50 px-2 rounded-sm transition-colors"
            >
            v1.2.0-beta.\${50 - i}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}`;
    }

    if (id === "horizontal") {
      return `import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

export default function HorizontalDemo() {
  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <ScrollArea className="h-[180px] w-[300px] rounded-xl border bg-background/50">
        <div className="flex w-max space-x-4 p-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <figure key={i} className="shrink-0 space-y-2">
              <div className="overflow-hidden rounded-md bg-muted aspect-video w-[200px] flex items-center justify-center" />
              <figcaption className="text-xs text-muted-foreground text-center">
                Artwork \${i + 1}
              </figcaption>
            </figure>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  )
}`;
    }

    return `import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export default function MixedDemo() {
  return (
    <div className="w-screen h-screen flex justify-center items-center">
      <ScrollArea className="h-[250px] w-[300px] rounded-xl border bg-background/50">
        <div className="w-[800px] h-[500px] p-8 bg-linear-to-br from-primary/5 via-background flex items-center justify-center relative">
          <div className="p-4 bg-background border rounded-xl shadow-2xl font-mono text-xs">
            Fixed Center Point (800x500 Canvas)
          </div>
        </div>
        <ScrollBar orientation="horizontal" />
        <ScrollBar orientation="vertical" />
      </ScrollArea>
    </div>
  );
}`;
  };

  return (
    <div className="p-12 space-y-10 max-w-7xl mx-auto bg-background text-foreground">
      {/* --- HEADER --- */}
      <div className="p-8 rounded-[40px] border shadow-2xl bg-card">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Sparkles size={24} className="text-primary animate-pulse" />
              <h1 className="text-3xl font-black tracking-tight italic uppercase">
                Scroll Area Lab
              </h1>
            </div>
            <p className="text-muted-foreground text-sm font-medium">
              Synchronized Preview & Code Interface.
            </p>
          </div>

          <div className="flex p-1.5 rounded-2xl border bg-muted/30">
            <div className="px-4 py-2 text-[10px] font-black uppercase text-muted-foreground border-r mr-2 flex items-center">
              Code Sync: Active
            </div>
            <div className="flex gap-1">
              <ScrollText size={18} className="text-primary/40" />
            </div>
          </div>
        </div>
      </div>

      {/* --- SCROLL MATRIX --- */}
      <div className="overflow-hidden rounded-[40px] border shadow-2xl bg-card">
        <div className="grid grid-cols-12 px-10 py-6 border-b font-black text-[11px] uppercase tracking-[0.25em] text-muted-foreground bg-muted/10">
          <div className="col-span-3 flex items-center gap-3">
            <Layers size={16} /> Metadata
          </div>
          <div className="col-span-4 flex items-center gap-3 text-foreground">
            <MousePointer2 size={16} /> Interactive Preview
          </div>
          <div className="col-span-5 flex items-center gap-3 text-emerald-500">
            <Code2 size={16} /> Copy-Paste Interface
          </div>
        </div>

        <div className="divide-y divide-border">
          {scrollConfigs.map((config) => {
            const codeSnippet = getCodeSnippet(config.id);
            return (
              <div
                key={config.id}
                className="grid grid-cols-12 items-stretch px-10 py-10 hover:bg-muted/5 transition-colors group"
              >
                {/* METADATA */}
                <div className="col-span-3 pr-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      {config.icon}
                    </div>
                    <h3 className="text-lg font-black">{config.name}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {config.description}
                  </p>
                  <div className="flex gap-2 font-mono text-[10px] text-muted-foreground bg-muted px-2 py-1 rounded w-fit">
                    {config.height}
                  </div>
                </div>

                {/* PREVIEW */}
                <div className="col-span-4 flex items-center pr-6">
                  <ScrollArea
                    className={cn(
                      "rounded-xl border bg-background shadow-inner",
                      config.height,
                      config.width
                    )}
                  >
                    {config.render()}
                    {config.id === "horizontal" && (
                      <ScrollBar orientation="horizontal" />
                    )}
                    {config.id === "mixed" && (
                      <>
                        <ScrollBar orientation="horizontal" />
                        <ScrollBar orientation="vertical" />
                      </>
                    )}
                  </ScrollArea>
                </div>

                {/* CODE INTERFACE (Using ScrollArea) */}
                <div className="col-span-5">
                  <div className="relative h-full rounded-xl border border-white/10 overflow-hidden bg-slate-950 group/code shadow-2xl">
                    <ScrollArea className={config.height}>
                      <pre className="p-5 text-emerald-400 font-mono text-xs leading-relaxed">
                        <code>{codeSnippet}</code>
                      </pre>

                      <ScrollBar
                        orientation="vertical"
                        className="bg-white/5"
                      />

                      <ScrollBar
                        orientation="horizontal"
                        className="bg-white/5"
                      />
                    </ScrollArea>

                    <CopyButton text={codeSnippet} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ScrollAreaLab;
