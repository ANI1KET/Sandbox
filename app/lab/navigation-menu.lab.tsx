"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { useState } from "react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuListItem,
  NavigationMenuIndicator,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

type IconName = keyof typeof Icons;

interface NavItem {
  trigger: string;
  layout:
    | "featured"
    | "split"
    | "grid"
    | "pricing"
    | "link"
    | "dashboard"
    | "search"
    | "workspace"
    | "updates";
  href?: string;
  badge?: string;
  featured?: {
    title: string;
    href: string;
    icon: IconName;
    desc: string;
  };
  items?: Array<{
    title: string;
    href: string;
    icon: IconName;
    desc: string;
  }>;
  mainItems?: Array<{
    title: string;
    href: string;
    icon: IconName;
    color: string;
    desc: string;
  }>;
  sidebar?: {
    title: string;
    footer: string;
    links: Array<{ title: string; href: string; icon: IconName }>;
  };
  tiers?: Array<{
    tier: string;
    price: string;
    desc: string;
    icon: IconName;
    color: string;
    featured?: boolean;
  }>;
}

const NAV_DATA: { navItems: NavItem[] } = {
  navItems: [
    {
      layout: "search",
      trigger: "Search",
    },
    {
      trigger: "Workspace",
      layout: "workspace",
    },
    {
      badge: "3",
      layout: "updates",
      trigger: "Changelog",
      mainItems: [
        {
          title: "v2.4: Edge Functions",
          href: "/updates",
          icon: "Zap",
          color: "text-blue-500",
          desc: "12 hours ago",
        },
        {
          title: "New Python SDK",
          href: "/updates",
          icon: "Terminal",
          color: "text-slate-500",
          desc: "2 days ago",
        },
        {
          title: "Dashboard Redesign",
          href: "/updates",
          icon: "Layout",
          color: "text-purple-500",
          desc: "1 week ago",
        },
      ],
    },
    {
      trigger: "Solutions",
      layout: "featured",
      featured: {
        title: "Pro Engine",
        href: "/pro",
        icon: "Sparkles",
        desc: "Advanced infrastructure tools for teams building high-scale applications.",
      },
      items: [
        {
          title: "Architecture",
          href: "/arch",
          icon: "Layers",
          desc: "Handle millions of requests with sub-ms latency.",
        },
        {
          title: "Templates",
          href: "/templates",
          icon: "Layout",
          desc: "Pre-built, production-ready UI components.",
        },
        {
          title: "Documentation",
          href: "/docs",
          icon: "Library",
          desc: "Integration guides for your entire stack.",
        },
      ],
    },
    {
      trigger: "Resources",
      layout: "split",
      mainItems: [
        {
          title: "Engineering Blog",
          href: "/blog",
          icon: "BookOpen",
          color: "text-emerald-500",
          desc: "Deep dives into distributed systems.",
        },
        {
          title: "Video Tutorials",
          href: "/tutorials",
          icon: "PlayCircle",
          color: "text-red-500",
          desc: "Watch how to deploy global clusters.",
        },
        {
          title: "API Reference",
          href: "/api",
          icon: "Code2",
          color: "text-sky-500",
          desc: "Full REST and GraphQL documentation.",
        },
      ],
      sidebar: {
        title: "Connect",
        footer: "Engine v4.2 is now live with edge caching.",
        links: [
          {
            title: "Developer Discord",
            href: "/community",
            icon: "MessageSquare",
          },
          { title: "Global Meetups", href: "/events", icon: "Globe" },
          { title: "Trust Center", href: "/security", icon: "ShieldCheck" },
          { title: "Global Search", href: "/search", icon: "Search" },
        ],
      },
    },
    {
      trigger: "Platform",
      layout: "grid",
      items: [
        {
          title: "API Reference",
          href: "/",
          icon: "Code2",
          desc: "Explore our REST and GraphQL endpoints.",
        },
        {
          title: "Community",
          href: "/",
          icon: "Users",
          desc: "Join over 50,000 developers on Discord.",
        },
        {
          title: "Search",
          href: "/",
          icon: "Search",
          desc: "Find snippets across our ecosystem.",
        },
        {
          title: "Security",
          href: "/",
          icon: "ShieldCheck",
          desc: "Enterprise-grade compliance.",
        },
      ],
    },
    {
      trigger: "Pricing",
      layout: "pricing",
      tiers: [
        {
          tier: "Starter",
          price: "Free",
          desc: "For side projects.",
          icon: "Zap",
          color: "text-orange-500",
        },
        {
          tier: "Pro",
          price: "$49",
          desc: "For growing teams.",
          icon: "Trophy",
          color: "text-yellow-500",
          featured: true,
        },
        {
          tier: "Enterprise",
          price: "Custom",
          desc: "For massive scale.",
          icon: "Building2",
          color: "text-blue-500",
        },
      ],
    },
    {
      layout: "dashboard",
      trigger: "System Status",
      mainItems: [
        {
          title: "API Gateway",
          href: "/status",
          icon: "Activity",
          color: "text-emerald-500",
          desc: "Operational - 99.9% uptime",
        },
        {
          title: "Edge Network",
          href: "/status",
          icon: "Globe",
          color: "text-emerald-500",
          desc: "Operational - 12ms avg",
        },
        {
          title: "Database",
          href: "/status",
          icon: "Database",
          color: "text-amber-500",
          desc: "Degraded Performance",
        },
      ],
    },
    {
      trigger: "About",
      layout: "link",
      href: "/",
    },
  ],
};

const IconRenderer = ({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) => {
  const Icon = Icons[name] as LucideIcon;
  return Icon ? <Icon className={className} /> : null;
};

function NavUpdatesLayout({ nav }: { nav: NavItem }) {
  return (
    <div className="w-80 p-4">
      <div className="flex items-center justify-between mb-4 px-1">
        <h4 className="text-xs font-bold uppercase tracking-tight">
          Recent Updates
        </h4>
        <Link
          href="/blog"
          className="text-[10px] text-blue-600 font-bold hover:underline"
        >
          Subscribe
        </Link>
      </div>
      <div className="space-y-4">
        {nav.mainItems?.map((item, i) => (
          <Link
            key={i}
            href={item.href}
            className="group flex gap-3 items-start"
          >
            <div
              className={cn(
                "p-2 rounded-lg group-hover:shadow-sm transition-all border border-transparent"
              )}
            >
              <IconRenderer
                name={item.icon}
                className={cn("w-4 h-4", item.color)}
              />
            </div>
            <div>
              <div className="text-xs font-bold group-hover:text-blue-600 transition-colors">
                {item.title}
              </div>
              <p className="text-[10px] text-muted-foreground">{item.desc}</p>
            </div>
          </Link>
        ))}
      </div>
      <button className="w-full mt-5 py-2 text-[11px] font-bold border rounded-lg transition-colors">
        View Full Roadmap
      </button>
    </div>
  );
}

function NavSearchLayout() {
  const [query, setQuery] = useState("");
  const recent = ["Deployment API", "Webhooks", "Tailwind Config"];

  return (
    <div className="w-80 md:w-100 p-4">
      <div className="relative group">
        <Icons.Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
        <input
          type="text"
          placeholder="Search documentation..."
          className="w-full bg-muted/50 border rounded-lg py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="mt-4">
        <h4 className="text-[10px] font-bold uppercase text-muted-foreground px-2 mb-2">
          Recent Searches
        </h4>
        <div className="flex flex-col gap-1">
          {recent.map((item) => (
            <button
              key={item}
              className="flex items-center gap-3 px-2 py-1.5 rounded-md hover:bg-accent text-sm text-left transition-colors"
            >
              <Icons.Clock className="w-3 h-3 text-muted-foreground" />
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 pt-3 border-t flex items-center justify-between text-[10px] text-muted-foreground px-2">
        <span>
          Press <kbd className="border px-1 rounded bg-muted">⌘</kbd>{" "}
          <kbd className="border px-1 rounded bg-muted">K</kbd> to search
          anywhere
        </span>
      </div>
    </div>
  );
}

function NavWorkspaceLayout() {
  return (
    <div className="w-80 md:w-110 p-4">
      <div className="flex items-center gap-4 p-3 bg-primary/5 border border-primary/10 rounded-xl mb-4">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">
          JD
        </div>
        <div className="flex-1 overflow-hidden">
          <p className="text-sm font-bold truncate">
            John&apos;s Personal Workspace
          </p>
          <p className="text-[10px] text-muted-foreground">
            Free Plan · 2 Members
          </p>
        </div>
        <Icons.Settings className="w-4 h-4 text-muted-foreground cursor-pointer hover:rotate-90 transition-transform duration-300" />
      </div>

      <h4 className="text-[10px] font-bold uppercase text-muted-foreground px-2 mb-2">
        Active Projects
      </h4>
      <div className="grid grid-cols-1 gap-2">
        {[
          { name: "Marketing-Site-v2", status: "deployed", time: "2m ago" },
          { name: "E-Commerce-App", status: "building", time: "Running..." },
        ].map((proj) => (
          <div
            key={proj.name}
            className="flex items-center justify-between p-2 rounded-lg border hover:bg-accent/50 cursor-pointer transition-all"
          >
            <div className="flex items-center gap-3">
              <Icons.Folder className="w-4 h-4 text-blue-500" />
              <span className="text-xs font-medium">{proj.name}</span>
            </div>
            <span
              className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase ${
                proj.status === "deployed"
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              {proj.status}
            </span>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-2 border-2 border-dashed rounded-lg text-xs font-bold text-muted-foreground hover:border-primary hover:text-primary transition-all">
        + Create New Project
      </button>
    </div>
  );
}

function NavDashboardLayout({ nav }: { nav: NavItem }) {
  return (
    <div className="w-100 lg:w-140 p-4">
      <div className="flex items-center justify-between mb-4 px-2">
        <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
          Live Infrastructure
        </h4>
        <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-[10px] font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          All Systems Go
        </div>
      </div>
      <div className="grid gap-3">
        {nav.mainItems?.map((item, i) => (
          <Link
            key={i}
            href={item.href}
            className="group flex items-start gap-4 p-3 rounded-xl border bg-card hover:bg-accent/50 transition-all"
          >
            <div className="p-2 rounded-lg bg-background border group-hover:border-primary/30 transition-colors">
              <IconRenderer
                name={item.icon}
                className={`w-5 h-5 ${item.color}`}
              />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold">{item.title}</span>
                <Icons.ArrowUpRight className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all" />
              </div>
              <p className="text-xs text-muted-foreground line-clamp-1">
                {item.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t flex items-center justify-between px-2">
        <div className="text-[10px] text-muted-foreground italic">
          Last incident reported 4 days ago
        </div>
        <Link
          href="/changelog"
          className="text-[10px] font-bold text-blue-600 hover:underline"
        >
          View Changelog
        </Link>
      </div>
    </div>
  );
}

function SubChildLink({
  href,
  title,
  icon,
}: {
  href: string;
  title: string;
  icon: React.ReactNode;
}) {
  return (
    <Link href={href} passHref>
      <NavigationMenuLink className="group flex items-center gap-2 rounded-md p-2 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground outline-none">
        {icon}
        {title}
        <Icons.ChevronRight className="h-3 w-3 ml-auto opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
      </NavigationMenuLink>
    </Link>
  );
}

function NavLinkLayout({ nav }: { nav: NavItem }) {
  return (
    <NavigationMenuItem>
      <Link href={nav.href || "/"} passHref>
        <NavigationMenuLink className={navigationMenuTriggerStyle()}>
          {nav.trigger}
        </NavigationMenuLink>
      </Link>
    </NavigationMenuItem>
  );
}

function NavFeaturedLayout({ nav }: { nav: NavItem }) {
  if (!nav.featured) return null;
  return (
    <ul className="grid w-100 gap-3 p-4 md:w-125 md:grid-cols-[.75fr_1fr] lg:w-150">
      <li className="row-span-3">
        <NavigationMenuLink asChild>
          <Link
            href={nav.featured.href}
            className="flex h-full w-full select-none flex-col justify-end rounded-xl bg-linear-to-tr from-blue-600/10 to-purple-600/10 p-6 no-underline outline-none border border-blue-500/20 transition-all hover:shadow-md"
          >
            <IconRenderer
              name={nav.featured.icon}
              className="h-6 w-6 mb-4 text-blue-500"
            />
            <div className="text-lg font-bold leading-none mb-2">
              {nav.featured.title}
            </div>
            <p className="text-xs leading-snug text-muted-foreground">
              {nav.featured.desc}
            </p>
          </Link>
        </NavigationMenuLink>
      </li>
      {nav.items?.map((item, i) => (
        <NavigationMenuListItem
          key={i}
          href={item.href}
          title={item.title}
          icon={<IconRenderer name={item.icon} className="w-4 h-4" />}
        >
          {item.desc}
        </NavigationMenuListItem>
      ))}
    </ul>
  );
}

function NavSplitLayout({ nav }: { nav: NavItem }) {
  return (
    <div className="grid w-100 md:w-125 lg:w-160 grid-cols-[1fr_240px]">
      <div className="p-4 grid">
        <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-2">
          Learn
        </h4>
        <ul className="grid gap-2">
          {nav.mainItems?.map((item, i) => (
            <NavigationMenuListItem
              key={i}
              href={item.href}
              title={item.title}
              icon={
                <IconRenderer
                  name={item.icon}
                  className={`w-4 h-4 ${item.color}`}
                />
              }
            >
              {item.desc}
            </NavigationMenuListItem>
          ))}
        </ul>
      </div>
      <div className="bg-muted/30 border-l p-4 flex flex-col gap-4">
        <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          {nav.sidebar?.title}
        </h4>
        <div className="flex flex-col gap-1">
          {nav.sidebar?.links.map((link, i) => (
            <SubChildLink
              key={i}
              href={link.href}
              title={link.title}
              icon={<IconRenderer name={link.icon} className="w-3 h-3" />}
            />
          ))}
        </div>
        <div className="mt-auto p-4 bg-background border rounded-lg shadow-sm">
          <p className="text-[10px] font-semibold mb-1">Update</p>
          <p className="text-[10px] text-muted-foreground leading-tight">
            {nav.sidebar?.footer}
          </p>
        </div>
      </div>
    </div>
  );
}

function NavGridLayout({ nav }: { nav: NavItem }) {
  return (
    <ul className="grid w-100 gap-2 p-4 md:w-125 md:grid-cols-2 lg:w-137.5">
      {nav.items?.map((item, i) => (
        <NavigationMenuListItem
          key={i}
          href={item.href}
          title={item.title}
          icon={<IconRenderer name={item.icon} className="w-4 h-4" />}
        >
          {item.desc}
        </NavigationMenuListItem>
      ))}
    </ul>
  );
}

function NavPricingLayout({ nav }: { nav: NavItem }) {
  return (
    <div className="w-125 lg:w-150 p-4">
      <div className="grid grid-cols-3 gap-3">
        {nav.tiers?.map((tier, i) => (
          <PricingCard
            key={i}
            tier={tier.tier}
            price={tier.price}
            desc={tier.desc}
            featured={tier.featured}
            icon={<IconRenderer name={tier.icon} className={tier.color} />}
          />
        ))}
      </div>
      <div className="mt-4 p-3 bg-muted/50 rounded-xl flex items-center justify-between border border-dashed">
        <div className="flex items-center gap-3">
          <Icons.CreditCard className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs font-medium">
            Usage-based billing starts at $0.01/GB
          </span>
        </div>
        <Link
          href="/pricing"
          className="text-xs font-bold text-blue-600 flex items-center gap-1 hover:underline"
        >
          View all plans <Icons.ChevronRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}

function PricingCard({
  tier,
  desc,
  icon,
  price,
  featured,
}: {
  tier: string;
  desc: string;
  price: string;
  featured?: boolean;
  icon: React.ReactNode;
}) {
  return (
    <div
      className={`p-4 rounded-xl border flex flex-col gap-2 transition-all hover:shadow-md ${
        featured
          ? "bg-blue-50/50 border-blue-200 ring-1 ring-blue-100"
          : "bg-card"
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="p-1.5 rounded-lg bg-background border">{icon}</div>
        {featured && (
          <span className="text-[8px] font-black uppercase tracking-tighter bg-blue-500 text-white px-1.5 py-0.5 rounded-full">
            Best Value
          </span>
        )}
      </div>
      <div>
        <div className="text-sm font-bold">{tier}</div>
        <div className="text-lg font-black">{price}</div>
      </div>
      <p className="text-[10px] text-muted-foreground leading-tight">{desc}</p>
    </div>
  );
}

export default function DesignPlayground() {
  return (
    <div className="min-h-screen bg-background p-10 flex flex-col items-center">
      <header className="relative flex items-center justify-between w-full max-w-7xl p-4 border rounded-2xl bg-card shadow-sm">
        <div className="flex items-center gap-10">
          <div className="font-black text-xl tracking-tighter uppercase italic">
            Engine.
          </div>

          <NavigationMenu>
            <NavigationMenuList className="flex-wrap gap-2">
              {NAV_DATA.navItems.map((nav, idx) => {
                if (nav.layout === "link") {
                  return <NavLinkLayout key={idx} nav={nav} />;
                }

                return (
                  <NavigationMenuItem key={idx}>
                    <NavigationMenuTrigger>{nav.trigger}</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      {nav.layout === "pricing" && (
                        <NavPricingLayout nav={nav} />
                      )}
                      {nav.layout === "updates" && (
                        <NavUpdatesLayout nav={nav} />
                      )}
                      {nav.layout === "featured" && (
                        <NavFeaturedLayout nav={nav} />
                      )}
                      {nav.layout === "dashboard" && (
                        <NavDashboardLayout nav={nav} />
                      )}
                      {nav.layout === "search" && <NavSearchLayout />}
                      {nav.layout === "grid" && <NavGridLayout nav={nav} />}
                      {nav.layout === "workspace" && <NavWorkspaceLayout />}
                      {nav.layout === "split" && <NavSplitLayout nav={nav} />}
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
            <NavigationMenuIndicator />
          </NavigationMenu>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-sm font-bold bg-foreground text-background px-5 py-2 rounded-xl transition-all hover:opacity-90 active:scale-95">
            Get Started
          </button>
        </div>
      </header>
    </div>
  );
}
