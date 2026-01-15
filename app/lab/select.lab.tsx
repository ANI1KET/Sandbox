"use client";

import { useState, useMemo } from "react";
import { Box, Tag, Layers, ListOrdered } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Select,
  SelectItem,
  SelectLabel,
  SelectValue,
  SelectGroup,
  // SelectSearch,
  SelectTrigger,
  SelectContent,
  SelectSeparator,
} from "@/components/ui/select";

export default function SelectLab() {
  const [searchTerm, setSearchTerm] = useState("");
  const allFruits = [
    "Apple",
    "Banana",
    "Blueberry",
    "Cherry",
    "Dragonfruit",
    "Grape",
    "Kiwi",
    "Mango",
    "Orange",
    "Papaya",
  ];

  const filteredFruits = useMemo(() => {
    return allFruits.filter((fruit) =>
      fruit.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const longListData = Array.from({ length: 50 }, (_, i) => `Option ${i + 1}`);

  return (
    <div className={cn("min-h-screen p-10 transition-colors duration-500")}>
      <div className="max-w-6xl mx-auto space-y-12">
        {/* HEADER SECTION */}
        <div className="border-b border-gray-200 dark:border-zinc-800 pb-6 flex justify-between items-end">
          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tighter">
              SELECT PARTS
            </h1>
            <p className="text-sm text-gray-500 font-medium">
              Standard vs Labeled Group Implementation
            </p>
          </div>
          <div className="flex gap-4">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-gray-400">
                STATUS
              </span>
              <span className="text-xs font-bold text-green-500 flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />{" "}
                PRODUCTION READY
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* VERSION A: NORMAL SELECT */}
          <section
            className={cn("p-8 rounded-4xl border relative overflow-hidden")}
          >
            <div className="flex items-center gap-2 mb-8 text-xs font-bold uppercase tracking-widest text-blue-500">
              <Box className="w-4 h-4" /> Normal Select
            </div>
            <div className="flex justify-center py-12">
              <Select onValueChange={(val) => console.log(val)}>
                {/* Notice: Added border class back for standalone lab view */}
                <SelectTrigger>
                  <SelectValue placeholder="Quick Pick..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="apple">Apple</SelectItem>
                  <SelectItem value="banana">Banana</SelectItem>
                  <SelectItem value="mango">Mango</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="mt-4 p-4 rounded-xl bg-gray-50 dark:bg-zinc-950 text-[10px] font-mono text-gray-400">
              Used for flat lists without categorization. Uses
              --spacing-btn-h-def for height.
            </div>
          </section>

          {/* VERSION B: LABELED SELECT */}
          <section
            className={cn("p-8 rounded-4xl border relative overflow-hidden")}
          >
            <div className="flex items-center gap-2 mb-8 text-xs font-bold uppercase tracking-widest text-purple-500">
              <Tag className="w-4 h-4" /> Grouped (Labeled) Select
            </div>
            <div className="max-w-70 mx-auto py-12">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Browse Categories..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Sweet Fruits</SelectLabel>
                    <SelectItem value="apple">Apple</SelectItem>
                    <SelectItem value="banana">Banana</SelectItem>
                  </SelectGroup>
                  <SelectSeparator />
                  <SelectGroup>
                    <SelectLabel>Tropical</SelectLabel>
                    <SelectItem value="mango">Mango</SelectItem>
                    <SelectItem value="pineapple">Pineapple</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </section>

          {/* VERSION C: SEARCHABLE SELECT */}
          {/* <section
            className={cn("p-8 rounded-4xl border relative overflow-hidden")}
          >
            <div className="flex items-center gap-2 mb-8 text-xs font-bold uppercase tracking-widest text-emerald-500">
              <Search className="w-4 h-4" /> Filterable Select
            </div>
            <div className="max-w-70 mx-auto py-12">
              <Select>
                <SelectTrigger className="min-w-50 border border-gray-200 dark:border-zinc-800 rounded-md">
                  <SelectValue placeholder="Search fruits..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectSearch
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Type to filter..."
                  />
                  <SelectGroup>
                    {filteredFruits.map((fruit) => (
                      <SelectItem key={fruit} value={fruit.toLowerCase()}>
                        {fruit}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </section> */}

          {/* VERSION D: LONG SCROLL SELECT */}
          <section
            className={cn("p-8 rounded-4xl border relative overflow-hidden")}
          >
            <div className="flex items-center gap-2 mb-8 text-xs font-bold uppercase tracking-widest text-orange-500">
              <ListOrdered className="w-4 h-4" /> Long List Scroll
            </div>
            <div className="max-w-70 mx-auto py-12">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select from 50+ items..." />
                </SelectTrigger>
                <SelectContent className="max-h-60">
                  <SelectGroup>
                    <SelectLabel>Large Dataset</SelectLabel>
                    {longListData.map((item) => (
                      <SelectItem key={item} value={item.toLowerCase()}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </section>
        </div>

        {/* VARIABLE MONITOR - Restored */}
        <section
          className={cn("p-8 rounded-4xl border transition-all duration-300")}
        >
          <div className="flex items-center gap-2 mb-6 text-xs font-bold uppercase tracking-widest text-emerald-500">
            <Layers className="w-4 h-4" /> Variable Monitor
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <VarCard
              label="Trigger Height"
              variable="--spacing-btn-h-def"
              value="40px"
              color="blue"
            />
            <VarCard
              label="Radius"
              variable="--radius-btn-base"
              value="6px"
              color="purple"
            />
            <VarCard
              label="Row Height"
              variable="--spacing-select-item-h"
              value="32px"
              color="emerald"
            />
            <VarCard
              label="Inner Gap"
              variable="--spacing-select-gap"
              value="8px"
              color="orange"
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function VarCard({
  label,
  variable,
  value,
  color,
}: {
  label: string;
  variable: string;
  value: string;
  color: "blue" | "purple" | "emerald" | "orange";
}) {
  const colorMap = {
    blue: "text-blue-500 bg-blue-500/10 border-blue-500/20",
    purple: "text-purple-500 bg-purple-500/10 border-purple-500/20",
    emerald: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    orange: "text-orange-500 bg-orange-500/10 border-orange-500/20",
  };
  return (
    <div className="p-4 rounded-2xl border border-gray-100 dark:border-zinc-800/50 space-y-2 hover:shadow-sm transition-shadow">
      <span className="text-[9px] font-black uppercase tracking-wider">
        {label}
      </span>
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-bold tabular-nums">{value}</span>
        <code
          className={cn(
            "text-xs px-2 py-0.5 rounded-full font-mono border truncate max-w-30",
            colorMap[color]
          )}
        >
          {variable}
        </code>
      </div>
    </div>
  );
}
