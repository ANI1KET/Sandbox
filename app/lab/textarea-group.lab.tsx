"use client";

import {
  Copy,
  Check,
  Code2,
  Layers,
  Sparkles,
  MousePointerClick,
} from "lucide-react";
import { useState } from "react";

import TextareaGroup from "@/components/ui/textarea-group";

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
      className="absolute top-3 right-3 p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all z-10"
    >
      {copied ? (
        <Check size={14} className="text-green-400" />
      ) : (
        <Copy size={14} className="text-slate-400" />
      )}
    </button>
  );
};

const getFullGroupCode = (stateId: string, label: string, desc: string) => {
  const isDisabled = stateId === "disabled" ? "\n        disabled" : "";
  const isFilled =
    stateId === "filled" ? '\n        defaultValue="This is my short bio"' : "";

  return `"use client";

import TextareaGroup from "@/components/ui/textarea-group";

const FeedbackForm = () => {
  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <div className="p-6 max-w-md">
        <TextareaGroup
          label="${label}"
          description="${desc}"
          placeholder="Enter details..."${isDisabled}${isFilled}
        />
      </div>
    </div>
  );
};

export default FeedbackForm;
`;
};

export default function TextareaGroupLab() {
  const [label, setLabel] = useState("Label");
  const [desc, setDesc] = useState(
    "You can @mention other users and organizations."
  );

  const states = [
    { id: "default", name: "Default", props: {} },
    { id: "disabled", name: "Disabled", props: { disabled: true } },
    {
      id: "filled",
      name: "Filled",
      props: { defaultValue: "This is my short bio" },
    },
  ];

  return (
    <div className="p-12 space-y-10 max-w-7xl mx-auto bg-background min-h-screen">
      {/* HEADER CONTROL */}
      <div className="p-8 rounded-[40px] border shadow-2xl bg-card space-y-4">
        <div className="flex items-center gap-3">
          <Sparkles size={24} className="text-primary animate-pulse" />
          <h1 className="text-3xl font-black tracking-tight italic uppercase">
            Group System Lab
          </h1>
        </div>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 space-y-1">
            <span className="text-[10px] font-bold uppercase text-muted-foreground">
              Label Text
            </span>
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="w-full bg-muted/20 p-2 rounded-md outline-none border-b-2 border-primary/20 focus:border-primary transition-all"
            />
          </div>
          <div className="flex-1 space-y-1">
            <span className="text-[10px] font-bold uppercase text-muted-foreground">
              Description / Help Text
            </span>
            <input
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full bg-muted/20 p-2 rounded-md outline-none border-b-2 border-primary/20 focus:border-primary transition-all"
            />
          </div>
        </div>
      </div>

      {/* MATRIX */}
      <div className="rounded-[40px] border overflow-hidden shadow-2xl bg-card">
        <div className="grid grid-cols-12 px-10 py-6 border-b font-black text-[11px] uppercase tracking-widest text-muted-foreground bg-muted/10">
          <div className="col-span-3 flex items-center gap-2">
            <Layers size={14} /> State
          </div>
          <div className="col-span-5 flex items-center gap-2">
            <MousePointerClick size={14} /> Interactive Preview
          </div>
          <div className="col-span-4 flex items-center gap-2">
            <Code2 size={14} /> Implementation
          </div>
        </div>

        <div className="divide-y divide-border">
          {states.map((s) => {
            // FIXED: Now using the correct function and local 's' state variables
            const codeSnippet = getFullGroupCode(s.id, label, desc);

            return (
              <div
                key={s.id}
                className="grid grid-cols-12 items-center px-10 py-12 hover:bg-muted/5 transition-colors group"
              >
                <div className="col-span-3">
                  <h4 className="text-xl font-black tracking-tight">
                    {s.name}
                  </h4>
                  <p className="text-xs text-muted-foreground uppercase font-bold">
                    Variant: {s.id}
                  </p>
                </div>

                <div className="col-span-5 pr-12">
                  <TextareaGroup
                    {...s.props}
                    label={label}
                    description={desc}
                    placeholder="Placeholder"
                  />
                </div>

                <div className="col-span-4 relative">
                  <pre className="no-scrollbar p-5 bg-zinc-950 text-emerald-400 font-mono text-[10px] leading-relaxed whitespace-pre overflow-x-auto">
                    <code>{codeSnippet}</code>
                  </pre>
                  <CopyButton text={codeSnippet} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
