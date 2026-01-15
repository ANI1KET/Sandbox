"use client";

import {
  Copy,
  Check,
  Code2,
  Search,
  Activity,
  Terminal,
  Sparkles,
} from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

import Combobox from "@/components/ui/combobox";

// DATA DEFINED AT PLAYGROUND LEVEL
const FRAMEWORKS = [
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
  { value: "nuxt.js", label: "Nuxt.js" },
  { value: "next.js", label: "Next.js" },
  { value: "sveltekit", label: "SvelteKit" },
];

// REUSABLE COPY BUTTON COMPONENT
const CopyButton = ({ text }: { text: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-widest transition-all border",
        copied
          ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
          : "bg-white/5 text-slate-400 border-white/10 hover:bg-white/10 hover:text-white"
      )}
    >
      {copied ? (
        <>
          <Check size={12} /> Copied
        </>
      ) : (
        <>
          <Copy size={12} /> Copy Code
        </>
      )}
    </button>
  );
};

export default function ComboboxLab() {
  const [selected, setSelected] = useState("");

  // This is the string actually displayed in the UI (shows live state)
  const displaySnippet = `"use client";

import { useState } from "react";

import Combobox from "@/components/ui/combobox";

const DATA = [
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
  { value: "nuxt.js", label: "Nuxt.js" },
  { value: "next.js", label: "Next.js" },
  { value: "sveltekit", label: "SvelteKit" },
];

export default function Example() {
  const [val, setVal] = useState("");

  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <Combobox
        value={val}
        options={DATA}
        onValueChange={setVal}
        placeholder="Pick a framework..."
        className="w-[300px]"
      />
    </div>
  );
}`;

  // This is the "clean" string copied to clipboard
  const cleanSnippet = displaySnippet.replace(
    `useState("${selected}")`,
    `useState("")`
  );

  return (
    <div className="min-h-screen bg-background p-12 space-y-8 max-w-6xl mx-auto">
      {/* HEADER SECTION */}
      <div className="space-y-3 border-b pb-8">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-black italic tracking-tighter uppercase flex items-center gap-3 text-foreground">
            <Search size={32} className="text-primary" /> Combobox Lab
          </h1>

          <div className="flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary rounded-full text-[10px] font-black uppercase tracking-widest border border-primary/20">
            <Sparkles size={12} /> New York Style
          </div>
        </div>

        <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.3em]">
          Generic Data Injection & Controlled State
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* INTERACTIVE SIDE */}
        <div className="p-10 border rounded-[40px] shadow-sm space-y-8 transition-all hover:shadow-md">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary">
            <Activity size={14} /> Interactive Preview
          </div>

          <Combobox
            value={selected}
            options={FRAMEWORKS}
            onValueChange={setSelected}
            placeholder="Pick a framework..."
          />

          <div className="pt-6 border-t border-border/50">
            <div className="flex items-center justify-between bg-muted/30 p-4 rounded-2xl border border-dashed">
              <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-tight">
                Current Value
              </span>

              <span className="text-primary text-sm font-mono font-black">
                {selected ? `"${selected}"` : "null"}
              </span>
            </div>
          </div>
        </div>

        {/* CODE OUTPUT SIDE */}
        <div className="flex flex-col gap-6">
          <div className="group rounded-[32px] bg-slate-950 border border-white/10 shadow-2xl relative overflow-hidden flex-1 flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/5">
              <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-500 uppercase tracking-widest">
                <Terminal size={14} /> Implementation
              </div>
              <CopyButton text={cleanSnippet} />
            </div>

            <pre className="p-8 text-emerald-400 font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre scrollbar-thin scrollbar-thumb-white/10">
              <code>{displaySnippet}</code>
            </pre>
          </div>

          <div className="p-8 border rounded-[32px] bg-card/50 backdrop-blur-sm space-y-3">
            <div className="flex items-center gap-2 text-[10px] font-bold text-blue-500 uppercase tracking-widest">
              <Code2 size={14} /> Architecture Note
            </div>

            <p className="text-[11px] text-muted-foreground leading-relaxed">
              The dropdown width is synchronized to the trigger button using the{" "}
              <code className="text-foreground font-bold italic bg-muted px-1 rounded">
                --radix-popover-trigger-width
              </code>{" "}
              CSS variable. This ensures alignment regardless of parent
              container fluidity or fixed button sizes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
