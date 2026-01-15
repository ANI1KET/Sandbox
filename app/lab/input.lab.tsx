"use client";

import {
  Copy,
  Type,
  Check,
  Focus,
  Layout,
  Binary,
  Terminal,
  AlertCircle,
  MousePointer2,
} from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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
      className="absolute top-3 right-3 p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all group/btn z-20"
    >
      {copied ? (
        <Check size={14} className="text-green-400" />
      ) : (
        <Copy size={14} className="text-slate-400 group-hover/btn:text-white" />
      )}
    </button>
  );
};

const InputLab = () => {
  const states = [
    {
      id: "default",
      label: "Default Idle",
      desc: "Hover to see the ring effect",
      code: `
"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function InputExample() {
  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <div className=" max-w-[320px]">
        <Label>Input Label</Label>
        <Input
          placeholder="ava.wright@gmail.com"
          className="transition-all duration-300"
        />
      </div>
    </div>
  );
}
`,
      props: {
        placeholder: "ava.wright@gmail.com",
        className: cn("transition-all duration-300"),
      },
    },
    {
      id: "error-focused",
      label: "Error Focused",
      desc: "Red border with soft red outer ring",
      code: `
"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function InputExample() {
  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <div className=" max-w-[320px] space-y-1">
        <Label>Input Label</Label>
        <Input
          error={true}
          placeholder="ava.wright@gmail.com"
          className="transition-all duration-300"
        />
        <p className="text-[10px] font-bold text-red-500 italic">
          This field is required.
        </p>
      </div>
    </div>
  );
}
`,
      props: {
        placeholder: "ava.wright@gmail.com",
        error: true,
      },
    },
  ];

  return (
    <div className="max-w-5xl w-full space-y-12 mx-auto p-12">
      {/* --- HEADER --- */}
      <div className="p-10 rounded-[40px] border shadow-2xl transition-all duration-500">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 rounded-2xl">
            <Type className="text-blue-500" size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-black italic tracking-tighter">
              Input Lab v2.0
            </h1>
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em]">
              Geometry & Interaction Audit
            </p>
          </div>
        </div>
      </div>

      {/* --- AUDIT MATRIX --- */}
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2 text-slate-500">
            <Layout size={16} />
            <h2 className="text-[11px] font-black uppercase tracking-widest">
              State Comparison
            </h2>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
              <div className="w-2 h-2 rounded-full bg-blue-500" /> Focus Ring
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
              <div className="w-2 h-2 rounded-full bg-red-500" /> Error Ring
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {states.map((state) => (
            <div
              key={state.id}
              className="p-1 rounded-4xl border transition-all duration-500 bg-card overflow-hidden"
            >
              <div className="grid grid-cols-12 items-stretch min-h-[220px]">
                {/* Meta Info */}
                <div className="col-span-3 p-8 border-r border-slate-100 dark:border-white/5 bg-muted/5">
                  <h3 className="text-lg font-black italic">{state.label}</h3>
                  <p className="text-[10px] text-slate-500 uppercase font-bold leading-tight mt-1">
                    {state.desc}
                  </p>
                  <div className="mt-4 flex gap-2">
                    {state.id.includes("error") && (
                      <AlertCircle size={14} className="text-red-500" />
                    )}
                    {state.id.includes("focused") && (
                      <Focus size={14} className="text-blue-500" />
                    )}
                    <Binary size={14} className="text-slate-300" />
                  </div>
                </div>

                {/* The Component Stage */}
                <div className="col-span-5 p-12 flex items-center justify-center border-r border-slate-100 dark:border-white/5">
                  <div className="w-full max-w-[320px] space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest">
                      Input Label
                    </Label>
                    <Input
                      {...state.props}
                      className={cn(state.props.className)}
                    />
                    {state.id.includes("error") && (
                      <p className="text-[10px] font-bold text-red-500 italic">
                        This field is required.
                      </p>
                    )}
                  </div>
                </div>

                {/* Code Interface */}
                <div className="col-span-4 pl-6 flex items-center">
                  <div className="relative w-full overflow-hidden rounded-xl border border-white/5 shadow-inner group">
                    <pre className="no-scrollbar h-select-item-min-w overflow-y-auto p-4 bg-slate-950 text-emerald-400 font-mono text-[10px] leading-relaxed">
                      <code className="whitespace-pre">{state.code}</code>
                    </pre>
                    <CopyButton text={state.code} />
                    <div className="absolute bottom-0 left-0 w-full h-8 bg-linear-to-t from-slate-950 to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- SPECIFICATIONS --- */}
      <div className="grid grid-cols-3 gap-6">
        <div className="p-8 rounded-4xl border flex flex-col gap-4">
          <div className="flex items-center gap-2 text-blue-500 font-black text-xs uppercase italic">
            <Terminal size={16} /> Radius Scale
          </div>
          <div className="font-mono text-[10px] opacity-60 space-y-1">
            <p>--radius: 0.5rem;</p>
            <p>--padding: 0.75rem 1rem;</p>
          </div>
        </div>

        <div className="p-8 rounded-4xl border flex flex-col gap-4">
          <div className="flex items-center gap-2 text-blue-500 font-black text-xs uppercase italic">
            <MousePointer2 size={16} /> Affordance
          </div>
          <p className="text-[10px] leading-relaxed opacity-60">
            Internal padding ensures the text cursor (I-beam) does not collide
            with the border edges during scroll.
          </p>
        </div>

        <div className="p-8 rounded-4xl border flex flex-col gap-4 bg-blue-600 border-transparent text-white">
          <div className="flex items-center gap-2 font-black text-xs uppercase italic">
            A11Y Status
          </div>
          <p className="text-[10px] leading-relaxed opacity-90">
            Focus ring implements{" "}
            <code className="bg-black/20 px-1">ring-offset</code> to ensure
            visibility against complex backgrounds.
          </p>
        </div>
      </div>
    </div>
  );
};

export default InputLab;
