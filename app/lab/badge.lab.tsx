"use client";

import { useState } from "react";
import { Box, Cpu, Hash, Copy, Check, CircleDot } from "lucide-react";

import { cn } from "@/lib/utils";

import { Badge } from "@/components/ui/badge";

// --- SHARED COPY COMPONENT ---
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

const BadgeLab = () => {
  const variants = ["default", "secondary", "outline", "destructive"] as const;

  // State for the navigation bars
  const [roundedActive, setRoundedActive] =
    useState<(typeof variants)[number]>("default");
  const [pillActive, setPillActive] =
    useState<(typeof variants)[number]>("default");

  const getCode = (variant: string, shape: string) => {
    return `"use client";

import { Badge } from "@/components/ui/badge";

const BadgeLab = () => {
  return (
    <div className="h-screen w-screen flex items-center justify-center">
      <Badge shape="${shape}" variant="${variant}">
        ${variant.charAt(0).toUpperCase() + variant.slice(1)}
      </Badge>
    </div>
  );
};
export default BadgeLab;
`;
  };

  return (
    <div className="max-w-6xl p-12 space-y-10 mx-auto">
      {/* --- HEADER --- */}
      <div className="p-8 rounded-[40px] border shadow-2xl transition-all duration-500 bg-card">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-black italic tracking-tight flex items-center gap-3">
            <Cpu className="text-blue-500" /> Component Schema Audit
          </h1>
          <p className="text-slate-500 font-medium text-sm">
            Validating Semantic Shape Logic: [Rounded] vs [Pill]
          </p>
        </div>
      </div>

      {/* --- MAIN AUDIT GRID --- */}
      <div className="space-y-20">
        {/* ROUNDED SECTION */}
        <div className="grid grid-cols-12 gap-10 items-start">
          <div className="col-span-12 lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 px-4 py-2 border rounded-xl w-fit shadow-sm bg-card">
              <Box size={14} className="text-blue-500" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                Shape: Rounded
              </span>
            </div>
            <div className="p-8 rounded-[40px] border shadow-xl space-y-5 bg-card">
              {variants.map((v) => (
                <div
                  key={`rounded-${v}`}
                  className="flex items-center justify-between border-b pb-4 last:border-0 border-slate-100 dark:border-white/5"
                >
                  <code className="text-slate-500 font-mono italic">
                    variant="{v}"
                  </code>
                  <Badge variant={v} shape="rounded" className="">
                    {v.charAt(0).toUpperCase() + v.slice(1)}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Implementation with Nav Bar */}
          <div className="col-span-12 lg:col-span-6">
            <div className="space-y-4">
              {/* VARIANT NAVIGATION BAR */}
              <div className="flex p-1 bg-slate-100 dark:bg-white/5 rounded-xl border w-full justify-between">
                {variants.map((v) => (
                  <button
                    key={v}
                    onClick={() => setRoundedActive(v)}
                    className={cn(
                      "px-4 py-2 text-[10px] font-black uppercase tracking-tighter rounded-lg transition-all flex-1",
                      roundedActive === v
                        ? "bg-white dark:bg-slate-800 shadow-sm text-blue-500 border border-black/5"
                        : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    )}
                  >
                    {v}
                  </button>
                ))}
              </div>

              <div className="relative group overflow-hidden rounded-3xl border border-white/5 shadow-2xl">
                <pre className="p-6 bg-slate-950 text-emerald-400 font-mono text-xs leading-relaxed min-h-40">
                  <code className="whitespace-pre">
                    {getCode(roundedActive, "rounded")}
                  </code>
                </pre>
                <CopyButton text={getCode(roundedActive, "rounded")} />
              </div>
            </div>
          </div>
        </div>

        {/* PILL SECTION */}
        <div className="grid grid-cols-12 gap-10 items-start">
          <div className="col-span-12 lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 px-4 py-2 border rounded-xl w-fit shadow-sm bg-card">
              <CircleDot size={14} className="text-blue-500" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                Shape: Pill
              </span>
            </div>
            <div className="p-8 rounded-[40px] border shadow-xl space-y-5 bg-card">
              {variants.map((v) => (
                <div
                  key={`pill-${v}`}
                  className="flex items-center justify-between border-b pb-4 last:border-0 border-slate-100 dark:border-white/5"
                >
                  <code className="text-[10px] text-slate-500 font-mono italic">
                    variant="{v}"
                  </code>
                  <Badge variant={v} shape="pill">
                    {v.charAt(0).toUpperCase() + v.slice(1)}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Implementation with Nav Bar */}
          <div className="col-span-12 lg:col-span-6">
            <div className="space-y-4">
              {/* VARIANT NAVIGATION BAR */}
              <div className="flex p-1 bg-slate-100 dark:bg-white/5 rounded-xl border w-full justify-between">
                {variants.map((v) => (
                  <button
                    key={v}
                    onClick={() => setPillActive(v)}
                    className={cn(
                      "px-4 py-2 text-[10px] font-black uppercase tracking-tighter rounded-lg transition-all flex-1",
                      pillActive === v
                        ? "bg-white dark:bg-slate-800 shadow-sm text-blue-500 border border-black/5"
                        : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    )}
                  >
                    {v}
                  </button>
                ))}
              </div>

              <div className="relative group overflow-hidden rounded-3xl border border-white/5 shadow-2xl">
                <pre className="p-6 bg-slate-950 text-emerald-400 font-mono text-xs leading-relaxed min-h-40">
                  <code className="whitespace-pre">
                    {getCode(pillActive, "pill")}
                  </code>
                </pre>
                <CopyButton text={getCode(pillActive, "pill")} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- DIMENSION SPECS --- */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { label: "Width", val: "52px", icon: <Hash size={12} /> },
          { label: "Height", val: "20px", icon: <Hash size={12} /> },
          { label: "Radius (R)", val: "6px", icon: <Box size={12} /> },
          { label: "Radius (P)", val: "Full", icon: <CircleDot size={12} /> },
        ].map((spec) => (
          <div
            key={spec.label}
            className="p-6 rounded-3xl border bg-card transition-all hover:border-blue-500/50 group"
          >
            <div className="flex items-center gap-2 text-blue-500 mb-2">
              {spec.icon}
              <span className="text-[10px] font-black uppercase tracking-widest opacity-70 group-hover:opacity-100">
                {spec.label}
              </span>
            </div>
            <div className="text-xl font-bold font-mono tracking-tighter">
              {spec.val}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BadgeLab;
