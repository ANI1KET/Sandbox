"use client";

import {
  Ban,
  Copy,
  Code2,
  Check,
  Minus,
  Layers,
  Activity,
  Terminal,
  Sparkles,
  ShieldCheck,
  MousePointerClick,
} from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

import { Checkbox } from "@/components/ui/checkbox";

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
      className="absolute top-3 right-3 p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all group/btn z-10"
    >
      {copied ? (
        <Check size={14} className="text-green-400" />
      ) : (
        <Copy size={14} className="text-slate-400 group-hover/btn:text-white" />
      )}
    </button>
  );
};

const CheckboxLab = () => {
  const [isIndeterminate, setIsIndeterminate] = useState(false);

  const sizes = [
    {
      id: "lg",
      box: "20x20",
      name: "Large",
      icon: "16x16",
      util: "h-5 w-5",
      desc: "High prominence",
    },
    {
      box: "16x16",
      id: "default",
      icon: "14x14",
      name: "Default",
      util: "h-4 w-4",
      desc: "Standard UI",
    },
    {
      id: "sm",
      box: "14x14",
      icon: "12x12",
      name: "Small",
      desc: "Dense layouts",
      util: "h-[14px] w-[14px]",
    },
  ] as const;

  const getCheckboxCode = (sizeId: string, state: string) => {
    const sizeProp = sizeId !== "default" ? ` size="${sizeId}"` : "";
    const stateProp =
      state === "indeterminate"
        ? ` checked="indeterminate"`
        : state === "disabled"
        ? ` disabled`
        : ` checked`;

    return `"use client";

import { Checkbox } from "@/components/ui/checkbox";

const CheckBoxLab = () => (
  <div className="w-screen h-screen flex items-center justify-center">
    <Checkbox ${sizeProp.trim()}${stateProp} />
  </div>
);
export default CheckBoxLab;
`;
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
                Checkbox System Lab
              </h1>
            </div>
            <p className="text-muted-foreground font-medium text-sm">
              Atomic audit for <code className="text-primary">14px</code>,{" "}
              <code className="text-primary">16px</code>, and{" "}
              <code className="text-primary">20px</code> variant logic.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-muted/30 p-4 rounded-2xl border">
            <span className="text-[10px] font-black uppercase tracking-widest opacity-50">
              Global Toggle:
            </span>
            <button
              onClick={() => setIsIndeterminate(!isIndeterminate)}
              className={cn(
                "px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all border",
                isIndeterminate
                  ? "bg-primary text-primary-foreground"
                  : "bg-background"
              )}
            >
              {isIndeterminate ? "Indeterminate Mode" : "Standard Mode"}
            </button>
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
            <Activity size={16} /> Unchecked
          </div>
          <div className="col-span-2 flex items-center gap-3 text-blue-500">
            <MousePointerClick size={16} /> Checked
          </div>
          <div className="col-span-2 flex items-center gap-3 text-destructive">
            <Ban size={16} /> Disabled
          </div>
          <div className="col-span-4 flex items-center gap-3 text-emerald-500">
            <Code2 size={16} /> Interface
          </div>
        </div>

        <div className="divide-y divide-border">
          {sizes.map((s) => {
            const codeSnippet = getCheckboxCode(
              s.id,
              isIndeterminate ? "indeterminate" : "checked"
            );
            return (
              <div
                key={s.id}
                className="grid grid-cols-12 items-center px-10 py-12 hover:bg-muted/5 transition-colors group"
              >
                {/* METADATA */}
                <div className="col-span-2 space-y-1">
                  <h3 className="text-lg font-black">{s.name}</h3>
                  <div className="flex flex-col gap-1 text-[10px] font-mono text-muted-foreground uppercase">
                    <div className="flex justify-between pr-8">
                      <span>Box</span>{" "}
                      <span className="text-foreground">{s.box}</span>
                    </div>
                    <div className="flex justify-between pr-8">
                      <span>Icon</span>{" "}
                      <span className="text-foreground">{s.icon}</span>
                    </div>
                  </div>
                </div>

                {/* UNCHECKED */}
                <div className="col-span-2">
                  <Checkbox size={s.id as any} />
                </div>

                {/* CHECKED / INDETERMINATE */}
                <div className="col-span-2">
                  <Checkbox
                    size={s.id as any}
                    checked={isIndeterminate ? "indeterminate" : true}
                  />
                </div>

                {/* DISABLED */}
                <div className="col-span-2 flex gap-4">
                  <Checkbox size={s.id as any} disabled />
                  <Checkbox
                    size={s.id as any}
                    disabled
                    checked={isIndeterminate ? "indeterminate" : true}
                  />
                </div>

                {/* CODE INTERFACE */}
                <div className="col-span-4">
                  <div className="relative overflow-hidden rounded-2xl border border-white/5 shadow-inner bg-slate-950">
                    <pre className="no-scrollbar p-4 text-emerald-400 font-mono text-[10px] leading-normal overflow-x-auto">
                      <code>{codeSnippet}</code>
                    </pre>
                    <CopyButton text={codeSnippet} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* --- FOOTER SPECS --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 rounded-[32px] border bg-card flex items-start gap-4">
          <ShieldCheck className="text-emerald-500 mt-1" size={20} />

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-1">
              Optical Centering
            </h4>

            <p className="text-xs text-muted-foreground leading-relaxed">
              Icons are scaled independently of the box (e.g., 14px icon in 20px
              box) to maintain consistent internal margins.
            </p>
          </div>
        </div>

        <div className="p-8 rounded-[32px] border bg-card flex items-start gap-4">
          <Terminal className="text-blue-500 mt-1" size={20} />

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-1">
              State Logic
            </h4>

            <p className="text-xs text-muted-foreground leading-relaxed">
              Utilizes <code className="text-primary">data-[state]</code>{" "}
              attributes from Radix UI for smooth background transitions.
            </p>
          </div>
        </div>

        <div className="p-8 rounded-[32px] border bg-card flex items-start gap-4">
          <Minus className="text-purple-500 mt-1" size={20} />

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-1">
              Indeterminate
            </h4>

            <p className="text-xs text-muted-foreground leading-relaxed">
              Supports the "Mixed" state using the Minus icon, automatically
              scaling based on the selected size variant.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckboxLab;
