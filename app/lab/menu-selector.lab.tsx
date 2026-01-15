"use client";

import {
  X,
  Menu,
  Code2,
  Check,
  Copy,
  Activity,
  MousePointerClick,
  ShieldCheck,
  Terminal,
  Sparkles,
} from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import MenuSelector from "@/components/ui/menu-selector";

const DYNAMIC_MENU_DATA = [
  {
    id: "dash",
    variant: "button",
    label: "Dashboard",
    icon: "LayoutDashboard",
  },
  {
    icon: "Cloud",
    id: "cloud-root",
    variant: "accordion",
    label: "Cloud Storage",
    subItems: [
      {
        icon: "Server",
        variant: "button",
        id: "network-node",
        label: "Network Servers",
      },
      {
        icon: "Database",
        variant: "button",
        id: "backup-service",
        label: "Backup Service",
      },
    ],
  },
  {
    disabled: true,
    icon: "Settings",
    label: "Settings",
    variant: "button",
    id: "settings-group",
  },
];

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

export default function SidebarLab() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeId, setActiveId] = useState<string | null>("dash");

  // Recursively render menu items for the preview
  const renderMenuItems = (data: any[]) => {
    return data.map((item) => (
      <MenuSelector
        id={item.id}
        key={item.id}
        icon={item.icon}
        label={item.label}
        activeId={activeId}
        onSelect={setActiveId}
        disabled={item.disabled}
        subItems={item.subItems}
        isCollapsed={isCollapsed}
        variant={item.subItems?.length > 0 ? "accordion" : item.variant}
      >
        {item.subItems &&
          item.subItems.length > 0 &&
          renderMenuItems(item.subItems)}
      </MenuSelector>
    ));
  };

  const fullCodeSnippet = `"use client";

import { useState } from "react";

import MenuSelector from "@/components/ui/menu-selector";

const DYNAMIC_MENU_DATA = [
  {
    id: "dash",
    variant: "button",
    label: "Dashboard",
    icon: "LayoutDashboard",
  },
  {
    icon: "Cloud",
    id: "cloud-root",
    variant: "accordion",
    label: "Cloud Storage",
    subItems: [
      {
        icon: "Server",
        variant: "button",
        id: "network-node",
        label: "Network Servers",
      },
      {
        icon: "Database",
        variant: "button",
        id: "backup-service",
        label: "Backup Service",
      },
    ],
  },
  {
    disabled: true,
    icon: "Settings",
    label: "Settings",
    variant: "button",
    id: "settings-group",
  },
];
export default function SidebarPlayground() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeId, setActiveId] = useState<string | null>("dash");

  const renderMenuItems = (data: any[]) => {
    return data.map((item) => (
      <MenuSelector
        id={item.id}
        key={item.id}
        icon={item.icon}
        label={item.label}
        activeId={activeId}
        onSelect={setActiveId}
        disabled={item.disabled}
        subItems={item.subItems}
        isCollapsed={isCollapsed}
        variant={item.subItems?.length > 0 ? "accordion" : item.variant}
      >
        {item.subItems &&
          item.subItems.length > 0 &&
          renderMenuItems(item.subItems)}
      </MenuSelector>
    ));
  };
  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <div className="flex flex-col gap-2">
        {renderMenuItems(DYNAMIC_MENU_DATA)}
      </div>
    </div>
  );
}
`;

  return (
    <div className="min-w-300 p-12 space-y-10 max-w-7xl mx-auto">
      {/* --- HEADER --- */}
      <div className="p-8 rounded-[40px] border shadow-2xl bg-card transition-all">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Sparkles size={24} className="text-primary animate-pulse" />
              <h1 className="text-3xl font-black tracking-tight italic uppercase">
                Sidebar System Lab
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="uppercase text-[10px] font-bold text-muted-foreground">
                Active ID:
              </span>
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-mono font-bold border border-primary/20">
                {activeId || "None"}
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="flex items-center gap-2 px-6 py-2 border rounded-xl font-bold uppercase text-[10px] transition-all hover:bg-muted"
          >
            {isCollapsed ? <Menu size={14} /> : <X size={14} />}
            {isCollapsed ? "Expand Layout" : "Collapse Layout"}
          </button>
        </div>
      </div>

      {/* --- AUDIT MATRIX (CONSOLIDATED) --- */}
      <div className="overflow-hidden rounded-[40px] border shadow-2xl bg-card">
        <div className="grid grid-cols-12 px-10 py-6 border-b font-black text-[11px] uppercase tracking-[0.25em] text-muted-foreground bg-muted/10">
          <div className="col-span-4 flex items-center gap-3 text-foreground">
            <Activity size={16} /> Live Navigation Preview
          </div>
          <div className="col-span-8 flex items-center gap-3 text-emerald-500">
            <Code2 size={16} /> Full Schema Configuration (JSON)
          </div>
        </div>

        <div className="grid grid-cols-12">
          {/* LEFT COLUMN: INTERACTIVE PREVIEW */}
          <div
            className={cn(
              "col-span-4 border-r p-8 bg-muted/5 transition-all duration-300",
              isCollapsed ? "w-30" : "w-full"
            )}
          >
            <div className="flex flex-col gap-2">
              {renderMenuItems(DYNAMIC_MENU_DATA)}
            </div>
          </div>

          {/* RIGHT COLUMN: FULL CODE INTERFACE */}
          <div className="col-span-8 relative group">
            <div className="relative rounded-xl border border-white/5 overflow-hidden">
              <pre className="no-scrollbar p-4 bg-slate-950 text-emerald-400 font-mono text-xs leading-tight max-h-50 overflow-y-auto">
                <code className="whitespace-pre-wrap">{fullCodeSnippet}</code>
              </pre>
              <CopyButton text={fullCodeSnippet} />
            </div>
          </div>
        </div>
      </div>

      {/* --- VALIDATION FOOTER --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 rounded-4xl border bg-card flex items-start gap-4">
          <ShieldCheck className="text-emerald-500 mt-1" size={20} />

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-1">
              JSON Integrity
            </h4>

            <p className="text-xs text-muted-foreground leading-relaxed">
              The schema maps directly to Lucide icons and recursive SubItem
              interfaces for type safety.
            </p>
          </div>
        </div>

        <div className="p-8 rounded-4xl border bg-card flex items-start gap-4">
          <Terminal className="text-blue-500 mt-1" size={20} />

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-1">
              State Sync
            </h4>

            <p className="text-xs text-muted-foreground leading-relaxed">
              Active ID tracking works across all nested levels, ensuring parent
              highlights remain active.
            </p>
          </div>
        </div>

        <div className="p-8 rounded-4xl border bg-card flex items-start gap-4">
          <MousePointerClick className="text-purple-500 mt-1" size={20} />

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-1">
              UX Feedback
            </h4>

            <p className="text-xs text-muted-foreground leading-relaxed">
              Supports accordion expansion in sidebar mode and smart tooltips in
              collapsed mode.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
