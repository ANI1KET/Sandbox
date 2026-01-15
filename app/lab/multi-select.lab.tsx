"use client";

import {
  Copy,
  Code2,
  Check,
  Activity,
  Terminal,
  Sparkles,
  PlusCircle,
  MinusCircle,
  PanelTopOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { MultiSelect } from "@/components/ui/multi-select";

// DATA DEFINED AT PLAYGROUND LEVEL
const TECHNOLOGIES = [
  { value: "react", label: "React" },
  { value: "nextjs", label: "Next.js" },
  { value: "tailwindcss", label: "Tailwind CSS" },
  { value: "typescript", label: "TypeScript" },
  { value: "nodejs", label: "Node.js" },
  { value: "express", label: "Express.js" },
  { value: "mongodb", label: "MongoDB" },
  { value: "prisma", label: "Prisma" },
  { value: "graphql", label: "GraphQL" },
  { value: "svelte", label: "Svelte" },
  { value: "vue", label: "Vue.js" },
  { value: "angular", label: "Angular" },
  { value: "docker", label: "Docker" },
  { value: "kubernetes", label: "Kubernetes" },
  { value: "aws", label: "AWS" },
  { value: "firebase", label: "Firebase" },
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

export default function MultiSelectLab() {
  const [maxBadges, setMaxBadges] = useState<number>(3);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const displaySnippet = `"use client";

import { useState } from "react";
import { MultiSelect } from "@/components/ui/multi-select";

const DATA = [
  { value: "react", label: "React" },
  { value: "nextjs", label: "Next.js" },
  { value: "tailwindcss", label: "Tailwind CSS" },
  { value: "typescript", label: "TypeScript" },
  { value: "nodejs", label: "Node.js" },
  { value: "express", label: "Express.js" },
  { value: "mongodb", label: "MongoDB" },
  { value: "prisma", label: "Prisma" },
  { value: "graphql", label: "GraphQL" },
  { value: "svelte", label: "Svelte" },
  { value: "vue", label: "Vue.js" },
  { value: "angular", label: "Angular" },
  { value: "docker", label: "Docker" },
  { value: "kubernetes", label: "Kubernetes" },
  { value: "aws", label: "AWS" },
  { value: "firebase", label: "Firebase" },
];

export default function Example() {
  const [selected, setSelected] = useState<string[]>(${JSON.stringify(
    selectedOptions
  )});

  return (
    <div className="w-scren h-screen flex items-center justify-center">
      <div className="w-80">
        <MultiSelect
          options={DATA}
          selected={selected}
          onChange={setSelected}
          maxBadges={${maxBadges}}
          placeholder="Select technologies..."
        />
      </div>
    </div>
  );
}`;

  const cleanSnippet = displaySnippet.replace(
    `useState<string[]>(${JSON.stringify(selectedOptions)})`,
    `useState<string[]>([])`
  );

  return (
    <div className="min-h-screen bg-background p-12 space-y-8 max-w-6xl mx-auto">
      {/* HEADER SECTION */}
      <div className="space-y-3 border-b pb-8">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-black italic tracking-tighter uppercase flex items-center gap-3 text-foreground">
            <PanelTopOpen size={32} className="text-primary" /> Multi-Select Lab
          </h1>

          <div className="flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary rounded-full text-[10px] font-black uppercase tracking-widest border border-primary/20">
            <Sparkles size={12} /> New York Style
          </div>
        </div>

        <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.3em]">
          Flexible Tag Display & Controlled State
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* INTERACTIVE SIDE */}
        <div className="p-10 border rounded-[40px] shadow-sm space-y-8 transition-all hover:shadow-md bg-card">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary">
            <Activity size={14} /> Interactive Preview
          </div>

          <div className="space-y-4">
            <label className="text-xs font-black uppercase opacity-50 tracking-wider">
              Technology Stack
            </label>

            <MultiSelect
              maxBadges={maxBadges}
              options={TECHNOLOGIES}
              selected={selectedOptions}
              onChange={setSelectedOptions}
              placeholder="Select technologies..."
            />
          </div>

          {/* CONTROLS */}
          <div className="pt-6 border-t border-border/50 space-y-4">
            <Label className="text-xs font-black uppercase opacity-50 tracking-wider">
              Max Badges Displayed
            </Label>
            <div className="flex items-center gap-4">
              <MinusCircle
                size={16}
                className="text-muted-foreground cursor-pointer"
                onClick={() => setMaxBadges((prev) => Math.max(0, prev - 1))}
              />

              <Slider
                min={0}
                max={10}
                step={1}
                className="w-full"
                value={[maxBadges]}
                onValueChange={(val) => setMaxBadges(val[0])}
              />

              <PlusCircle
                size={16}
                onClick={() =>
                  setMaxBadges((prev) =>
                    Math.min(TECHNOLOGIES.length, prev + 1)
                  )
                }
                className="text-muted-foreground cursor-pointer"
              />
            </div>

            <p className="text-[10px] text-muted-foreground text-center">
              Display {maxBadges} badges, then show "+
              {selectedOptions.length > maxBadges
                ? selectedOptions.length - maxBadges
                : 0}{" "}
              more".
            </p>
          </div>

          <div className="pt-6 border-t border-border/50">
            <div className="flex items-center justify-between bg-muted/30 p-4 rounded-2xl border border-dashed">
              <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-tight">
                Current Value (Array)
              </span>

              <span className="text-primary text-sm font-mono font-black">
                {selectedOptions.length > 0
                  ? `[${selectedOptions.map((s) => `"${s}"`).join(", ")}]`
                  : "[]"}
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
              The `MultiSelect` component handles multiple selections as an
              array. The trigger dynamically adjusts its height to fit selected
              badges, with an optional `maxBadges` prop to control how many are
              shown before an "+X more" indicator appears.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
