"use client";

import { useState } from "react";
import {
  Box,
  Cpu,
  Copy,
  Check,
  Layout,
  MousePointer2,
  PanelBottom,
  Type,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardAction,
} from "@/components/ui/card";
import {
  Select,
  SelectItem,
  SelectValue,
  SelectContent,
  SelectTrigger,
} from "@/components/ui/select";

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

const CardLab = () => {
  const layouts = ["standard", "form-focused", "compact"] as const;
  const [activeLayout, setActiveLayout] =
    useState<(typeof layouts)[number]>("standard");

  const getCode = (layout: string) => {
    return `"use client";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardTitle, CardFooter, CardAction, CardHeader,
  CardContent, CardDescription } from "@/components/ui/card";

export default function DeployCard() {
  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <Card className="w-87.5">
        <CardHeader>
        ${
          activeLayout === "form-focused"
            ? `<div className="flex justify-between items-start">
          <div>
            <CardTitle>Title</CardTitle>
            <CardDescription>Description</CardDescription>
          </div>
            <CardAction>
              <span className="flex h-2 w-2 rounded-full bg-blue-500" />
            </CardAction>
          </div>`
            : `<CardTitle>Title</CardTitle>
            <CardDescription>Description</CardDescription>`
        }
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="project">Label</Label>
            <Input id="project" placeholder="Name of your Project" />
          </div>${
            layout !== "compact"
              ? `
          <div className="grid gap-2">
            <Label htmlFor="secondary">Secondary Label</Label>
            <Input id="secondary" placeholder="https://example.com" />
          </div>`
              : ""
          }
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline">Cancel</Button>
          <Button>Deploy</Button>
        </CardFooter>
      </Card>
    </div>
  );
}`;
  };

  return (
    <div className="max-w-6xl p-12 space-y-10 mx-auto">
      {/* --- HEADER --- */}
      <div className="p-8 rounded-[40px] border shadow-2xl bg-card">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-black italic tracking-tight flex items-center gap-3 text-foreground">
            <Cpu className="text-blue-500" /> Component Schema Audit
          </h1>
          <p className="text-slate-500 font-medium text-sm">
            Testing Form Integration: [Label] + [Input] inside [CardContent]
          </p>
        </div>
      </div>

      {/* --- MAIN AUDIT GRID --- */}
      <div className="grid grid-cols-12 gap-10 items-start">
        {/* PREVIEW SECTION */}
        <div className="col-span-12 lg:col-span-6 space-y-6">
          <div className="flex items-center gap-2 px-4 py-2 border rounded-xl w-fit shadow-sm bg-card">
            <Layout size={14} className="text-blue-500" />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
              Live Component Preview
            </span>
          </div>

          <div className="p-12 rounded-[40px] border justify-center items-center">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>Title</CardTitle>
                    <CardDescription>Description</CardDescription>
                  </div>
                  {activeLayout === "form-focused" && (
                    <CardAction>
                      <span className="flex h-2 w-2 rounded-full bg-blue-500" />
                    </CardAction>
                  )}
                </div>
              </CardHeader>

              <CardContent className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Label</Label>
                  <Input id="name" placeholder="Name of your Project" />
                </div>

                {activeLayout !== "compact" && (
                  <div className="grid gap-2">
                    <Label htmlFor="url">Secondary Label</Label>
                    <Input id="url" placeholder="https://example.com" />
                  </div>
                )}

                <div className="grid gap-2">
                  <Label htmlFor="framework">Framework</Label>
                  <Select>
                    <SelectTrigger id="framework">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent position="popper">
                      <SelectItem value="next">Next.js</SelectItem>
                      <SelectItem value="svelte">SvelteKit</SelectItem>
                      <SelectItem value="astro">Astro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>

              <CardFooter className="flex justify-between">
                <Button variant="outline" className="px-6">
                  Cancel
                </Button>
                <Button>Deploy</Button>
              </CardFooter>
            </Card>
          </div>
        </div>

        {/* CODE SECTION */}
        <div className="col-span-12 lg:col-span-6 space-y-6">
          <div className="flex p-1 bg-slate-100 dark:bg-white/5 rounded-xl border w-full justify-between">
            {layouts.map((l) => (
              <button
                key={l}
                onClick={() => setActiveLayout(l)}
                className={cn(
                  "px-4 py-2 text-[10px] font-black uppercase tracking-tighter rounded-lg transition-all flex-1",
                  activeLayout === l
                    ? "bg-white dark:bg-slate-800 shadow-sm text-blue-500 border border-black/5"
                    : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                )}
              >
                {l.replace("-", " ")}
              </button>
            ))}
          </div>

          <div className="relative group overflow-hidden rounded-3xl border border-white/5 shadow-2xl">
            <pre className="p-6 bg-slate-950 h-100 overflow-auto no-scrollbar text-emerald-400 font-mono text-xs leading-relaxed">
              <code className="whitespace-pre">{getCode(activeLayout)}</code>
            </pre>
            <CopyButton text={getCode(activeLayout)} />
          </div>
        </div>
      </div>

      {/* --- DIMENSION SPECS --- */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { label: "Label Gap", val: "8px", icon: <Type size={12} /> },
          { label: "Input Height", val: "40px", icon: <Box size={12} /> },
          {
            label: "Row Spacing",
            val: "16px",
            icon: <PanelBottom size={12} />,
          },
          {
            label: "Font Weight",
            val: "Bold (Label)",
            icon: <MousePointer2 size={12} />,
          },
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
            <div className="text-xl font-bold font-mono tracking-tighter text-foreground">
              {spec.val}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardLab;
