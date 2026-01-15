"use client";

import {
  Type,
  Copy,
  Code2,
  Check,
  Layers,
  Activity,
  Terminal,
  Sparkles,
  ShieldCheck,
  MousePointerClick,
  Layout,
  Maximize2,
  Settings,
  Menu,
  Plus,
  Home,
  LogOut,
  Zap,
  Search,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetTitle,
  SheetHeader,
  SheetFooter,
  SheetPortal,
  SheetOverlay,
  SheetContent,
  SheetTrigger,
  SheetDescription,
} from "@/components/ui/sheet";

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

const SheetLab = () => {
  const [activeSide, setActiveSide] = useState<
    "left" | "right" | "bottom" | "top"
  >("right");
  const [appTitle, setAppTitle] = useState("Explore");

  const variants = [
    {
      id: "adaptive",
      name: "Adaptive Menu",
      description: "Multi-level navigation system.",
      portal: false,
      width: (side: string) =>
        side === "top" || side === "bottom" ? "h-auto" : "sm:max-w-md",
      icon: <Menu size={16} />,
    },
    {
      id: "hub",
      name: "Action Hub",
      description: "Portal-based quick actions.",
      portal: true,
      width: (side: string) =>
        side === "top" || side === "bottom" ? "h-auto" : "w-full sm:max-w-lg",
      icon: <Zap size={16} />,
    },
    {
      id: "dock",
      name: "System Dock",
      description: "Deep integrated settings drawer.",
      portal: true,
      width: (side: string) =>
        side === "top" || side === "bottom" ? "h-[60vh]" : "w-[400px]",
      icon: <Settings size={16} />,
    },
  ] as const;

  const getSheetCode = (
    variantId: string,
    side: string,
    title: string,
    isPortal: boolean
  ) => {
    return `"use client";
import { Sheet, SheetContent, ${
      isPortal ? "SheetPortal, SheetOverlay, " : ""
    }SheetFooter, SheetClose } from "@/components/ui/sheet";

export const MySheet = () => (
  <Sheet>
    <SheetTrigger>Open</SheetTrigger>
    ${
      isPortal
        ? `<SheetPortal>\n      <SheetOverlay className="backdrop-blur-sm" />`
        : ""
    }
    <SheetContent side="${side}">
      <SheetHeader>
        <SheetTitle>${title}</SheetTitle>
      </SheetHeader>
      
      {/* Content Area */}

      <SheetFooter>
        <SheetClose asChild><Button>Close</Button></SheetClose>
      </SheetFooter>
    </SheetContent>
    ${isPortal ? `</SheetPortal>` : ""}
  </Sheet>
);`;
  };

  return (
    <div className="min-w-300 p-12 space-y-10 max-w-7xl mx-auto bg-background text-foreground">
      {/* --- HEADER --- */}
      <div className="p-8 rounded-[40px] border shadow-2xl bg-card transition-all">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Sparkles size={24} className="text-primary animate-pulse" />
              <h1 className="text-3xl font-black tracking-tight italic uppercase">
                Sheet Architecture Lab
              </h1>
            </div>
            <div className="relative group w-full max-w-sm">
              <Type
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                value={appTitle}
                onChange={(e) => setAppTitle(e.target.value)}
                className="pl-10 pr-4 py-2 bg-transparent border-b-2 border-primary/20 focus:border-primary transition-all outline-none font-bold text-lg w-full"
              />
            </div>
          </div>

          <div className="flex p-1.5 rounded-2xl border bg-muted/30">
            {(["left", "right", "bottom", "top"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setActiveSide(s)}
                className={cn(
                  "px-5 py-2.5 rounded-xl text-[11px] font-black uppercase transition-all",
                  activeSide === s
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* --- AUDIT MATRIX --- */}
      <div className="overflow-hidden rounded-[40px] border shadow-2xl bg-card">
        <div className="grid grid-cols-12 px-10 py-6 border-b font-black text-[11px] uppercase tracking-[0.25em] text-muted-foreground bg-muted/10">
          <div className="col-span-2 flex items-center gap-3">
            <Layers size={16} /> Metadata
          </div>
          <div className="col-span-2 flex items-center gap-3 text-foreground">
            <Activity size={16} /> Preview
          </div>
          <div className="col-span-2 flex items-center gap-3 text-blue-500">
            <MousePointerClick size={16} /> Anchor
          </div>
          <div className="col-span-2 flex items-center gap-3 text-destructive">
            <Maximize2 size={16} /> Architecture
          </div>
          <div className="col-span-4 flex items-center gap-3 text-emerald-500">
            <Code2 size={16} /> Component Code
          </div>
        </div>

        <div className="divide-y divide-border">
          {variants.map((v) => {
            const codeSnippet = getSheetCode(
              v.id,
              activeSide,
              appTitle,
              v.portal
            );
            const currentSizeClass = v.width(activeSide);

            return (
              <div
                key={v.id}
                className="grid grid-cols-12 items-center px-10 py-10 hover:bg-muted/5 transition-colors group"
              >
                {/* METADATA */}
                <div className="col-span-2 space-y-1">
                  <h3 className="text-lg font-black">{v.name}</h3>
                  <div className="flex flex-col text-[10px] uppercase text-muted-foreground font-bold">
                    <span>Z-Index: {v.portal ? "Fixed" : "Relative"}</span>
                    <span>Portal: {v.portal ? "YES" : "NO"}</span>
                  </div>
                </div>

                {/* PREVIEW WITH ADVANCED CONTENT */}
                <div className="col-span-2">
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 font-bold uppercase tracking-tighter"
                      >
                        {v.icon} Open {activeSide}
                      </Button>
                    </SheetTrigger>

                    <SheetPortal>
                      <SheetOverlay className="bg-black/40 backdrop-blur-sm transition-all" />
                      <SheetContent
                        side={activeSide}
                        className={cn("flex flex-col h-full", currentSizeClass)}
                      >
                        <SheetHeader className="border-b pb-4">
                          <SheetTitle className="flex items-center gap-2">
                            <Home className="h-5 w-5 text-primary" /> {appTitle}{" "}
                            {v.name}
                          </SheetTitle>
                          <SheetDescription>{v.description}</SheetDescription>
                        </SheetHeader>

                        {/* ADVANCED INNER CONTENT */}
                        <div className="flex-1 overflow-y-auto py-6 space-y-4">
                          {v.id === "adaptive" && (
                            <div className="space-y-2">
                              {["Rentals", "Services", "Pro Help"].map(
                                (item) => (
                                  <button
                                    key={item}
                                    className="w-full flex items-center justify-between p-4 rounded-xl border bg-card hover:bg-secondary transition-all group/item"
                                  >
                                    <span className="font-bold">{item}</span>
                                    <ChevronRight
                                      size={16}
                                      className="group-hover/item:translate-x-1 transition-transform"
                                    />
                                  </button>
                                )
                              )}
                            </div>
                          )}
                          {v.id === "hub" && (
                            <div className="grid grid-cols-2 gap-3">
                              {[
                                { n: "Post", c: "bg-blue-500", i: <Plus /> },
                                {
                                  n: "Search",
                                  c: "bg-orange-500",
                                  i: <Search />,
                                },
                              ].map((act) => (
                                <div
                                  key={act.n}
                                  className="p-6 rounded-2xl bg-secondary/30 flex flex-col items-center gap-2"
                                >
                                  <div
                                    className={cn(
                                      "p-2 rounded-lg text-white",
                                      act.c
                                    )}
                                  >
                                    {act.i}
                                  </div>
                                  <span className="text-[10px] font-black uppercase">
                                    {act.n}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                          {v.id === "dock" && (
                            <div className="space-y-4">
                              <div className="flex items-center justify-between p-4 bg-primary/5 rounded-xl border border-primary/20">
                                <div className="flex gap-3">
                                  <ShieldCheck className="text-primary" />
                                  <span className="font-bold">
                                    System Integrity
                                  </span>
                                </div>
                                <div className="h-4 w-8 bg-primary rounded-full" />
                              </div>
                            </div>
                          )}
                        </div>

                        {/* ADVANCED FOOTER WITH SHEETCLOSE */}
                        <SheetFooter className="border-t pt-4 flex flex-col gap-3 sm:flex-col">
                          <div className="flex items-center gap-3 px-1 mb-2">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black italic">
                              JD
                            </div>
                            <div className="text-left leading-tight">
                              <p className="text-sm font-black">John Doe</p>
                              <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
                                Administrator
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <SheetClose asChild>
                              <Button
                                variant="destructive"
                                className="flex-1 gap-2"
                              >
                                <LogOut size={16} /> Exit
                              </Button>
                            </SheetClose>
                            <Button variant="secondary" size="lg">
                              <Settings size={18} />
                            </Button>
                          </div>
                        </SheetFooter>
                      </SheetContent>
                    </SheetPortal>
                  </Sheet>
                </div>

                {/* ANCHOR STATUS */}
                <div className="col-span-2">
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase text-blue-500 bg-blue-500/5 px-3 py-1 rounded-full w-fit">
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
                    {activeSide}
                  </div>
                </div>

                {/* ARCHITECTURE INFO */}
                <div className="col-span-2">
                  <div className="flex flex-col gap-1">
                    <span
                      className={cn(
                        "text-[10px] font-black px-2 py-0.5 rounded w-fit",
                        v.portal
                          ? "bg-emerald-500/10 text-emerald-500"
                          : "bg-slate-500/10 text-slate-500"
                      )}
                    >
                      {v.portal ? "PORTAL_SYNCED" : "DOM_NATIVE"}
                    </span>
                    <span className="text-[9px] text-muted-foreground font-mono">
                      Overflow: {v.portal ? "Hidden" : "Inherit"}
                    </span>
                  </div>
                </div>

                {/* LIVE CODE GENERATION */}
                <div className="col-span-4 pl-4">
                  <div className="relative overflow-hidden rounded-xl border border-white/5 shadow-inner group/code">
                    <pre className="p-4 bg-slate-950 text-emerald-400 font-mono text-[9px] leading-relaxed">
                      <code>{codeSnippet}</code>
                    </pre>
                    <CopyButton text={codeSnippet} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* --- VALIDATION FOOTER --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 rounded-4xl border bg-card flex items-start gap-4 hover:border-primary/50 transition-colors">
          <Terminal className="text-blue-500 mt-1" size={20} />
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-1">
              Architecture
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Global <code>activeSide</code> state maps directly to the{" "}
              <code>side</code> prop of each variant content.
            </p>
          </div>
        </div>
        <div className="p-8 rounded-4xl border bg-card flex items-start gap-4 hover:border-primary/50 transition-colors">
          <Layout className="text-purple-500 mt-1" size={20} />
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-1">
              Exit Logic
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Demonstrates <code>SheetClose</code> usage within a persistent{" "}
              <code>SheetFooter</code> component.
            </p>
          </div>
        </div>
        <div className="p-8 rounded-4xl border bg-card flex items-start gap-4 hover:border-primary/50 transition-colors">
          <ShieldCheck className="text-emerald-500 mt-1" size={20} />
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-1">
              Accessibility
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Dynamic <code>SheetTitle</code> and <code>SheetDescription</code>{" "}
              update reactively for screen readers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SheetLab;
