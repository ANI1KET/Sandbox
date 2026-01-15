"use client";

import {
  Copy,
  Info,
  Check,
  Code2,
  Layers,
  Monitor,
  Activity,
  Sparkles,
  Terminal,
  LayoutGrid,
  MousePointerClick,
} from "lucide-react";
import * as React from "react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const CopyButton = ({ text }: { text: string }) => {
  const [copied, setCopied] = React.useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="absolute top-3 right-3 p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all z-20"
    >
      {copied ? (
        <Check size={14} className="text-green-400" />
      ) : (
        <Copy size={14} className="text-slate-400" />
      )}
    </button>
  );
};

export default function PopoverLab() {
  const [dimensions, setDimensions] = React.useState({
    width: "320px",
    height: "auto",
    maxWidth: "None",
    maxHeight: "None",
  });

  const updateDim = (key: string, value: string) => {
    setDimensions((prev) => ({ ...prev, [key]: value }));
  };

  const generateCode = () => {
    return `"use client";

import React from "react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const PopoverLab = () => {
  const [dimensions, setDimensions] = React.useState({
    width: "320px",
    height: "auto",
    maxWidth: "None",
    maxHeight: "None",
  });

  const updateDim = (key: string, value: string) => {
    setDimensions((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className="h-10 px-6">
            Open Dimensions
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="center"
          sideOffset={4}
          className="w-80 shadow-2xl p-4"
        >
          <div className="space-y-4">
            <div className="space-y-1">
              <h4 className="text-sm font-bold leading-none tracking-tight">
                Dimensions
              </h4>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Set the physical constraints for the layer.
              </p>
            </div>

            <div className="grid gap-2.5">
              {[
                { id: "width", label: "Width", val: dimensions.width },
                {
                  id: "maxWidth",
                  label: "Max. width",
                  val: dimensions.maxWidth,
                },
                { id: "height", label: "Height", val: dimensions.height },
                {
                  id: "maxHeight",
                  label: "Max. height",
                  val: dimensions.maxHeight,
                },
              ].map((field) => (
                <div
                  key={field.id}
                  className="grid grid-cols-3 items-center gap-4"
                >
                  <Label
                    htmlFor={field.id}
                    className="text-[11px] font-semibold opacity-70"
                  >
                    {field.label}
                  </Label>
                  <Input
                    id={field.id}
                    placeholder="Placeholder"
                    onChange={(e) =>
                      updateDim(field.id, e.target.value || "None")
                    }
                    defaultValue={field.val === "None" ? "" : field.val}
                    className="col-span-2 h-8 text-[11px] bg-muted/30 focus-visible:ring-1"
                  />
                </div>
              ))}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
export default PopoverLab;
`;
  };

  return (
    <div className="p-12 space-y-12 max-w-7xl mx-auto bg-background text-foreground">
      {/* --- HEADER --- */}
      <header className="flex justify-between items-center border-b pb-8">
        <div>
          <h1 className="text-4xl font-black uppercase italic tracking-tighter flex items-center gap-3">
            <Terminal className="text-primary" /> Popover Lab
          </h1>
          <p className="text-muted-foreground font-medium mt-1">
            State & Variable Dimension Audit
          </p>
        </div>
        <div className="px-4 py-2 bg-muted rounded-full text-[10px] font-bold tracking-widest uppercase flex items-center gap-2">
          <Activity size={12} className="text-emerald-500" /> Live Environment
        </div>
      </header>

      {/* --- INTERACTIVE CANVAS SECTION --- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <section className="lg:col-span-7 relative min-h-[400px] flex flex-col items-center justify-center border rounded-[40px] bg-muted/10 border-dashed transition-all">
          <div className="absolute top-6 left-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] opacity-40">
            <Monitor className="w-3 h-3" /> Visual Playground
          </div>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="h-10 px-6">
                Open Dimensions
              </Button>
            </PopoverTrigger>
            <PopoverContent
              align="center"
              sideOffset={4}
              className="w-80 shadow-2xl p-4"
            >
              <div className="space-y-4">
                <div className="space-y-1">
                  <h4 className="text-sm font-bold leading-none tracking-tight">
                    Dimensions
                  </h4>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    Set the physical constraints for the layer.
                  </p>
                </div>

                <div className="grid gap-2.5">
                  {[
                    { id: "width", label: "Width", val: dimensions.width },
                    {
                      id: "maxWidth",
                      label: "Max. width",
                      val: dimensions.maxWidth,
                    },
                    { id: "height", label: "Height", val: dimensions.height },
                    {
                      id: "maxHeight",
                      label: "Max. height",
                      val: dimensions.maxHeight,
                    },
                  ].map((field) => (
                    <div
                      key={field.id}
                      className="grid grid-cols-3 items-center gap-4"
                    >
                      <Label
                        htmlFor={field.id}
                        className="text-[11px] font-semibold opacity-70"
                      >
                        {field.label}
                      </Label>
                      <Input
                        id={field.id}
                        placeholder="Placeholder"
                        onChange={(e) =>
                          updateDim(field.id, e.target.value || "None")
                        }
                        defaultValue={field.val === "None" ? "" : field.val}
                        className="col-span-2 h-8 text-[11px] bg-muted/30 focus-visible:ring-1"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </PopoverContent>
          </Popover>

          <p className="absolute bottom-6 text-[10px] text-muted-foreground italic font-medium">
            Click button to inspect dimension-aware Popover
          </p>
        </section>

        {/* --- LIVE CODE INTERFACE --- */}
        <section className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex-1 rounded-[32px] bg-slate-950 border border-white/10 overflow-hidden relative shadow-2xl group">
            <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between bg-white/5">
              <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-emerald-500">
                <Code2 size={14} /> Generated Source
              </span>
            </div>

            <pre className="h-[300px] no-scrollbar p-8 text-emerald-400 font-mono text-[11px] leading-relaxed overflow-x-auto">
              <code>{generateCode()}</code>
            </pre>
            <CopyButton text={generateCode()} />
          </div>

          <div className="p-6 rounded-[32px] border bg-card/50 flex items-start gap-4">
            <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500">
              <LayoutGrid size={18} />
            </div>
            <div>
              <h4 className="font-bold text-xs uppercase tracking-widest mb-1">
                Architecture Note
              </h4>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                The popover uses a <strong>Radix Portal</strong>. When adjusting
                width/height, the container recalculates its collision boundary
                relative to the viewport.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* --- AUDIT METRICS --- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {Object.entries(dimensions).map(([key, val]) => (
          <div
            key={key}
            className="p-6 rounded-3xl border bg-card flex flex-col gap-1 transition-all hover:border-primary/50 group"
          >
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground group-hover:text-primary transition-colors">
              {key.replace(/([A-Z])/g, " $1")}
            </span>
            <span className="text-xl font-mono font-bold">{val}</span>
          </div>
        ))}
      </div>

      {/* --- VALIDATION FOOTER --- */}
      <footer className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t">
        {[
          {
            icon: <ShieldCheck className="text-emerald-500" />,
            title: "Portal Escape",
            desc: "Escapes parent overflow hidden via React Portal.",
          },
          {
            icon: <MousePointerClick className="text-blue-500" />,
            title: "Collision Aware",
            desc: "Flips automatically if dimensions exceed viewport space.",
          },
          {
            icon: <Info className="text-purple-500" />,
            title: "Dynamic Vars",
            desc: "Injects inline CSS variables for sub-pixel precision rendering.",
          },
        ].map((item, i) => (
          <div key={i} className="flex gap-4 p-4 items-start">
            <div className="mt-1">{item.icon}</div>
            <div>
              <h5 className="font-bold text-[11px] uppercase tracking-wider">
                {item.title}
              </h5>
              <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
            </div>
          </div>
        ))}
      </footer>
    </div>
  );
}

function ShieldCheck(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      width="24"
      height="24"
      fill="none"
      strokeWidth="2"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
