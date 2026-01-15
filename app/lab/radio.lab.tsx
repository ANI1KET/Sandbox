"use client";

import {
  Ban,
  Copy,
  Code2,
  Layers,
  Activity,
  Sparkles,
  Terminal,
  MousePointerClick,
  Check as CheckIcon,
} from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio";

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
      className="absolute top-3 right-3 p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all z-20"
    >
      {copied ? (
        <CheckIcon size={14} className="text-green-400" />
      ) : (
        <Copy size={14} className="text-slate-400" />
      )}
    </button>
  );
};

const RadioLab = () => {
  const [style, setStyle] = useState<"Default" | "New York">("New York");

  const sizes = [
    {
      id: "lg",
      box: "20x20",
      name: "Large",
      icon: "14x14",
      desc: "Form headers",
    },
    {
      box: "16x16",
      id: "default",
      icon: "12x12",
      name: "Default",
      desc: "Standard UI",
    },
    {
      id: "sm",
      box: "14x14",
      icon: "10x10",
      name: "Small",
      desc: "Dense lists",
    },
  ] as const;

  const getCode = (sizeId: string) => {
    const sizeProp = sizeId !== "default" ? ` size="${sizeId}"` : "";
    const iconProp = style === "New York" ? ` iconType="check"` : "";

    return `"use client";

import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio";

const RadioLab = () => {
  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <RadioGroup defaultValue="option-1">
        <div className="flex items-start space-x-3">
          <RadioGroupItem value="none" id="r1"${sizeProp}${iconProp}  />
          <div className="grid gap-1.5">
            <Label htmlFor="r1">Accept terms</Label>
            <p className="text-xs text-muted-foreground">
              Privacy Policy applied.
            </p>
          </div>
        </div>
      </RadioGroup>
    </div>
  );
};
export default RadioLab;
`;
  };

  return (
    <div className="p-12 space-y-10 max-w-7xl mx-auto">
      {/* HEADER */}
      <div className="p-8 rounded-[40px] border shadow-2xl bg-card flex justify-between items-center">
        <div className="space-y-2">
          <h1 className="text-3xl font-black uppercase italic tracking-tighter flex items-center gap-2">
            <Sparkles className="text-primary" /> Radio System Lab
          </h1>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">
            Component Audit Matrix
          </p>
        </div>
        <div className="flex bg-muted p-1 rounded-xl border">
          {["Default", "New York"].map((s) => (
            <button
              key={s}
              onClick={() => setStyle(s as any)}
              className={cn(
                "px-6 py-2 text-[10px] font-black uppercase rounded-lg transition-all",
                style === s ? "bg-background shadow-lg border" : "opacity-50"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* AUDIT MATRIX */}
      <div className="rounded-[40px] border overflow-hidden shadow-2xl bg-card">
        <div className="grid grid-cols-12 px-10 py-6 border-b font-black text-[11px] uppercase tracking-[0.2em] text-muted-foreground bg-muted/20">
          <div className="col-span-2 flex items-center gap-2">
            <Layers size={14} /> Size
          </div>
          <div className="col-span-2 flex items-center gap-2 text-foreground">
            <Activity size={14} /> Normal
          </div>
          <div className="col-span-2 flex items-center gap-2 text-blue-500">
            <MousePointerClick size={14} /> Checked
          </div>
          <div className="col-span-2 flex items-center gap-2 text-destructive">
            <Ban size={14} /> Disabled
          </div>
          <div className="col-span-4 flex items-center gap-2 text-emerald-500">
            <Code2 size={14} /> Source Code
          </div>
        </div>

        <div className="divide-y">
          {sizes.map((s) => {
            const snippet = getCode(s.id);
            return (
              <div
                key={s.id}
                className="grid grid-cols-12 items-center px-10 py-12 group transition-colors hover:bg-muted/5"
              >
                {/* METADATA */}
                <div className="col-span-2">
                  <h3 className="text-lg font-black">{s.name}</h3>
                  <span className="text-[10px] font-mono text-muted-foreground uppercase">
                    {s.box} Box
                  </span>
                </div>

                {/* NORMAL */}
                <div className="col-span-2">
                  <RadioGroup>
                    <RadioGroupItem
                      value="none"
                      size={s.id as any}
                      iconType={style === "New York" ? "check" : "dot"}
                    />
                  </RadioGroup>
                </div>

                {/* CHECKED */}
                <div className="col-span-2">
                  <RadioGroup defaultValue="active">
                    <RadioGroupItem
                      value="active"
                      size={s.id as any}
                      iconType={style === "New York" ? "check" : "dot"}
                    />
                  </RadioGroup>
                </div>

                {/* DISABLED */}
                <div className="col-span-2 flex gap-4">
                  <RadioGroup>
                    <RadioGroupItem
                      value="d1"
                      disabled
                      size={s.id as any}
                      iconType={style === "New York" ? "check" : "dot"}
                    />
                  </RadioGroup>
                  <RadioGroup defaultValue="d2">
                    <RadioGroupItem
                      value="d2"
                      disabled
                      size={s.id as any}
                      iconType={style === "New York" ? "check" : "dot"}
                    />
                  </RadioGroup>
                </div>

                {/* CODE INTERFACE */}
                <div className="col-span-4 pl-4">
                  <div className="relative overflow-hidden rounded-2xl border bg-slate-950 shadow-inner">
                    <pre className="p-4 text-emerald-400 font-mono text-[10px] leading-relaxed">
                      <code>{snippet}</code>
                    </pre>
                    <CopyButton text={snippet} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* FOOTER */}
      <div className="grid grid-cols-3 gap-6">
        <div className="p-8 rounded-[32px] border bg-card/50 flex flex-col gap-3">
          <Terminal size={20} className="text-blue-500" />

          <h4 className="font-bold text-xs uppercase tracking-widest">
            Dynamic Scaling
          </h4>

          <p className="text-[11px] text-muted-foreground leading-relaxed">
            The internal indicator (Dot/Check) scales proportionally to the
            container size to maintain optical centering.
          </p>
        </div>

        <div className="p-8 rounded-[32px] border bg-card/50 flex flex-col gap-3">
          <Layers size={20} className="text-purple-500" />

          <h4 className="font-bold text-xs uppercase tracking-widest">
            Context Safety
          </h4>

          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Every item is wrapped in an independent RadioGroup provider to
            prevent selection interference during auditing.
          </p>
        </div>

        <div className="p-8 rounded-[32px] border bg-card/50 flex flex-col gap-3">
          <Code2 size={20} className="text-emerald-500" />

          <h4 className="font-bold text-xs uppercase tracking-widest">
            Theme Aware
          </h4>

          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Uses CSS variables (primary, muted-foreground) to adapt instantly
            when your global dark mode toggle is triggered.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RadioLab;
