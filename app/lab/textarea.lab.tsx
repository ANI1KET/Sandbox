"use client";

import {
  Ban,
  Copy,
  Check,
  Code2,
  Layers,
  Sparkles,
  Activity,
  TextCursorInput,
  MousePointerClick,
} from "lucide-react";
import { useState } from "react";

import Textarea from "@/components/ui/textarea";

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

const getFullCode = (rowId: string, placeholder: string) => {
  const isDisabled = rowId === "disabled" ? "\n      disabled" : "";
  const isFilled = rowId === "filled" ? '\n      defaultValue="text"' : "";

  return `"use client";

import Textarea from "@/components/ui/textarea";

const TextareaExample = () => {
  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <div className="p-4 w-full max-w-sm">
        <Textarea placeholder="${placeholder}"${isDisabled}${isFilled} />
      </div>
    </div>
  );
};

export default TextareaExample;
`;
};

export default function TextareaLab() {
  const [placeholder, setPlaceholder] = useState("Placeholder");

  const rows = [
    { id: "default", name: "Default", icon: <Activity size={16} />, props: {} },
    {
      id: "filled",
      name: "Filled",
      props: { defaultValue: "text" },
      icon: <TextCursorInput size={16} />,
    },
    {
      id: "disabled",
      name: "Disabled",
      icon: <Ban size={16} />,
      props: { disabled: true },
    },
  ];

  return (
    <div className="p-12 space-y-10 max-w-7xl mx-auto bg-background text-foreground">
      {/* HEADER */}
      <div className="p-8 rounded-[40px] border shadow-2xl bg-card transition-all">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles size={24} className="text-primary animate-pulse" />

          <h1 className="text-3xl font-black tracking-tight italic uppercase text-primary">
            Textarea Lab
          </h1>
        </div>

        <input
          value={placeholder}
          placeholder="Edit placeholder..."
          onChange={(e) => setPlaceholder(e.target.value)}
          className="bg-transparent border-b-2 border-primary/20 focus:border-primary transition-all outline-none font-bold text-lg w-64"
        />
      </div>

      {/* MATRIX */}
      <div className="overflow-hidden rounded-[40px] border shadow-2xl bg-card">
        <div className="grid grid-cols-12 px-10 py-6 border-b font-black text-[11px] uppercase tracking-[0.25em] text-muted-foreground bg-muted/10">
          <div className="col-span-3 flex items-center gap-3">
            <Layers size={16} /> State
          </div>

          <div className="col-span-5 flex items-center gap-3 text-foreground">
            <MousePointerClick size={16} /> Preview
          </div>

          <div className="col-span-4 flex items-center gap-3 text-emerald-500">
            <Code2 size={16} /> Code
          </div>
        </div>

        <div className="divide-y divide-border">
          {rows.map((row) => {
            const codeSnippet = getFullCode(row.id, placeholder);

            return (
              <div
                key={row.id}
                className="grid grid-cols-12 items-center px-10 py-10 hover:bg-muted/5 transition-colors"
              >
                <div className="col-span-3 flex items-center gap-3">
                  <span className="p-2 rounded-lg bg-primary/10 text-primary">
                    {row.icon}
                  </span>

                  <span className="font-black text-lg">{row.name}</span>
                </div>

                <div className="col-span-5 pr-12">
                  <Textarea placeholder={placeholder} {...row.props} />
                </div>

                <div className="col-span-4 relative">
                  <pre className="p-4 rounded-xl bg-slate-950 text-emerald-400 font-mono text-[10px] overflow-hidden">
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
