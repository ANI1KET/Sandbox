"use client";

import * as React from "react";
import {
  Copy,
  Check,
  Sparkles,
  Layers,
  Activity,
  Code2,
  Terminal,
  ShieldCheck,
  MousePointerClick,
  Info,
  RefreshCw,
  Box,
} from "lucide-react";

import { cn } from "@/lib/utils";
import Fade from "embla-carousel-fade";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselItem,
  CarouselDots,
  CarouselNext,
  CarouselContent,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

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
      className="absolute top-3 right-3 p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all z-30"
    >
      {copied ? (
        <Check size={14} className="text-green-400" />
      ) : (
        <Copy size={14} className="text-slate-400" />
      )}
    </button>
  );
};

export default function CarouselLab() {
  // Plugin Refs matching your exact configuration
  const autoplay = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  );
  const fade = React.useRef(Fade());
  const autoplayProgress = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  );
  const autoplayMomentum = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: false })
  );
  const autoplayNews = React.useRef(
    Autoplay({ delay: 2500, stopOnInteraction: false })
  );

  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => setCurrent(api.selectedScrollSnap() + 1));
  }, [api]);

  const carouselTypes = [
    {
      id: "01",
      name: "Premium Fade",
      description: "Slow Cross-Dissolve Effect",
      behavior: "Opacity Transition",
      loop: "Yes",
      render: (
        <Carousel
          opts={{ loop: true, duration: 0 }}
          plugins={[fade.current, autoplay.current]}
          className="w-full max-w-lg mx-auto"
        >
          <CarouselContent>
            {[1, 2, 3].map((i) => (
              <CarouselItem key={i}>
                <div className="h-64 flex items-center justify-center bg-blue-600 rounded-xl text-4xl font-bold text-white shadow-lg">
                  Slide {i}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselDots />
        </Carousel>
      ),
      code: `
"use clinet";

import * as React from "react";
import Fade from "embla-carousel-fade";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselItem,
  CarouselDots,
  CarouselContent,
  type CarouselApi,
} from "@/components/ui/carousel";

export default function CarouselLab() {
  const autoplay = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  );
  const fade = React.useRef(Fade());

  const carouselTypes = [
    {
      id: "01",
      name: "Premium Fade",
      description: "Slow Cross-Dissolve Effect",
      behavior: "Opacity Transition",
      loop: "Yes",
      render: (
        <Carousel
          opts={{ loop: true, duration: 0 }}
          plugins={[fade.current, autoplay.current]}
          className="w-full max-w-lg mx-auto"
        >
          <CarouselContent>
            {[1, 2, 3].map((i) => (
              <CarouselItem key={i}>
                <div className="h-64 flex items-center justify-center bg-blue-600 rounded-xl text-4xl font-bold text-white shadow-lg">
                  Slide {i}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselDots />
        </Carousel>
      ),
    },
  ];

  return (
    <>
      {carouselTypes.map((c) => (
        <div key={c.id} className="space-y-6">
          {/* SLIDER PREVIEW - FULL WIDTH */}
          <div className="w-full p-8 rounded-[32px] border bg-muted/5 shadow-inner">
            {c.render}
          </div>
        </div>
      ))}
    </>
  );
}
`,
    },
    {
      id: "02",
      name: "Product Row",
      description: "Multi-item grid display",
      behavior: "Basis-1/3 Align Start",
      loop: "No",
      render: (
        <Carousel opts={{ align: "start", loop: false }} className="w-full">
          <CarouselContent className="-ml-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <CarouselItem key={i} className="pl-4 basis-1/3">
                <div className="h-40 flex items-center justify-center bg-slate-800 border border-slate-700 rounded-xl text-xl text-white shadow-md">
                  Product {i}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center gap-4 mt-4">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>
      ),
      code: `
"use clinet";

import * as React from "react";
import Fade from "embla-carousel-fade";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselItem,
  CarouselNext,
  CarouselContent,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function CarouselLab() {
  const autoplay = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  );
  const fade = React.useRef(Fade());

  const carouselTypes = [
    {
      id: "02",
      name: "Product Row",
      description: "Multi-item grid display",
      behavior: "Basis-1/3 Align Start",
      loop: "No",
      render: (
        <Carousel opts={{ align: "start", loop: false }} className="w-full">
          <CarouselContent className="-ml-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <CarouselItem key={i} className="pl-4 basis-1/3">
                <div className="h-40 flex items-center justify-center bg-slate-800 border border-slate-700 rounded-xl text-xl text-white shadow-md">
                  Product {i}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center gap-4 mt-4">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>
      ),
    },
  ];

  return (
    <>
      {carouselTypes.map((c) => (
        <div key={c.id} className="space-y-6">
          {/* SLIDER PREVIEW - FULL WIDTH */}
          <div className="w-full p-8 rounded-[32px] border bg-muted/5 shadow-inner">
            {c.render}
          </div>
        </div>
      ))}
    </>
  );
}
`,
    },
    {
      id: "03",
      name: "Infinite Slider",
      description: "Standard sliding movement",
      behavior: "Default Slide Logic",
      loop: "Yes",
      render: (
        <Carousel opts={{ loop: true }} className="w-full">
          <CarouselContent>
            {["First", "Second", "Third"].map((text, i) => (
              <CarouselItem key={i}>
                <div className="h-64 flex flex-col items-center justify-center bg-linear-to-br from-purple-600 to-pink-600 rounded-xl text-white shadow-lg">
                  <span className="text-5xl font-black">{text}</span>
                  <p className="mt-2 opacity-80 text-sm">
                    Standard sliding effect
                  </p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
          <CarouselDots />
        </Carousel>
      ),
      code: `<Carousel opts={{ loop: true }}>`,
    },
    {
      id: "04",
      name: "Scale Focus",
      description: "Center-aligned zoom effect",
      behavior: "Conditional Opacity/Scale",
      loop: "Yes",
      render: (
        <Carousel
          opts={{ align: "center", loop: true }}
          className="w-full relative px-12"
        >
          <CarouselContent className="-ml-4">
            {[
              "from-blue-500 to-cyan-500",
              "from-purple-500 to-pink-500",
              "from-orange-500 to-red-500",
              "from-emerald-500 to-teal-500",
              "from-indigo-500 to-blue-800",
            ].map((gradient, i) => (
              <CarouselItem
                key={i}
                className="pl-4 basis-[70%] md:basis-[40%] lg:basis-[33%]"
              >
                <div
                  className={cn(
                    "h-80 rounded-3xl bg-linear-to-br flex items-center justify-center text-white text-4xl font-bold transition-all duration-500 scale-90 opacity-40 in-[.is-selected]:scale-100 in-[.is-selected]:opacity-100 shadow-xl",
                    gradient
                  )}
                >
                  {i + 1}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="cursor-pointer hidden md:flex -left-4" />
          <CarouselNext className="cursor-pointer hidden md:flex -right-4" />
        </Carousel>
      ),
      code: `className="scale-90 opacity-40 in-[.is-selected]:scale-100"`,
    },
    {
      id: "05",
      name: "Progress Bar",
      description: "Visual navigation indicator",
      behavior: "State Driven Width",
      loop: "Yes",
      render: (
        <Carousel
          setApi={setApi}
          plugins={[autoplayProgress.current]}
          opts={{ loop: true }}
          className="w-full"
        >
          <CarouselContent>
            {["bg-rose-500", "bg-amber-500", "bg-lime-500", "bg-sky-500"].map(
              (color, i) => (
                <CarouselItem key={i}>
                  <div
                    className={cn(
                      "h-64 rounded-2xl flex items-center justify-center text-white text-2xl font-semibold shadow-lg",
                      color
                    )}
                  >
                    Slide {i + 1}
                  </div>
                </CarouselItem>
              )
            )}
          </CarouselContent>
          <div className="mt-6 h-1 w-full bg-current opacity-10 rounded-full overflow-hidden">
            <div
              className="h-full bg-current transition-all duration-500 ease-out"
              style={{ width: `${(current / count) * 100}%` }}
            />
          </div>
        </Carousel>
      ),
      code: `style={{ width: \`\${(current / count) * 100}%\` }}`,
    },
    {
      id: "06",
      name: "Momentum Gallery",
      description: "Free-drag variable width",
      behavior: "dragFree: true",
      loop: "Yes",
      render: (
        <Carousel
          plugins={[autoplayMomentum.current]}
          opts={{
            align: "start",
            dragFree: true,
            containScroll: "trimSnaps",
            watchDrag: true,
            loop: true,
          }}
          className="w-full cursor-grab active:cursor-grabbing group"
        >
          <CarouselContent className="-ml-4 select-none">
            {[400, 600, 300, 700].map((width, i) => (
              <CarouselItem
                key={i}
                style={{ flex: `0 0 ${width}px` }}
                className="pl-4 transition-opacity group-active:opacity-90"
              >
                <div
                  className={cn(
                    "h-64 rounded-2xl bg-linear-to-br p-8 flex flex-col justify-end text-white shadow-md",
                    i % 2 === 0
                      ? "from-cyan-400 to-blue-500"
                      : "from-purple-400 to-indigo-500"
                  )}
                >
                  <p className="text-xs font-mono opacity-80">
                    ASSET_ID: 00{i}
                  </p>
                  <h4 className="text-xl font-bold">Dynamic Width {width}px</h4>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      ),
      code: `<Carousel opts={{ dragFree: true, loop: true }}>`,
    },
    {
      id: "07",
      name: "Horizontal Feed",
      description: "Horizontal alert ticker",
      behavior: "axis: 'x'",
      loop: "Yes",
      render: (
        <div className="max-w-md mx-auto border rounded-2xl overflow-hidden bg-card shadow-sm">
          <Carousel
            opts={{ axis: "x", loop: true }}
            plugins={[autoplayNews.current]}
          >
            <CarouselContent className="flex">
              {[
                { t: "Success", c: "bg-green-500" },
                { t: "Warning", c: "bg-yellow-500" },
                { t: "Error", c: "bg-red-500" },
                { t: "Info", c: "bg-blue-500" },
              ].map((item, i) => (
                <CarouselItem key={i} className="basis-full">
                  <div className="h-20 flex items-center px-6 gap-4">
                    <div
                      className={cn(
                        "w-3 h-3 rounded-full animate-pulse",
                        item.c
                      )}
                    />
                    <p className="font-medium text-foreground">
                      System Alert: {item.t} Level
                    </p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      ),
      code: `<Carousel opts={{ axis: "x", loop: true }}>`,
    },
  ];

  return (
    <div className="p-8 space-y-24 max-w-7xl mx-auto bg-background text-foreground font-sans">
      <header className="flex justify-between items-center border-b pb-8">
        <div>
          <h1 className="text-4xl font-black uppercase italic tracking-tighter flex items-center gap-3">
            <Terminal className="text-primary" /> Carousel Lab
          </h1>
          <p className="text-muted-foreground font-medium mt-1">
            Properties sync audit v1.0
          </p>
        </div>
        <div className="px-4 py-2 bg-muted rounded-full text-[10px] font-bold tracking-widest uppercase">
          7 Scenarios Loaded
        </div>
      </header>

      {carouselTypes.map((c) => (
        <div key={c.id} className="space-y-6">
          {/* SLIDER PREVIEW - FULL WIDTH */}
          <div className="w-full p-8 rounded-[32px] border bg-muted/5 shadow-inner">
            {c.render}
          </div>

          {/* AUDIT DATA GRID */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-3 p-6 rounded-3xl border bg-card flex flex-col justify-center">
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">
                {c.id} / METADATA
              </span>
              <h3 className="text-xl font-black uppercase">{c.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">
                {c.description}
              </p>
            </div>

            <div className="md:col-span-3 p-6 rounded-3xl border bg-card flex flex-col justify-center gap-3">
              <div className="flex flex-col">
                <span className="text-[9px] font-bold text-muted-foreground uppercase">
                  Engine Behavior
                </span>
                <span className="text-xs font-mono font-bold text-blue-500">
                  {c.behavior}
                </span>
              </div>
              <div className="flex flex-col border-t pt-2">
                <span className="text-[9px] font-bold text-muted-foreground uppercase">
                  Looping
                </span>
                <span className="text-xs font-mono font-bold text-emerald-500">
                  {c.loop}
                </span>
              </div>
            </div>

            <div className="md:col-span-6 relative">
              <div className="h-full rounded-3xl bg-slate-950 border border-white/10 overflow-hidden relative group/code">
                <pre className="h-[250px] overflow-auto no-scrollbar p-6 text-emerald-400 font-mono text-[11px] leading-relaxed">
                  <code>{c.code}</code>
                </pre>
                <CopyButton text={c.code} />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
