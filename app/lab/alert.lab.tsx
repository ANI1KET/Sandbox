"use client";

import {
  Eye,
  Type,
  EyeOff,
  Layout,
  Activity,
  Sparkles,
  Terminal,
  ShieldCheck,
  MessageSquare,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import {
  Alert,
  AlertBadge,
  AlertTitle,
  AlertContentRow,
  AlertDescription,
} from "@/components/ui/alert";

const AlertLab = () => {
  const [description, setDescription] = useState(
    "Action required for protocol 7"
  );
  const [showBadge, setShowBadge] = useState(true);
  const [title, setTitle] = useState("System Notification");

  const containerRef = useRef<HTMLDivElement>(null);
  const [isResizing, setIsResizing] = useState(false);
  const [previewWidth, setPreviewWidth] = useState(400);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing || !containerRef.current) return;

      const containerLeft = containerRef.current.getBoundingClientRect().left;
      const newWidth = e.clientX - containerLeft;

      if (newWidth > 200 && newWidth < 700) {
        setPreviewWidth(newWidth);
      }
    };

    const handleMouseUp = () => setIsResizing(false);

    if (isResizing) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isResizing]);

  const variants = [
    { id: "default", name: "Default", token: "slate" },
    { id: "success", name: "Success", token: "emerald" },
    { id: "warning", name: "Warning", token: "amber" },
    { id: "destructive", name: "Destructive", token: "rose" },
    { id: "info", name: "Information", token: "blue" },
  ] as const;

  return (
    <div className="min-w-300  p-12 space-y-10 mx-auto">
      {/* --- CONTROL PANEL HEADER --- */}
      <div
        className={cn(
          "p-8 rounded-[40px] border shadow-2xl transition-all duration-500"
        )}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-6 w-full md:w-2/3">
            <div className="flex items-center gap-3">
              <Sparkles size={24} className="text-blue-500 animate-pulse" />
              <h1 className="text-3xl font-black tracking-tighter italic">
                ALERT LAB v2.0
              </h1>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="relative">
                <Type
                  size={14}
                  className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="pl-6 pr-4 py-2 bg-transparent border-b border-slate-700/50 focus:border-blue-500 transition-all outline-none font-bold text-sm w-full"
                  placeholder="Edit Title..."
                />
              </div>
              <div className="relative">
                <MessageSquare
                  size={14}
                  className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-500"
                />
                <input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="pl-6 pr-4 py-2 bg-transparent border-b border-slate-700/50 focus:border-blue-500 transition-all outline-none text-sm w-full"
                  placeholder="Edit Description..."
                />
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowBadge(!showBadge)}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-2xl border font-bold transition-all active:scale-95 whitespace-nowrap",
              showBadge
                ? "bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20"
                : "bg-slate-800 border-slate-700 text-slate-400"
            )}
          >
            {showBadge ? <Eye size={18} /> : <EyeOff size={18} />}
            Toggle Badge
          </button>
        </div>
      </div>

      {/* --- VARIANT AUDIT TABLE --- */}
      <div
        className={cn(
          "rounded-[40px] border shadow-2xl overflow-hidden transition-all duration-500"
        )}
      >
        <div
          className={cn(
            "grid grid-cols-12 px-10 py-4 border-b font-black text-[10px] uppercase tracking-[0.2em]"
          )}
        >
          <div className="col-span-4 flex items-center gap-3">
            <Layout size={12} /> Variant Specs
          </div>
          <div className="col-span-8 flex items-center gap-3">
            <Activity size={12} /> Live Preview
          </div>
        </div>

        <div className="divide-y divide-white/5 dark:divide-slate-800">
          {variants.map((v) => (
            <div
              key={v.id}
              className="grid grid-cols-12 items-center px-10 py-10 transition-colors hover:bg-blue-500/2"
            >
              <div className="col-span-4 space-y-1">
                <h3 className={cn("text-lg font-black capitalize")}>
                  {v.name}
                </h3>
                <p className="text-[10px] font-mono text-slate-500 uppercase">
                  var(--{v.token}-600)
                </p>
              </div>

              <div
                ref={containerRef}
                className="relative group flex-none"
                style={{ width: `${previewWidth}px` }}
              >
                <Alert variant={v.id as any}>
                  <AlertTitle>{title}</AlertTitle>
                  <AlertContentRow>
                    <AlertDescription>{description}</AlertDescription>
                    {showBadge && (
                      <AlertBadge variant={v.id as any}>Badge</AlertBadge>
                    )}
                  </AlertContentRow>
                </Alert>

                <div
                  onMouseDown={() => setIsResizing(true)}
                  className={cn(
                    "absolute -right-1 top-0 h-full w-2 cursor-col-resize transition-all"
                  )}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-8 rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- FOOTER TECH SPECS --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className={cn("p-8 rounded-4xl border")}>
          <div className="flex items-center gap-3 mb-6">
            <Terminal size={18} className="text-blue-500" />
            <h2 className="text-sm font-black uppercase tracking-widest">
              Layout Tokens
            </h2>
          </div>
          <div className="space-y-3 font-mono text-xs text-slate-500">
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span>Accent Border</span>
              <span className="text-slate-200">4px Left-Solid</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-2">
              <span>Internal Gap</span>
              <span className="text-slate-200">12px (Row Flex)</span>
            </div>
          </div>
        </div>

        <div className={cn("p-8 rounded-4xl border")}>
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck size={18} className="text-green-500" />
            <h2 className="text-sm font-black uppercase tracking-widest">
              Visual Audit
            </h2>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed italic">
            "Icons are locked to the Title baseline. Description and Badges
            maintain consistent X-axis alignment across all viewport scales."
          </p>
        </div>
      </div>
    </div>
  );
};

export default AlertLab;
