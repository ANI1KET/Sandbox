"use client";

import { useState } from "react";
import {
  Sparkles,
  Code2,
  Terminal,
  MousePointer2,
  Check,
  Copy,
  Home,
  Folder,
  Layout,
} from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from "@/components/ui/breadcrumb";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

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
      className="absolute top-3 right-3 z-30 p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
    >
      {copied ? (
        <Check size={14} className="text-green-400" />
      ) : (
        <Copy size={14} className="text-slate-400 hover:text-white" />
      )}
    </button>
  );
};

export default function BreadcrumbLab() {
  const codeSnippet = `import { Folder, Home } from "lucide-react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default function BreadcrumbDemo() {
  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink className="flex items-center gap-1.5">
              <Home size={14} /> Dashboard
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink className="flex items-center gap-1.5">
              <Folder size={14} /> Files
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Asset_01.png</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}`;

  return (
    <div className="p-12 space-y-10 max-w-7xl mx-auto bg-background text-foreground">
      {/* HEADER */}
      <div className="p-8 rounded-[40px] border shadow-2xl bg-card">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Sparkles size={24} className="text-primary" />
              <h1 className="text-3xl font-black italic uppercase tracking-tight">
                Breadcrumb Architect
              </h1>
            </div>
            <p className="text-muted-foreground text-sm font-medium">
              Design navigational hierarchies for complex content structures.
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted/30 border text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            <Terminal size={14} className="text-primary" /> Architecture:
            WAI-ARIA
          </div>
        </div>
      </div>

      {/* LAB GRID */}
      <div className="grid grid-cols-12 gap-8 items-stretch">
        {/* PREVIEW */}
        <div className="col-span-12 lg:col-span-5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-muted-foreground/60">
            <MousePointer2 size={14} /> Interactive Preview
          </div>
          <div className="h-87.5 rounded-4xl border bg-card flex flex-col items-center justify-center p-8 shadow-inner relative overflow-hidden group">
            <div className="space-y-10 w-full max-w-[320px] relative z-10">
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase opacity-30 tracking-widest">
                  Standard
                </p>
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink>Home</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>Library</BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              </div>

              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase opacity-30 tracking-widest">
                  Iconic
                </p>
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink className="flex items-center gap-1.5">
                        <Home size={14} /> Dashboard
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbLink className="flex items-center gap-1.5">
                        <Folder size={14} /> Files
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>Asset_01.png</BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              </div>

              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase opacity-30 tracking-widest">
                  Collapsed
                </p>
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink>Root</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbEllipsis />
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>Active</BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              </div>
            </div>

            <Layout className="absolute -bottom-10 -left-10 w-48 h-48 opacity-[0.02] text-primary rotate-12" />
          </div>
        </div>

        {/* CODE */}
        <div className="col-span-12 lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-emerald-500/80">
            <Code2 size={14} /> Source Logic
          </div>
          <div className="relative h-87.5 rounded-4xl border border-white/10 bg-slate-950 shadow-2xl overflow-hidden">
            <ScrollArea className="h-full w-full">
              <pre className="p-8 text-emerald-400 font-mono text-[11px] leading-relaxed">
                <code>{codeSnippet}</code>
              </pre>
              <ScrollBar orientation="vertical" />
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
            <CopyButton text={codeSnippet} />
          </div>
        </div>
      </div>
    </div>
  );
}
