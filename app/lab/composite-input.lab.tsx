"use client";

import { Box, Layers, Activity } from "lucide-react";

import { cn } from "@/lib/utils";

import { CompositeInput } from "@/components/ui/composite-input";

function VarCard({
  label,
  value,
  color,
  variable,
}: {
  label: string;
  value: string;
  variable: string;
  color: "blue" | "purple" | "emerald" | "orange";
}) {
  const colorMap = {
    blue: "text-blue-500 bg-blue-500/10 border-blue-500/20",
    purple: "text-purple-500 bg-purple-500/10 border-purple-500/20",
    orange: "text-orange-500 bg-orange-500/10 border-orange-500/20",
    emerald: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
  };
  return (
    <div className="p-4 rounded-2xl border border-border/50 space-y-2 hover:shadow-sm transition-shadow bg-card/50 backdrop-blur-sm">
      <span className="text-[9px] font-black uppercase tracking-wider opacity-60">
        {label}
      </span>
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-bold tabular-nums">{value}</span>
        <code
          className={cn(
            "text-[10px] px-2 py-0.5 rounded-full font-mono border truncate max-w-30",
            colorMap[color]
          )}
        >
          {variable}
        </code>
      </div>
    </div>
  );
}

// --- MAIN PLAYGROUND LAB ---
export default function AdvancedCompositeLab({ isDark }: { isDark: boolean }) {
  return (
    <div
      className={cn(
        "min-h-screen p-10 transition-all duration-500",
        isDark ? "dark bg-black text-white" : "bg-gray-50 text-slate-900"
      )}
    >
      <div className="max-w-6xl mx-auto space-y-12">
        {/* HEADER */}
        <div className="border-b border-border pb-6 flex justify-between items-end">
          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tighter uppercase">
              Composite Audit
            </h1>
            <p className="text-sm text-muted-foreground font-medium italic">
              No-Shift Architecture Lab
            </p>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold text-muted-foreground">
              ENGINEERING STATUS
            </span>
            <span className="text-xs font-bold text-green-500 flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />{" "}
              HIGH FIDELITY READY
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* LIVE AUDIT SECTION */}
          <section className="p-8 rounded-4xl border bg-card/50 relative overflow-hidden space-y-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-500">
              <Activity className="w-4 h-4" /> Live Component Audit
            </div>
            <div className="space-y-6 py-4">
              <CompositeInput
                required
                label="Phone Number"
                defaultSelectValue="us"
                placeholder="+1 (333) 000-0000"
                selectOptions={[
                  { label: "US", value: "us" },
                  { label: "NPR", value: "npr" },
                ]}
                onValueUpdate={(value) => console.log(value)}
              />

              <CompositeInput
                label="Website"
                prefixText="https://"
                placeholder="www.figma.com"
                onValueUpdate={(value) => console.log(value)}
              />

              <CompositeInput
                required
                side="right"
                label="Amount"
                placeholder="1,000.00"
                defaultSelectValue="usd"
                selectOptions={[
                  { label: "USD", value: "usd" },
                  { label: "NPR", value: "npr" },
                ]}
                error="Please enter a valid amount"
                onValueUpdate={(value) => console.log(value)}
              />
            </div>
          </section>

          {/* TUTORIAL / ARCHITECTURE SECTION */}
          <section className="p-8 rounded-4xl border bg-card/50 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-500">
                <Box className="w-4 h-4" /> Engineering Tutorial
              </div>
              <div className="prose prose-sm dark:prose-invert">
                <p className="text-muted-foreground">
                  To prevent the "worse" look during focus, we use{" "}
                  <strong>Focus-Within</strong>.
                </p>

                <ul className="text-xs space-y-3 text-muted-foreground list-none pl-0">
                  <li className="flex gap-2">
                    <span className="text-purple-500 font-bold">01.</span>
                    <span>
                      <strong>Base Input:</strong> We use a native HTML element
                      to avoid the default padding shifts found in standard UI
                      libraries.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500 font-bold">02.</span>
                    <span>
                      <strong>Static Divider:</strong> The 1px divider is
                      hard-coded to 40px height so it remains static during
                      focus transitions.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-purple-500 font-bold">03.</span>
                    <span>
                      <strong>Unified Ring:</strong> The shadow is applied to
                      the parent <code>div</code>, not the input, ensuring a
                      single clean glow.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="mt-8 p-4 rounded-xl bg-muted/50 text-[10px] font-mono text-muted-foreground border border-border/50">
              // Container Focus Logic <br />
              className="focus-within:ring-4 focus-within:border-primary"
            </div>
          </section>
        </div>

        {/* VARIABLE MONITOR */}
        <section className="p-8 rounded-4xl border bg-card/20 transition-all duration-300">
          <div className="flex items-center gap-2 mb-6 text-xs font-bold uppercase tracking-widest text-emerald-500">
            <Layers className="w-4 h-4" /> Variable Monitor
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <VarCard
              value="40px"
              color="blue"
              label="Trigger Height"
              variable="--spacing-btn-h"
            />
            <VarCard
              value="6px"
              color="purple"
              label="Border Radius"
              variable="--radius-base"
            />
            <VarCard
              value="20%"
              color="emerald"
              label="Prefix/Suffix BG"
              variable="--bg-muted-alpha"
            />
            <VarCard
              value="0.2"
              color="orange"
              label="Divider Opacity"
              variable="--opacity-divider"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
