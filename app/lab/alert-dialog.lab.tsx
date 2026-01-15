"use client";

import {
  Sun,
  Zap,
  Moon,
  Info,
  Trash2,
  Terminal,
  ShieldAlert,
  CheckCircle2,
  MousePointer2,
} from "lucide-react";
import React from "react";

import { cn } from "@/lib/utils";

import {
  AlertDialog,
  AlertDialogTitle,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogTrigger,
  AlertDialogDescription,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

interface LabProps {
  isDark: boolean;
}

const AlertDialogLab = ({ isDark }: LabProps) => {
  return (
    <div className="min-w-300 max-w-350 p-12 space-y-10 mx-auto">
      {/* --- HEADER --- */}
      <div
        className={cn(
          "p-8 rounded-[40px] border shadow-2xl transition-all duration-500",
          isDark
            ? "bg-slate-900/50 border-white/5 backdrop-blur-xl"
            : "bg-white border-slate-200 shadow-slate-200/50"
        )}
      >
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#1B3360]/10 rounded-xl">
              <ShieldAlert size={24} className="text-[#1B3360]" />
            </div>
            <h1 className="text-3xl font-black tracking-tight italic">
              Dialog Audit Lab v1.0
            </h1>
          </div>
          <p className="text-slate-500 font-medium text-sm">
            Auditing 512x176 geometry, absolute icon alignment, and 24px
            symmetrical padding.
          </p>
        </div>
      </div>

      {/* --- MAIN AUDIT GRID --- */}
      <div className="grid grid-cols-2 gap-10">
        {/* LEFT: DESTRUCTIVE ACTION */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 px-4">
            <Zap size={18} className="text-orange-500" />
            <h3 className="font-black text-[11px] uppercase tracking-widest text-slate-500">
              Context: High Severity
            </h3>
          </div>

          <div
            className={cn(
              "p-12 rounded-[40px] border shadow-xl flex flex-col items-center justify-center",
              isDark
                ? "bg-slate-900/40 border-white/5"
                : "bg-white border-slate-200"
            )}
          >
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="gap-2 border-2 font-bold">
                  <Trash2 size={16} className="text-rose-500" /> Trigger Delete
                </Button>
              </AlertDialogTrigger>
              {/* Pass the dark class to the portal content */}
              <AlertDialogContent className={cn(isDark && "dark")}>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete permanent records?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will erase 1.2GB of data. Once deleted, these files
                    cannot be recovered from the cloud backup.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction className="bg-rose-600 hover:bg-rose-700">
                    Delete Forever
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <p className="mt-4 text-[10px] text-slate-500 font-mono uppercase tracking-tighter">
              Test left-axis alignment
            </p>
          </div>
        </div>

        {/* RIGHT: INFORMATIONAL ACTION */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 px-4">
            <MousePointer2 size={18} className="text-blue-500" />
            <h3 className="font-black text-[11px] uppercase tracking-widest text-slate-500">
              Context: System Update
            </h3>
          </div>

          <div
            className={cn(
              "p-12 rounded-[40px] border shadow-xl flex flex-col items-center justify-center",
              isDark
                ? "bg-slate-900/40 border-white/5"
                : "bg-white border-slate-200"
            )}
          >
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button className="gap-2 bg-blue-600 hover:bg-blue-700 font-bold">
                  <Info size={16} /> Deploy Update
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className={cn(isDark && "dark")}>
                <AlertDialogHeader>
                  <AlertDialogTitle>Apply system patch v2.4?</AlertDialogTitle>
                  <AlertDialogDescription>
                    The patch includes security fixes and performance
                    improvements. A system restart will be required.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Later</AlertDialogCancel>
                  <AlertDialogAction>Update Now</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <p className="mt-4 text-[10px] text-slate-500 font-mono uppercase tracking-tighter">
              Verify button padding
            </p>
          </div>
        </div>
      </div>

      {/* --- TECHNICAL SPECS FOOTER --- */}
      <div className="grid grid-cols-3 gap-8">
        <div
          className={cn(
            "p-8 rounded-[40px] border col-span-2",
            isDark
              ? "bg-slate-900/50 border-white/5"
              : "bg-white border-slate-200"
          )}
        >
          <div className="flex items-center gap-3 mb-6">
            <Terminal size={20} className="text-[#1B3360]" />
            <h2 className="text-xl font-black uppercase tracking-tight">
              Geometry Specs
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-8 text-[11px] font-mono">
            <div className="space-y-4">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-slate-500 uppercase">Canvas Size</span>
                <span>512px x 176px</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-slate-500 uppercase">Padding (X)</span>
                <span className="text-green-500">24px</span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-slate-500 uppercase">Radius</span>
                <span>8px</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-slate-500 uppercase">Icon Offset</span>
                <span className="text-blue-500">-4px</span>
              </div>
            </div>
          </div>
        </div>

        <div
          className={cn(
            "p-8 rounded-[40px] border",
            isDark
              ? "bg-slate-900/50 border-white/5"
              : "bg-white border-slate-200"
          )}
        >
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle2 size={20} className="text-green-500" />
            <h2 className="text-xl font-black uppercase tracking-tight">
              Audit
            </h2>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed italic">
            Vertical grid lines verified. The "Cancel" button aligns perfectly
            with the start of the Title text.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AlertDialogLab;
