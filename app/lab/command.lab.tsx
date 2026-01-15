"use client";

import * as React from "react";
import {
  Calendar,
  Smile,
  Calculator,
  User,
  CreditCard,
  Settings,
  Sparkles,
  Layers,
  Code2,
  Copy,
  Check,
  Command as CommandIcon,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";

// --- Internal Lab Components ---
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
      className="absolute top-3 right-3 p-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 transition-all z-20"
    >
      {copied ? (
        <Check size={14} className="text-green-400" />
      ) : (
        <Copy size={14} className="text-slate-300" />
      )}
    </button>
  );
};

const InnerItems = () => (
  <>
    <CommandInput placeholder="Type a command or search..." />
    <CommandList className="no-scrollbar">
      <CommandEmpty>No results found.</CommandEmpty>
      <CommandGroup heading="Suggestions">
        <CommandItem>
          <Calendar className="mr-2 h-4 w-4" />
          <span>Calendar</span>
        </CommandItem>
        <CommandItem>
          <Smile className="mr-2 h-4 w-4" />
          <span>Search Emoji</span>
          <CommandShortcut>⌘E</CommandShortcut>
        </CommandItem>
        <CommandItem>
          <Calculator className="mr-2 h-4 w-4" />
          <span>Calculator</span>
        </CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="Settings">
        <CommandItem>
          <User className="mr-2 h-4 w-4" />
          <span>Profile</span>
          <CommandShortcut>⌘P</CommandShortcut>
        </CommandItem>
        <CommandItem>
          <CreditCard className="mr-2 h-4 w-4" />
          <span>Billing</span>
          <CommandShortcut>⌘B</CommandShortcut>
        </CommandItem>
        <CommandItem>
          <Settings className="mr-2 h-4 w-4" />
          <span>Settings</span>
          <CommandShortcut>⌘S</CommandShortcut>
        </CommandItem>
      </CommandGroup>
    </CommandList>
  </>
);

export default function CommandSystemLab() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const codeInline = `"use client";

import * as React from "react";
import { Calendar, Smile, Calculator,
User, CreditCard, Settings } from "lucide-react";

import { Command, CommandItem, CommandList, CommandEmpty, CommandGroup,
CommandInput, CommandShortcut, CommandSeparator, } from "@/components/ui/command";

export default function InlineCommand() {
  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <div className="w-fit">
        <Command>
          <CommandInput placeholder="Type a command or search..." />
          <CommandList className="no-scrollbar">
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              <CommandItem>
                <Calendar className="mr-2 h-4 w-4" />
                <span>Calendar</span>
              </CommandItem>
              <CommandItem>
                <Smile className="mr-2 h-4 w-4" />
                <span>Search Emoji</span>
                <CommandShortcut>⌘E</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <Calculator className="mr-2 h-4 w-4" />
                <span>Calculator</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Settings">
              <CommandItem>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
                <CommandShortcut>⌘P</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <CreditCard className="mr-2 h-4 w-4" />
                <span>Billing</span>
                <CommandShortcut>⌘B</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
                <CommandShortcut>⌘S</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </div>
    </div>
  );
}`;

  const codeDialog = `"use client";

import * as React from "react";
import { Calendar, Smile, Calculator,
User, CreditCard, Settings } from "lucide-react";

import { Command, CommandItem, CommandList, CommandEmpty, CommandGroup,
CommandInput, CommandShortcut, CommandSeparator, CommandDialog } from "@/components/ui/command";

export default function DialogCommand() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <div className="w-screen h-screen flex items-center justify-center">
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium"
      >
        Open Command Menu (⌘K)
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search..." />
          <CommandList className="no-scrollbar">
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              <CommandItem>
                <Calendar className="mr-2 h-4 w-4" />
                <span>Calendar</span>
              </CommandItem>
              <CommandItem>
                <Smile className="mr-2 h-4 w-4" />
                <span>Search Emoji</span>
                <CommandShortcut>⌘E</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <Calculator className="mr-2 h-4 w-4" />
                <span>Calculator</span>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Settings">
              <CommandItem>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
                <CommandShortcut>⌘P</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <CreditCard className="mr-2 h-4 w-4" />
                <span>Billing</span>
                <CommandShortcut>⌘B</CommandShortcut>
              </CommandItem>
              <CommandItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
                <CommandShortcut>⌘S</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
      </CommandDialog>
    </div>
  );
}`;

  return (
    <div className="p-12 space-y-10 max-w-7xl mx-auto min-h-screen">
      <div className="p-8 rounded-[40px]">
        <div className="flex items-center gap-3">
          <CommandIcon size={24} className="text-blue-500" />
          <h1 className="text-3xl font-black italic uppercase tracking-tighter">
            Command System Audit
          </h1>
        </div>
      </div>

      <div className="overflow-hidden rounded-[40px]">
        <div className="grid grid-cols-12 px-10 py-6 font-black text-[10px] uppercase tracking-[0.3em]">
          <div className="col-span-2 flex items-center gap-2">
            <Layers size={14} /> Mode
          </div>

          <div className="col-span-4 text-center">Live Preview</div>

          <div className="col-span-6 text-emerald-500 text-center flex justify-center items-center gap-2">
            <Code2 size={14} /> Complete Source
          </div>
        </div>

        <div className="divide-y divide-slate-800">
          {/* INLINE SECTION */}
          <div className="grid grid-cols-12 items-start px-10 py-12 hover:bg-white/5 transition-all">
            <div className="col-span-2">
              <h3 className="text-lg font-black">Inline View</h3>
              <p className="text-xs text-slate-500 italic font-mono">
                Full_Registry
              </p>
            </div>

            <div className="col-span-4 flex justify-center">
              <div className="w-full">
                <Command>
                  <InnerItems />
                </Command>
              </div>
            </div>

            <div className="col-span-6 pl-4">
              <div className="relative rounded-2xl border border-white/5 overflow-hidden shadow-inner bg-slate-950">
                <pre className="no-scrollbar p-6 text-emerald-400 font-mono text-[10px] leading-relaxed max-h-80 overflow-y-auto scrollbar-hide">
                  <code>{codeInline}</code>
                </pre>
                <CopyButton text={codeInline} />
              </div>
            </div>
          </div>

          {/* DIALOG SECTION */}
          <div className="grid grid-cols-12 items-start px-10 py-12 hover:bg-white/5 transition-all">
            <div className="col-span-2">
              <h3 className="text-lg font-black">Dialog View</h3>
              <p className="text-xs text-slate-500 italic font-mono">
                Command_K_Hook
              </p>
            </div>

            <div className="col-span-4 flex flex-col items-center justify-center gap-4 py-10">
              <Button variant={"outline"} onClick={() => setOpen(true)}>
                <Search className="mr-2 h-4 w-4" /> Open Command Menu
              </Button>
              <div className="flex gap-2 items-center">
                <kbd className="px-2 py-1 rounded border">Ctrl</kbd>
                <span className="text-slate-600">+</span>
                <kbd className="px-2 py-1 rounded border">K</kbd>
              </div>

              <CommandDialog open={open} onOpenChange={setOpen}>
                <InnerItems />
              </CommandDialog>
            </div>

            <div className="col-span-6 pl-4">
              <div className="relative rounded-2xl border border-white/5 overflow-hidden shadow-inner bg-slate-950">
                <pre className="no-scrollbar p-6 text-emerald-400 font-mono text-[10px] leading-relaxed max-h-80 overflow-y-auto scrollbar-hide">
                  <code>{codeDialog}</code>
                </pre>
                <CopyButton text={codeDialog} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
