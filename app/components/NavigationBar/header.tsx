"use client";

import Link from "next/link";
import * as React from "react";
import {
  ChevronRight,
  ChevronLeft,
  User,
  Plus,
  Menu,
  Home,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// --- TYPES ---

interface SubFeature {
  name: string;
  description: string;
  routingPath: string;
}

interface MenuItem {
  name: string;
  description: string;
  subFeatures?: SubFeature[];
}

// --- DATA ---

const rentalItems: MenuItem[] = [
  {
    name: "Rooms",
    description:
      "Private and shared room rentals for students and professionals",
    subFeatures: [
      {
        name: "Find Shared Rooms",
        routingPath: "/rooms/shared",
        description: "Discover available shared living spaces",
      },
      {
        name: "Find Your Room Partner or Roommate",
        routingPath: "/rooms/partners",
        description: "Connect with compatible roommates",
      },
      {
        name: "Feature Your Room",
        routingPath: "/rooms/list",
        description: "List and showcase your available room",
      },
    ],
  },
  {
    name: "Hostels",
    description: "Affordable hostel accommodations for students",
    subFeatures: [],
  },
  {
    name: "Apartments",
    description: "Modern furnished and unfurnished apartments",
    subFeatures: [],
  },
];

const listingItems: MenuItem[] = [
  {
    name: "Room Rental Assistance",
    description:
      "Expert guidance to list your room or find the perfect shared space",
    subFeatures: [
      {
        routingPath: "/assistance/owners",
        name: "For Room Owners",
        description: "Professional assistance to list and market",
      },
      {
        routingPath: "/assistance/tenants",
        name: "For Tenants",
        description: "Personalized help finding ideal rooms",
      },
    ],
  },
  {
    name: "Hostel Advisory",
    description:
      "Comprehensive hostel listing and booking consultation services",
    subFeatures: [
      {
        routingPath: "/hostel/owners",
        name: "For Hostel Owners",
        description: "Management support for listing and operations",
      },
      {
        routingPath: "/hostel/guests",
        name: "For Guests",
        description: "Recommendations for budget-friendly hostels",
      },
    ],
  },
  {
    name: "Apartment Consulting",
    description:
      "Professional apartment rental advisory for owners and renters",
    subFeatures: [
      {
        routingPath: "/apartment/owners",
        name: "For Apartment Owners",
        description: "Guidance on pricing and marketing",
      },
      {
        routingPath: "/apartment/renters",
        name: "For Renters",
        description: "Assistance to find apartments for families",
      },
    ],
  },
  {
    name: "Vehicle Rental Guidance",
    description:
      "Complete vehicle rental solutions for fleet owners and renters",
    subFeatures: [
      {
        routingPath: "/vehicle/owners",
        name: "For Vehicle Owners",
        description: "Business setup for vehicle rental operations",
      },
      {
        routingPath: "/vehicle/renters",
        name: "For Renters",
        description: "Help finding reliable cars and bikes",
      },
    ],
  },
  {
    name: "Land Sale Consulting",
    description:
      "Expert advisory services for land sellers and prospective buyers",
    subFeatures: [
      {
        routingPath: "/land/sellers",
        name: "For Land Sellers",
        description: "Valuation and marketing for land sales",
      },
      {
        routingPath: "/land/buyers",
        name: "For Buyers",
        description: "Due diligence and negotiation guidance",
      },
    ],
  },
  {
    name: "House Sale Advisory",
    description: "Comprehensive consultation for house sellers and home buyers",
    subFeatures: [
      {
        routingPath: "/house/sellers",
        name: "For House Sellers",
        description: "Pricing strategy and legal documentation",
      },
      {
        routingPath: "/house/buyers",
        name: "For Buyers",
        description: "Property inspection and purchase process",
      },
    ],
  },
];

// --- COMPONENTS ---
function NavItemVisual({
  title,
  isHeader,
  description,
  hasChildren,
}: {
  title: string;
  isHeader?: boolean;
  description?: string;
  hasChildren?: boolean;
}) {
  return (
    <div
      className={cn(
        "group flex items-start gap-3 w-full transition-all",
        isHeader ? "p-0" : "p-3 hover:bg-accent rounded-lg"
      )}
    >
      {!isHeader && (
        <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 mt-2" />
      )}
      <div className="flex-1 flex items-center justify-between text-left">
        <div className="flex flex-col gap-0.5">
          <span
            className={cn(
              "font-bold leading-tight",
              isHeader
                ? "text-[10px] uppercase tracking-[0.15em] text-muted-foreground"
                : "text-sm text-foreground group-hover:text-primary"
            )}
          >
            {title}
          </span>
          {description && !isHeader && (
            <p className="text-[11px] text-muted-foreground line-clamp-1">
              {description}
            </p>
          )}
        </div>
        {hasChildren && (
          <ChevronRight
            size={14}
            className="text-muted-foreground group-hover:translate-x-1 transition-transform"
          />
        )}
      </div>
    </div>
  );
}

/**
 * Scalable Section for Mobile (Accordion Item)
 */
function MobileSection({ label, items }: { label: string; items: MenuItem[] }) {
  const [activeItem, setActiveItem] = React.useState<string | null>(null);

  return (
    <AccordionItem value={label} className="border-none">
      <AccordionTrigger className="hover:no-underline py-4">
        <span className="text-[11px] font-black uppercase tracking-[0.2em] text-foreground/70">
          {label}
        </span>
      </AccordionTrigger>
      <AccordionContent className="flex flex-col gap-1 px-1">
        {items.map((item) => {
          if (activeItem && activeItem !== item.name) return null;

          if (activeItem === item.name) {
            return (
              <div
                key={item.name}
                className="animate-in slide-in-from-right-4 duration-300"
              >
                <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-xl border border-primary/10 mb-2">
                  <button
                    onClick={() => setActiveItem(null)}
                    className="flex items-center gap-1 text-[10px] font-bold text-primary uppercase"
                  >
                    <ChevronLeft size={14} /> Back
                  </button>
                  <Separator
                    orientation="vertical"
                    className="h-4 bg-primary/20"
                  />
                  <NavItemVisual title={item.name} isHeader />
                </div>
                {item.subFeatures?.map((sub) => (
                  <Link key={sub.name} href={sub.routingPath} className="block">
                    <NavItemVisual
                      title={sub.name}
                      description={sub.description}
                    />
                  </Link>
                ))}
              </div>
            );
          }

          return (
            <button
              key={item.name}
              className="w-full"
              onClick={() =>
                item.subFeatures?.length ? setActiveItem(item.name) : null
              }
            >
              <NavItemVisual
                title={item.name}
                description={item.description}
                hasChildren={!!item.subFeatures?.length}
              />
            </button>
          );
        })}
      </AccordionContent>
    </AccordionItem>
  );
}

/**
 * Desktop Dropdown Component
 */

function ListItemContent({
  title,
  description,
  hasChildren,
  isHeader,
}: {
  title: string;
  description?: string;
  hasChildren?: boolean;
  isHeader?: boolean;
}) {
  return (
    <div
      className={cn(
        "group flex items-start gap-3 rounded-md transition-all w-full",
        isHeader ? "p-0" : "p-3 hover:bg-accent"
      )}
    >
      {!isHeader && (
        <div className="h-2 w-2 rounded-full bg-primary shrink-0 mt-1.5" />
      )}
      <div className="flex-1 flex items-center justify-between gap-4">
        <div className="flex flex-col gap-0.5 text-left">
          <div
            className={cn(
              "font-bold leading-tight transition-colors",
              isHeader
                ? "text-[11px] text-foreground uppercase tracking-widest"
                : "text-sm text-foreground group-hover:text-primary"
            )}
          >
            {title}
          </div>
          {description && !isHeader && (
            <p className="text-[11px] leading-relaxed text-muted-foreground line-clamp-2">
              {description}
            </p>
          )}
        </div>
        {hasChildren && !isHeader && (
          <ChevronRight
            size={14}
            className="text-muted-foreground shrink-0 group-hover:translate-x-1 transition-transform"
          />
        )}
      </div>
    </div>
  );
}

function DesktopDropdown({
  label,
  items,
}: {
  label: string;
  items: MenuItem[];
}) {
  const [activeSubMenu, setActiveSubMenu] = React.useState<MenuItem | null>(
    null
  );

  return (
    <NavigationMenuItem onPointerLeave={() => setActiveSubMenu(null)}>
      <NavigationMenuTrigger className="bg-transparent uppercase text-xs font-bold tracking-widest hover:text-primary transition-colors">
        {label}
      </NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="p-4 w-max min-w-70 max-w-137.5 bg-popover rounded-lg border shadow-xl overflow-hidden">
          {!activeSubMenu ? (
            <div className="animate-in fade-in slide-in-from-left-2 duration-200">
              <p className="text-[10px] font-bold text-muted-foreground uppercase mb-3 px-3 tracking-widest">
                {label}
              </p>
              <ul
                className={cn(
                  "grid gap-1",
                  items.length > 4 ? "md:grid-cols-2" : "grid-cols-1"
                )}
              >
                {items.map((item) => (
                  <li key={item.name}>
                    {item.subFeatures && item.subFeatures.length > 0 ? (
                      <button
                        className="w-full"
                        onClick={() => setActiveSubMenu(item)}
                      >
                        <ListItemContent
                          title={item.name}
                          description={item.description}
                          hasChildren
                        />
                      </button>
                    ) : (
                      <NavigationMenuLink asChild>
                        <Link href="#">
                          <ListItemContent
                            title={item.name}
                            description={item.description}
                          />
                        </Link>
                      </NavigationMenuLink>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-right-2 duration-200">
              <div className="flex items-center gap-2 mb-3 px-3 border-b pb-2">
                <button
                  onClick={() => setActiveSubMenu(null)}
                  className="flex items-center gap-0.5 text-[11px] font-bold text-primary uppercase hover:opacity-70 transition-opacity"
                >
                  <ChevronLeft size={16} /> Back
                </button>
                <span className="text-muted-foreground/30 font-light">|</span>
                <span className="text-sm font-bold text-foreground leading-tight">
                  {activeSubMenu.name}
                </span>
              </div>
              <ul className="grid grid-cols-1 gap-1">
                {activeSubMenu.subFeatures?.map((sub) => (
                  <li key={sub.name}>
                    <NavigationMenuLink asChild>
                      <Link href={sub.routingPath}>
                        <ListItemContent
                          title={sub.name}
                          description={sub.description}
                        />
                      </Link>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}

// --- MAIN HEADER ---

export default function Header({children}:{children:React.ReactNode}) {
  return (
    <header className="fixed top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 mx-auto max-w-7xl">
        {/* MOBILE MENU TRIGGER */}
        <div className="flex md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" className="mr-2">
                <Menu size={22} />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-[85vw] max-w-90 p-0 flex flex-col"
            >
              <div className="p-6 border-b">
                <SheetHeader className="text-left">
                  <SheetTitle className="text-xl font-bold tracking-tighter">
                    <span className="text-primary">Afno</span>Property
                  </SheetTitle>
                  <SheetDescription className="text-[11px]">
                    Real estate & rental marketplace
                  </SheetDescription>
                </SheetHeader>
              </div>
              <ScrollArea className="flex-1 px-6">
                <Accordion type="single" collapsible className="w-full">
                  <MobileSection label="Rentals" items={rentalItems} />
                  <MobileSection
                    label="Listing Services"
                    items={listingItems}
                  />
                </Accordion>
                <div className="mt-6 space-y-2">
                  <Button
                    className="w-full justify-start gap-2 rounded-xl"
                    variant="outline"
                  >
                    <Plus size={16} /> List Your Property
                  </Button>
                </div>
              </ScrollArea>
              <div className="p-6 border-t bg-muted/30">
                <Button className="w-full rounded-xl gap-2 font-bold">
                  <User size={16} /> Sign In
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* BRAND LOGO */}
        <Link href="/" className="flex items-center gap-1 shrink-0">
          <div className="bg-primary p-1 rounded-lg">
            <Home size={18} className="text-white" />
          </div>
          <span className="text-xl font-black tracking-tighter">
            <span className="text-primary">Afno</span>Property
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList className="gap-2">
            <DesktopDropdown label="Rentals" items={rentalItems} />
            <DesktopDropdown label="Listing Services" items={listingItems} />
          </NavigationMenuList>
        </NavigationMenu>

        {/* ACTIONS */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            className="hidden lg:flex font-bold text-[11px] uppercase tracking-wider text-primary hover:bg-primary/5"
          >
            <Plus size={16} className="mr-1.5" /> Post Item
          </Button>
          <Separator
            orientation="vertical"
            className="hidden lg:block h-6 mx-2"
          />
          <Button
            variant="outline"
            className="rounded-full border-2 hover:border-primary hover:text-primary transition-all"
          >
            <User size={18} />
          </Button>
        </div>
      </div>

      {children}
    </header>
  );
}
