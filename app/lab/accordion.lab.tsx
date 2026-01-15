"use client";

import {
  Zap,
  Lock,
  User,
  Bolt,
  Copy,
  Logs,
  Check,
  Code2,
  Layers,
  Activity,
  Terminal,
  Settings,
  LayoutGrid,
  ShieldCheck,
  MousePointer2,
} from "lucide-react";
import { useState } from "react";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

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

const AccordionLab = () => {
  const managementData = [
    {
      name: "User Management",
      icon: <User className="size-5" />,
      submodules: [
        { name: "Users" },
        { name: "Roles" },
        { name: "Permissions" },
      ],
    },
    {
      name: "Log Management",
      icon: <Logs className="size-5" />,
      submodules: [
        { name: "Login Logs" },
        { name: "Audit logs" },
        { name: "Api logs" },
        { name: "Error logs" },
      ],
    },
    {
      name: "System configs",
      icon: <Bolt className="size-5" />,
      submodules: [
        { name: "Sms Templates" },
        { name: "Email Templates" },
        { name: "Configs" },
      ],
    },
  ];
  const dashboardSidebarCode = `
"use client";

import React from "react";
import Link from "next/link";
import { User, Logs, Bolt, Settings, Languages, LayoutGrid,
  ShieldCheck, ChevronRight } from "lucide-react";

import { Accordion, AccordionItem, AccordionTrigger,
  AccordionContent } from "@/components/ui/accordion";

const managementData = [
  {
    name: "User Management",
    icon: <User className="size-5" />,
    submodules: [{ name: "Users" }, { name: "Roles" }, { name: "Permissions" }],
  },
  {
    name: "Log Management",
    icon: <Logs className="size-5" />,
    submodules: [
      { name: "Login Logs" },
      { name: "Audit logs" },
      { name: "Api logs" },
      { name: "Error logs" },
    ],
  },
  {
    name: "System configs",
    icon: <Bolt className="size-5" />,
    submodules: [
      { name: "Sms Templates" },
      { name: "Email Templates" },
      { name: "Configs" },
    ],
  },
];

const SidebarRecursiveLab = () => {
  return (
    <div className="flex items-center justify-center w-screen h-screen">
      <div className="w-80 p-2 space-y-1 bg-card border rounded-3xl shadow-xl">
        <div className="px-4 py-3 mb-2 flex items-center gap-2 text-slate-400 font-bold uppercase text-[10px] tracking-widest">
          <LayoutGrid size={14} /> Navigation Modules
        </div>

        {managementData.map((item, index) => (
          <Accordion key={index} type="single" collapsible>
            <AccordionItem value={index} className="border-0">
              <AccordionTrigger className="hover:no-underline hover:bg-primary/10 rounded-lg text-sm p-3.5 transition-all duration-200">
                <div className="flex w-full items-center gap-2 font-medium">
                  <span>{item.icon}</span>
                  <span className="truncate max-w-37.5">{item.name}</span>
                </div>
              </AccordionTrigger>

              <AccordionContent className="[&>div]:pb-0 duration-200">
                <ul className="space-y-1 py-1">
                  {item.submodules?.map((subItem, subIndex) => (
                    <li
                      className={
                        "flex items-center gap-2 font-medium transition-all hover:bg-primary/10 duration-200 pl-10 py-3"
                      }
                    >
                      {subItem.name}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        ))}
      </div>
    </div>
  );
};

export default SidebarRecursiveLab;
`;

  const multipleCode = `
"use client";

import { Lock, Settings } from "lucide-react";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const AccordionLab = () => (
  <div className="w-screen h-screen flex items-center justify-center">
    <div className="w-60">
      <Accordion type="multiple">
        <AccordionItem value="m-1">
          <AccordionTrigger className="px-2">
            <div className="flex items-center gap-3">
              <Settings size={16} /> System Configurations
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-2 pb-1">
            Verify multiple panels expanded simultaneously.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="m-2">
          <AccordionTrigger className="px-2">
            <div className="flex items-center gap-3">
              <Lock size={16} /> Security Protocols
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-2 pb-1">
            Focus states managed via outline highlight.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  </div>
);
export default AccordionLab;
`;

  const singleCode = `
"use client";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const AccordionLab = () => (
<Accordion type="single" collapsible>
  <AccordionItem value="s-1">
    <AccordionTrigger className="px-2">
      Exclusive Toggle A
    </AccordionTrigger>
    <AccordionContent className="px-2 pb-1">
      Opening this closes other open panels.
    </AccordionContent>
  </AccordionItem>

  <AccordionItem value="s-2">
    <AccordionTrigger className="px-2">
      Exclusive Toggle B
    </AccordionTrigger>
    <AccordionContent className="px-2 pb-1">
      Maintains collapsible behavior on select.
    </AccordionContent>
  </AccordionItem>
</Accordion>
);
export default AccordionLab;`;

  return (
    <div className="min-w-300 p-12 space-y-10 max-w-7xl mx-auto bg-background text-foreground">
      {/* --- HEADER --- */}
      <div className="p-8 rounded-[40px] border shadow-2xl bg-card transition-all">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-xl">
              <Layers size={24} className="text-primary" />
            </div>
            <h1 className="text-3xl font-black tracking-tight italic uppercase">
              Accordion Design Lab v2.0
            </h1>
          </div>
          <p className="text-slate-500 font-medium text-sm">
            Audit of border-radius inheritance, collision states, and
            theme-aware hover effects.
          </p>
        </div>
      </div>

      {/* --- AUDIT MATRIX --- */}
      <div className="overflow-hidden rounded-[40px] border shadow-2xl bg-card">
        {/* TABLE HEADER */}
        <div className="grid grid-cols-12 px-10 py-6 border-b font-black text-[11px] uppercase tracking-[0.25em] text-muted-foreground bg-muted/10">
          <div className="col-span-2 flex items-center gap-3">
            <Layers size={16} /> Mode
          </div>
          <div className="col-span-5 flex items-center gap-3 text-foreground border-l border-white/5 pl-6">
            <Activity size={16} /> Component Preview
          </div>
          <div className="col-span-5 flex items-center gap-3 text-emerald-500 border-l border-white/5 pl-6">
            <Code2 size={16} /> Source Code
          </div>
        </div>

        <div className="divide-y divide-border">
          {/* ROW 1: MULTIPLE MODE */}
          <div className="grid grid-cols-12 items-center px-10 py-10 hover:bg-muted/5 transition-colors">
            <div className="col-span-2 space-y-1">
              <div className="flex items-center gap-2 text-orange-500">
                <Zap size={14} />
                <h3 className="text-lg font-black italic">Recursive</h3>
              </div>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">
                Deep Nest
              </p>
            </div>

            <div className="col-span-5 pr-10 border-l border-white/5 pl-6">
              <Accordion type="multiple">
                <AccordionItem value="m-1">
                  <AccordionTrigger className="px-2">
                    <div className="flex items-center gap-3">
                      <Settings size={16} /> System Configurations
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-2 pb-1">
                    Verify multiple panels expanded simultaneously.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="m-2">
                  <AccordionTrigger className="px-2">
                    <div className="flex items-center gap-3">
                      <Lock size={16} /> Security Protocols
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-2 pb-1">
                    Focus states managed via outline highlight.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            <div className="col-span-5 border-l border-white/5 pl-6">
              <div className="relative overflow-hidden rounded-xl border border-white/5 shadow-inner">
                <pre className="no-scrollbar max-h-50 overflow-y-auto p-4 bg-slate-950 text-emerald-400 font-mono text-[10px] leading-relaxed">
                  <code className="whitespace-pre-wrap">{multipleCode}</code>
                </pre>
                <CopyButton text={multipleCode} />
              </div>
            </div>
          </div>

          {/* ROW 2: SINGLE MODE */}
          <div className="grid grid-cols-12 items-center px-10 py-10 hover:bg-muted/5 transition-colors">
            <div className="col-span-2 space-y-1">
              <div className="flex items-center gap-2 text-blue-500">
                <MousePointer2 size={14} />
                <h3 className="text-lg font-black italic">Single</h3>
              </div>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">
                Exclusive Toggle
              </p>
            </div>

            <div className="col-span-5 pr-10 border-l border-white/5 pl-6">
              <Accordion type="single" collapsible>
                <AccordionItem value="s-1">
                  <AccordionTrigger className="px-2">
                    Exclusive Toggle A
                  </AccordionTrigger>
                  <AccordionContent className="px-2 pb-1">
                    Opening this closes other open panels.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="s-2">
                  <AccordionTrigger className="px-2">
                    Exclusive Toggle B
                  </AccordionTrigger>
                  <AccordionContent className="px-2 pb-1">
                    Maintains collapsible behavior on select.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            <div className="col-span-5 border-l border-white/5 pl-6">
              <div className="relative overflow-hidden rounded-xl border border-white/5 shadow-inner">
                <pre className="no-scrollbar max-h-50 overflow-y-auto p-4 bg-slate-950 text-emerald-400 font-mono text-[10px] leading-relaxed">
                  <code className="whitespace-pre-wrap">{singleCode}</code>
                </pre>
                <CopyButton text={singleCode} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 items-center px-10 py-10 hover:bg-muted/5 transition-colors">
            <div className="col-span-2 space-y-1">
              <div className="flex items-center gap-2 text-blue-500">
                <MousePointer2 size={14} />
                <h3 className="text-lg font-black italic">Single</h3>
              </div>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">
                Exclusive Toggle
              </p>
            </div>

            <div className="col-span-5 pr-10 border-l border-white/5 pl-6 space-y-1">
              <div className="px-4 py-3 mb-2 flex items-center gap-2 text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                <LayoutGrid size={14} /> Navigation Modules
              </div>

              {managementData.map((item, index) => (
                <Accordion key={index} type="single" collapsible>
                  <AccordionItem value={`item-${index}`} className="border-0">
                    <AccordionTrigger className="hover:no-underline hover:bg-primary/10 rounded-lg text-sm p-3.5 transition-all duration-200">
                      <div className="flex w-full items-center gap-2 font-medium">
                        <span>{item.icon}</span>
                        <span className="truncate max-w-37.5">{item.name}</span>
                      </div>
                    </AccordionTrigger>

                    <AccordionContent className="[&>div]:pb-0 duration-200">
                      <ul className="space-y-1 py-1">
                        {item.submodules?.map((subItem, subIndex) => (
                          <li
                            key={subIndex}
                            className={
                              "flex items-center gap-2 font-medium transition-all hover:bg-primary/10 duration-200 pl-10 py-3"
                            }
                          >
                            {subItem.name}
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              ))}
            </div>

            <div className="col-span-5 border-l border-white/5 pl-6">
              <div className="relative overflow-hidden rounded-xl border border-white/5 shadow-inner">
                <pre className="no-scrollbar max-h-50 overflow-y-auto p-4 bg-slate-950 text-emerald-400 font-mono text-[10px] leading-relaxed">
                  <code className="whitespace-pre-wrap">
                    {dashboardSidebarCode}
                  </code>
                </pre>
                <CopyButton text={dashboardSidebarCode} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- TECHNICAL SPECS FOOTER --- */}
      <div className="grid grid-cols-3 gap-8">
        <div className="p-8 rounded-[40px] border col-span-2 bg-card">
          <div className="flex items-center gap-3 mb-6">
            <Terminal size={20} className="text-primary" />
            <h2 className="text-xl font-black uppercase">Technical Audit</h2>
          </div>
          <div className="grid grid-cols-2 gap-8 text-sm">
            <div className="space-y-4">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-slate-500 font-bold uppercase text-[10px]">
                  Hover Effect
                </span>
                <span className="font-mono text-xs text-green-500">
                  Alpha 4%
                </span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-slate-500 font-bold uppercase text-[10px]">
                  Focus Border
                </span>
                <span className="font-mono text-xs text-blue-500">
                  White/40
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 rounded-[40px] border bg-card">
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck size={20} className="text-green-500" />
            <h2 className="text-xl font-black uppercase">Result</h2>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">
            Verified sub-pixel anti-aliasing. States isolated to trigger
            component.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AccordionLab;
