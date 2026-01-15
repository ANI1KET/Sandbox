"use client";

import {
  Zap,
  Copy,
  Check,
  Code2,
  Layers,
  Settings,
  ShieldCheck,
} from "lucide-react";
import * as React from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogPortal,
  DialogOverlay,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

// --- Lab UI Helpers ---
const CopyButton = ({ text }: { text: string }) => {
  const [copied, setCopied] = React.useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="absolute top-3 right-3 p-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 transition-all z-20 cursor-pointer"
    >
      {copied ? (
        <Check size={14} className="text-green-400" />
      ) : (
        <Copy size={14} className="text-slate-300" />
      )}
    </button>
  );
};

export default function DialogLab() {
  const standardUsage = `
"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTitle, DialogFooter, DialogHeader,
  DialogTrigger, DialogContent, DialogDescription,
} from "@/components/ui/dialog";

const DialogLab = () => (
  <div className="col-span-4 flex justify-center w-screen h-screen">
    <Dialog>
      <DialogTrigger>
        <Button variant="outline">Open Default Dialog</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Title</DialogTitle>
          <DialogDescription>Description</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="n1" className="text-right font-medium">
              Name
            </Label>
            <Input id="n1" className="col-span-3" placeholder="Placeholder" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="u1" className="text-right font-medium">
              Username
            </Label>
            <Input id="u1" className="col-span-3" placeholder="Placeholder" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" variant={"outline"}>
            Save actions
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
);

export default DialogLab;
`;

  const advancedUsage = `
"use client";

import { ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogTitle, DialogPortal, DialogFooter,
  DialogHeader, DialogTrigger, DialogContent, DialogOverlay, DialogDescription
} from "@/components/ui/dialog";

const DialogLab = () => (
  <div className="col-span-4 flex justify-center w-screen h-screen">
    <Dialog>
      <DialogTrigger>
        <Button variant="outline">Open Structural Demo</Button>
      </DialogTrigger>

      <DialogPortal>
        <DialogOverlay />
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ShieldCheck className="text-blue-400" size={20} />
              Advanced Structure
            </DialogTitle>
            <DialogDescription>
              Using DialogPortal and DialogOverlay explicitly.
            </DialogDescription>
          </DialogHeader>
          <div className="py-6 border-y border-slate-800 my-2 text-sm text-slate-400">
            This example bypasses the automatic setup to show how you can
            customize the background overlay and portal mounting point.
          </div>
          <DialogFooter>
            <DialogClose>
              <Button variant="ghost">Cancel</Button>
            </DialogClose>
            <Button>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  </div>
);

export default DialogLab;
`;

  return (
    <div className="p-12 space-y-10 max-w-7xl mx-auto">
      {/* HEADER */}
      <div className="p-8 rounded-[40px]">
        <div className="flex items-center gap-3">
          <Settings size={24} className="text-blue-500" />
          <h1 className="text-3xl font-black italic uppercase tracking-tighter">
            Dialog Architecture Lab
          </h1>
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="grid grid-cols-12 px-10 py-6 border rounded-t-3xl">
          <div className="col-span-2 flex items-center gap-2">
            <Layers size={16} /> Variant
          </div>

          <div className="col-span-4 text-center">Interactive Preview</div>

          <div className="col-span-6 text-emerald-500 text-center flex justify-center items-center gap-2">
            <Code2 size={14} /> Implementation
          </div>
        </div>

        <div className="divide-y">
          {/* IMAGE MATCH SECTION */}
          <div className="grid grid-cols-12 items-start px-10 py-12 hover:bg-black/5 dark:hover:bg-white/5 transition-all">
            <div className="col-span-2">
              <h3 className="text-lg font-black text-slate-200">Standard</h3>
              <p className="text-xs text-slate-500 italic font-mono">
                match_uploaded_ui
              </p>
            </div>

            <div className="col-span-4 flex justify-center">
              <Dialog>
                <DialogTrigger className="border p-2 rounded-lg">
                  {/* <Button variant="outline"> */}
                  Open Default Dialog
                  {/* </Button> */}
                </DialogTrigger>

                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Title</DialogTitle>
                    <DialogDescription>Description</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="n1" className="text-right font-medium">
                        Name
                      </Label>
                      <Input
                        id="n1"
                        className="col-span-3"
                        placeholder="Placeholder"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="u1" className="text-right font-medium">
                        Username
                      </Label>
                      <Input
                        id="u1"
                        className="col-span-3"
                        placeholder="Placeholder"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" variant={"outline"}>
                      Save actions
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <div className="col-span-6 pl-4">
              <div className="relative rounded-2xl border border-white/5 overflow-hidden bg-slate-950">
                <pre className="no-scrollbar p-6 text-emerald-400 font-mono text-[10px] leading-relaxed max-h-87.5 overflow-y-auto scrollbar-hide">
                  <code>{standardUsage}</code>
                </pre>
                <CopyButton text={standardUsage} />
              </div>
            </div>
          </div>

          {/* EXPLICIT PORTAL/OVERLAY SECTION */}
          <div className="grid grid-cols-12 items-start px-10 py-12 hover:bg-black/5 dark:hover:bg-white/5 transition-all">
            <div className="col-span-2">
              <h3 className="text-lg font-black text-blue-400">Advanced</h3>
              <p className="text-xs text-slate-500 italic font-mono">
                explicit_primitives
              </p>
            </div>

            <div className="col-span-4 flex justify-center">
              <Dialog>
                <DialogTrigger className="border p-2 rounded-lg">
                  {/* <Button variant="outline"> */}
                  Open Structural Demo
                  {/* </Button> */}
                </DialogTrigger>

                <DialogPortal>
                  <DialogOverlay />
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <ShieldCheck className="text-blue-400" size={20} />
                        Advanced Structure
                      </DialogTitle>
                      <DialogDescription>
                        Using DialogPortal and DialogOverlay explicitly.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="py-6 border-y border-slate-800 my-2 text-sm text-slate-400">
                      This example bypasses the automatic setup to show how you
                      can customize the background overlay and portal mounting
                      point.
                    </div>
                    <DialogFooter>
                      <DialogClose>
                        <Button variant="ghost">Cancel</Button>
                      </DialogClose>
                      <Button>Confirm</Button>
                    </DialogFooter>
                  </DialogContent>
                </DialogPortal>
              </Dialog>
            </div>

            <div className="col-span-6 pl-4">
              <div className="relative rounded-2xl border border-white/5 overflow-hidden bg-slate-950">
                <pre className="no-scrollbar p-6 text-emerald-400 font-mono text-[10px] leading-relaxed max-h-87.5 overflow-y-auto scrollbar-hide">
                  <code>{advancedUsage}</code>
                </pre>
                <CopyButton text={advancedUsage} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-8 pt-6">
        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-600 uppercase tracking-widest">
          <Zap size={12} /> Focus Lock Ready
        </div>
      </div>
    </div>
  );
}
