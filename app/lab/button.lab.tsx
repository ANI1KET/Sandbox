"use client";

import {
  Ban,
  Type,
  Copy,
  Blend,
  Code2,
  Check,
  Layers,
  Activity,
  Terminal,
  Sparkles,
  BadgeCheck,
  ShieldCheck,
  MousePointerClick,
} from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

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

const ButtonLab = () => {
  const [label, setLabel] = useState("Button");
  const [activeVariant, setActiveVariant] = useState<
    "primary" | "secondary" | "destructive" | "outline" | "ghost"
  >("primary");

  const sizes = [
    {
      id: "lg",
      text: "1rem",
      name: "Large",
      height: "44px",
      width: "171px",
      line: "1.5rem",
      padding: "32px",
      util: "text-base",
    },
    {
      id: "default",
      height: "40px",
      width: "125px",
      name: "Default",
      line: "1.25rem",
      util: "text-sm",
      padding: "16px",
      text: "0.875rem",
    },
    {
      id: "sm",
      name: "Small",
      height: "36px",
      width: "117px",
      line: "1.25rem",
      util: "text-sm",
      padding: "12px",
      text: "0.875rem",
    },
    {
      id: "xs",
      line: "1rem",
      name: "XSmall",
      height: "32px",
      width: "111px",
      text: "0.75rem",
      util: "text-xs",
      padding: "12px",
    },
  ] as const;

  const getButtonCode = (sizeId: string, currentLabel: string) => {
    const variantProp =
      activeVariant !== "primary" ? ` variant="${activeVariant}"` : "";
    const sizeProp = sizeId !== "default" ? ` size="${sizeId}"` : "";

    return `
"use client";

import { Blend, BadgeCheck } from "lucide-react";

import { Button } from "@/components/ui/button";

const CustomButton=()=>{
  return(
    <div className="w-screen h-screen flex items-center justify-center">
      <Button${variantProp}${sizeProp}>
        <Blend size={16} />
        ${currentLabel}
        <BadgeCheck size={16} />
      </Button>
    </div>
  )
}
  
export default CustomButton;`;
  };

  return (
    <div className="min-w-300 p-12 space-y-10 max-w-7xl mx-auto bg-background text-foreground">
      {/* --- HEADER --- */}
      <div className="p-8 rounded-[40px] border shadow-2xl bg-card transition-all">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Sparkles size={24} className="text-primary animate-pulse" />
              <h1 className="text-3xl font-black tracking-tight italic uppercase">
                Button System Lab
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
            {(
              [
                "ghost",
                "outline",
                "primary",
                "secondary",
                "destructive",
              ] as const
            ).map((v) => (
              <button
                key={v}
                onClick={() => setActiveVariant(v)}
                className={cn(
                  "px-5 py-2.5 rounded-xl text-[11px] font-black uppercase transition-all",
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
          <div className="col-span-2 flex items-center gap-3">
            <Layers size={16} /> Metadata
          </div>
          <div className="col-span-2 flex items-center gap-3 text-foreground">
            <Activity size={16} /> Normal
          </div>
          <div className="col-span-2 flex items-center gap-3 text-blue-500">
            <MousePointerClick size={16} /> Active
          </div>
          <div className="col-span-2 flex items-center gap-3 text-destructive">
            <Ban size={16} /> Disabled
          </div>
          <div className="col-span-4 flex items-center gap-3 text-emerald-500">
            <Code2 size={16} /> Code
          </div>
        </div>

        <div className="divide-y divide-border">
          {sizes.map((s) => {
            const codeSnippet = getButtonCode(s.id, label);
            return (
              <div
                key={s.id}
                className="grid grid-cols-12 items-center px-10 py-10 hover:bg-muted/5 transition-colors group"
              >
                {/* METADATA */}
                <div className="col-span-2 space-y-1">
                  <h3 className="text-lg font-black">{s.name}</h3>
                  <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase text-muted-foreground font-bold font-sans">
                        Size
                      </span>
                      <span>{s.text}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase text-muted-foreground font-bold font-sans">
                        Height
                      </span>
                      <span>{s.height}</span>
                    </div>
                  </div>
                </div>

                {/* NORMAL */}
                <div className="col-span-2">
                  <Button size={s.id} variant={activeVariant} className="gap-2">
                    <Blend size={16} /> {label} <BadgeCheck size={16} />
                  </Button>
                </div>

                {/* ACTIVE (SIMULATED) */}
                <div className="col-span-2">
                  <Button
                    size={s.id}
                    variant={activeVariant}
                    className={cn("gap-2 active")}
                  >
                    <Blend size={16} /> {label} <BadgeCheck size={16} />
                  </Button>
                </div>

                {/* DISABLED */}
                <div className="col-span-2">
                  <Button
                    disabled
                    size={s.id}
                    variant={activeVariant}
                    className="gap-2"
                  >
                    <Blend size={16} /> {label} <BadgeCheck size={16} />
                  </Button>
                </div>

                {/* CODE */}
                <div className="col-span-4 pl-4">
                  <div className="relative overflow-hidden rounded-xl border border-white/5 shadow-inner group/code">
                    <pre className="p-3 bg-slate-950 text-emerald-400 font-mono text-[10px] leading-tight">
                      <code className="whitespace-pre-wrap">{codeSnippet}</code>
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
              State Consistency
            </h4>

            <p className="text-xs text-muted-foreground leading-relaxed">
              All variant states (Normal, Active, Disabled) follow the primary
              design tokens for sub-pixel precision.
            </p>
          </div>
        </div>

        <div className="p-8 rounded-4xl border bg-card flex items-start gap-4">
          <Terminal className="text-blue-500 mt-1" size={20} />

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-1">
              Utility Classes
            </h4>

            <p className="text-xs text-muted-foreground leading-relaxed">
              Sizes are mapped to Tailwind spacing tokens. Large: 44px, Default:
              40px, Small: 36px, XS: 32px.
            </p>
          </div>
        </div>

        <div className="p-8 rounded-4xl border bg-card flex items-start gap-4">
          <MousePointerClick className="text-purple-500 mt-1" size={20} />

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-1">
              Interactivity
            </h4>

            <p className="text-xs text-muted-foreground leading-relaxed">
              Active states use a 0.97 scale transformation to provide immediate
              haptic-like visual feedback.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ButtonLab;
