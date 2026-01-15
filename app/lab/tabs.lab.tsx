"use client";

import {
  Sparkles,
  Layers,
  MousePointer2,
  Code2,
  Terminal,
  Ban,
  Check,
  Copy,
  Layout,
} from "lucide-react";
import { useState } from "react";

import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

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
      className="absolute top-3 right-3 z-30 p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all group/btn"
    >
      {copied ? (
        <Check size={14} className="text-green-400" />
      ) : (
        <Copy size={14} className="text-slate-400 group-hover/btn:text-white" />
      )}
    </button>
  );
};

const TabsLab = () => {
  const [activeTab, setActiveTab] = useState("account");

  const tabsCode = `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function TabsDemo() {
  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <Tabs defaultValue="account" className="w-[400px]">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          Manage your account settings here.
        </TabsContent>
        <TabsContent value="password">Change your password here.</TabsContent>
      </Tabs>
    </div>
  );
}`;

  return (
    <div className="p-12 space-y-10 max-w-7xl mx-auto bg-background text-foreground">
      {/* --- HEADER --- */}
      <div className="p-8 rounded-[40px] border shadow-2xl bg-card">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Sparkles size={24} className="text-primary" />
              <h1 className="text-3xl font-black italic uppercase tracking-tight">
                Tabs Architect
              </h1>
            </div>
            <p className="text-muted-foreground text-sm font-medium">
              Navigation-based component for organizing content into logical
              views.
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted/30 border text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            <Terminal size={14} className="text-primary" /> Layout: Flexible
          </div>
        </div>
      </div>

      {/* --- MAIN INTERFACE --- */}
      <div className="grid grid-cols-12 gap-8 items-stretch">
        {/* INTERACTIVE PREVIEW */}
        <div className="col-span-12 lg:col-span-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-muted-foreground/60">
            <MousePointer2 size={14} /> Interactive Stage
          </div>
          <div className="h-[400px] rounded-[32px] border bg-card flex flex-col items-center justify-center p-12 shadow-inner relative group overflow-hidden">
            <Tabs
              defaultValue="account"
              className="w-full max-w-[400px]"
              onValueChange={setActiveTab}
            >
              <TabsList className="w-full bg-slate-100 dark:bg-slate-900 rounded-xl p-1.5 h-12">
                <TabsTrigger value="account" className="flex-1 rounded-lg">
                  Account
                </TabsTrigger>
                <TabsTrigger value="password" className="flex-1 rounded-lg">
                  Password
                </TabsTrigger>
                <TabsTrigger value="team" className="flex-1 rounded-lg">
                  Team
                </TabsTrigger>
                <TabsTrigger
                  value="plan"
                  disabled
                  className="flex-1 rounded-lg"
                >
                  Plan
                </TabsTrigger>
              </TabsList>

              <div className="mt-8 p-6 border rounded-[24px] bg-muted/20 min-h-[140px] flex items-center justify-center text-center">
                <TabsContent value="account" className="mt-0">
                  <p className="text-sm font-bold uppercase tracking-tighter">
                    Account Profile View
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Manage your public information.
                  </p>
                </TabsContent>
                <TabsContent value="password" className="mt-0">
                  <p className="text-sm font-bold uppercase tracking-tighter">
                    Security Settings
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Keep your account protected.
                  </p>
                </TabsContent>
                <TabsContent value="team" className="mt-0">
                  <p className="text-sm font-bold uppercase tracking-tighter">
                    Team Management
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Invite and manage collaborators.
                  </p>
                </TabsContent>
              </div>
            </Tabs>

            {/* Background Accent */}
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
          </div>
        </div>

        {/* CODE OUTPUT */}
        <div className="col-span-12 lg:col-span-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-emerald-500/80">
            <Code2 size={14} /> Source Implementation
          </div>
          <div className="relative h-[400px] rounded-[32px] border border-white/10 bg-slate-950 shadow-2xl overflow-hidden group/code">
            <ScrollArea className="h-full w-full">
              <pre className="p-8 text-emerald-400 font-mono text-[11px] leading-relaxed">
                <code>{tabsCode}</code>
              </pre>
              <ScrollBar orientation="vertical" />
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
            <CopyButton text={tabsCode} />
          </div>
        </div>
      </div>

      {/* --- ATTRIBUTES GRID --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-[28px] border bg-card/50 flex flex-col gap-3">
          <Layout className="text-primary" size={20} />
          <h4 className="text-xs font-black uppercase tracking-widest">
            Selected State
          </h4>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            The active tab uses a high-contrast background to denote the current
            focus area.
          </p>
        </div>
        <div className="p-6 rounded-[28px] border bg-card/50 flex flex-col gap-3">
          <Ban className="text-red-500" size={20} />
          <h4 className="text-xs font-black uppercase tracking-widest">
            Disabled Items
          </h4>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Tabs with the <code>disabled</code> prop are rendered with reduced
            opacity and no pointer events.
          </p>
        </div>
        <div className="p-6 rounded-[28px] border bg-card/50 flex flex-col gap-3">
          <Layers className="text-purple-500" size={20} />
          <h4 className="text-xs font-black uppercase tracking-widest">
            WAI-ARIA Pattern
          </h4>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Standard <code>tablist</code>, <code>tab</code>, and{" "}
            <code>tabpanel</code> roles are applied for full accessibility.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TabsLab;
