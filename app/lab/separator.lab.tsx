"use client";

import { useState } from "react";
import { Terminal, Copy, Check, Sparkles, Layout } from "lucide-react";

import { Separator } from "@/components/ui/separator";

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
      className="p-2 rounded-lg bg-white/5 border border-white/10 transition-all hover:bg-white/10"
    >
      {copied ? (
        <Check size={14} className="text-emerald-500" />
      ) : (
        <Copy size={14} className="text-slate-400" />
      )}
    </button>
  );
};

export default function SeparatorLab() {
  const codeSnippet = `import { Separator } from "@/components/ui/separator";

export default function SeparatorDemo() {
  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <div>
        <div className="space-y-1">
          <h4 className="text-sm font-medium leading-none">Radix UI</h4>
          <p className="text-sm text-muted-foreground italic">
            An open-source library.
          </p>
        </div>
        <Separator className="my-4" />
        <div className="flex h-5 items-center space-x-4 text-sm">
          <div>Blog</div>
          <Separator orientation="vertical" />
          <div>Docs</div>
          <Separator orientation="vertical" />
          <div>Source</div>
        </div>
      </div>
    </div>
  );
}`;

  return (
    <div className="min-h-screen bg-background p-12 space-y-8 max-w-6xl mx-auto">
      <div className="space-y-3 border-b pb-8">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-black italic tracking-tighter uppercase flex items-center gap-3">
            <Layout size={32} className="text-primary" /> Separator Lab
          </h1>

          <div className="flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary rounded-full text-[10px] font-black uppercase tracking-widest border border-primary/20">
            <Sparkles size={12} /> New York Style
          </div>
        </div>

        <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.3em]">
          Layout & Content Boundaries
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="p-10 border rounded-[40px] bg-card shadow-sm space-y-12">
          <div className="space-y-8">
            {/* Horizontal Audit */}
            <div className="p-8 border rounded-3xl space-y-4">
              <span className="text-[10px] font-black uppercase opacity-40">
                Horizontal Orientation
              </span>

              <div className="space-y-1">
                <h3 className="font-bold">Project Architecture</h3>

                <p className="text-sm text-muted-foreground italic">
                  Vercel Deployment Pipeline
                </p>
              </div>

              <Separator />

              <p className="text-xs text-muted-foreground leading-relaxed">
                This horizontal separator divides header metadata from the
                primary body content using a 1px solid border variable.
              </p>
            </div>

            {/* Vertical Audit */}
            <div className="p-8 border rounded-3xl space-y-4">
              <span className="text-[10px] font-black uppercase opacity-40">
                Vertical Orientation
              </span>
              <div className="flex h-12 items-center justify-center space-x-8 text-xs font-black uppercase tracking-widest">
                <span className="text-primary">Dashboard</span>

                <Separator orientation="vertical" />

                <span className="text-muted-foreground">Analytics</span>

                <Separator orientation="vertical" />

                <span className="text-muted-foreground">Settings</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="rounded-[32px] bg-slate-950 border border-white/10 shadow-2xl flex-1 flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/5">
              <span className="flex items-center gap-2 text-[10px] font-bold text-emerald-500 uppercase tracking-widest">
                <Terminal size={14} /> React Output
              </span>

              <CopyButton text={codeSnippet} />
            </div>

            <pre className="p-8 text-emerald-400 font-mono text-[11px] leading-relaxed flex-1">
              <code>{codeSnippet}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
