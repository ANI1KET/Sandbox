"use client";

import {
  Sun,
  Moon,
  List,
  Layers,
  Square,
  Command,
  RadioIcon,
  CheckSquare,
  AlertCircle,
  MousePointer2,
  LayoutDashboard,
  TextCursorInput,
  RectangleEllipsis,
  TextCursorInputIcon,
} from "lucide-react";
import { useState } from "react";
import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";

import CardLab from "@/lab/card.lab";
import FormLab from "@/lab/form.lab";
import TabsLab from "@/lab/tabs.lab";
import AlertLab from "@/lab/alert.lab";
import BadgeLab from "@/lab/badge.lab";
import InputLab from "@/lab/input.lab";
import RadioLab from "@/lab/radio.lab";
import SheetLab from "@/lab/sheet.lab";
import ButtonLab from "@/lab/button.lab";
import SelectLab from "@/lab/select.lab";
import DialogLab from "@/lab/dialog.lab";
import SliderLab from "@/lab/slider.lab";
import SwitchLab from "@/lab/switch.lab";
import ToggleLab from "@/lab/toggle.lab";
import CommandLab from "@/lab/command.lab";
import PopoverLab from "@/lab/popover.lab";
import TooltipLab from "@/lab/tooltip.lab";
import CheckboxLab from "@/lab/checkbox.lab";
import CarouselLab from "@/lab/carousel.lab";
import TextareaLab from "@/lab/textarea.lab";
import ComboboxLab from "@/lab/combobox.lab";
import AccordionLab from "@/lab/accordion.lab";
import SeparatorLab from "@/lab/separator.lab";
import SidebarLab from "@/lab/menu-selector.lab";
import BreadcrumbLab from "@/lab/breadcrumb.lab";
import ScrollAreaLab from "@/lab/scroll-area.lab";
import AlertDialogLab from "@/lab/alert-dialog.lab";
import MultiSelectLab from "@/lab/multi-select.lab";
import ToggleGroupLab from "@/lab/toggle-group.lab";
import DropdownMenuLab from "@/lab/dropdown-menu.lab";
import TextareaGroupLab from "@/lab/textarea-group.lab";
import CompositeInputLab from "@/lab/composite-input.lab";
import NavigationMenuLab from "@/lab/navigation-menu.lab";

const MainLabShell = () => {
  const { setTheme, resolvedTheme } = useTheme();
  const [activeTab, setActiveTab] = useState("navigation-menu");

  const menuItems = [
    { id: "accordion", name: "Accordion", icon: <List size={18} /> },
    { id: "alert", name: "Alert", icon: <AlertCircle size={18} /> },
    { id: "alert-dialog", name: "Alert Dialog", icon: <Layers size={18} /> },
    { id: "badge", name: "Badge", icon: <Square size={18} /> },
    { id: "breadcrumb", name: "Breadcrumb", icon: <MousePointer2 size={18} /> },
    { id: "button", name: "Button", icon: <MousePointer2 size={18} /> },
    { id: "card", name: "Card", icon: <CheckSquare size={18} /> },
    { id: "carousel", name: "Carousel", icon: <CheckSquare size={18} /> },
    { id: "checkbox", name: "Checkbox", icon: <CheckSquare size={18} /> },
    { id: "combobox", name: "Combobox", icon: <Command size={18} /> },
    { id: "command", name: "Command", icon: <Command size={18} /> },
    {
      id: "composite-input",
      name: "Composite Input",
      icon: <TextCursorInputIcon size={18} />,
    },
    { id: "dialog", name: "Dialog", icon: <Command size={18} /> },
    { id: "dropdown-menu", name: "Dropdown Menu", icon: <Command size={18} /> },
    { id: "form", name: "Form", icon: <Command size={18} /> },
    { id: "input", name: "Input", icon: <TextCursorInput size={18} /> },
    {
      id: "multi-select",
      name: "Multi Select",
      icon: <TextCursorInput size={18} />,
    },
    {
      id: "menu-selector",
      name: "Menu Selector",
      icon: <TextCursorInput size={18} />,
    },
    {
      id: "navigation-menu",
      name: "Navigation Menu",
      icon: <TextCursorInput size={18} />,
    },
    { id: "popover", name: "Popover", icon: <RectangleEllipsis size={18} /> },
    { id: "radio", name: "Radio", icon: <RadioIcon size={18} /> },
    { id: "scroll-area", name: "scroll-area", icon: <List size={18} /> },
    { id: "select", name: "Select", icon: <List size={18} /> },
    { id: "separator", name: "Separator", icon: <List size={18} /> },
    { id: "sheet", name: "Sheet", icon: <List size={18} /> },
    { id: "slider", name: "Slider", icon: <List size={18} /> },
    { id: "switch", name: "Switch", icon: <List size={18} /> },
    { id: "tabs", name: "Tabs", icon: <List size={18} /> },
    { id: "textarea", name: "Textarea", icon: <List size={18} /> },
    { id: "textarea-group", name: "Textarea-group", icon: <List size={18} /> },
    { id: "toggle", name: "Toggle", icon: <List size={18} /> },
    { id: "toggle-group", name: "Toggle Group", icon: <List size={18} /> },
    { id: "tooltip", name: "Tooltip", icon: <List size={18} /> },
  ];

  return (
    <div className="flex h-screen w-full transition-colors duration-500 overflow-hidden">
      {/* --- SIDEBAR --- */}
      <aside className="w-72 border-r flex flex-col p-6 transition-colors duration-500">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="p-2 bg-btn-primary rounded-xl">
            <LayoutDashboard size={20} />
          </div>
          <h1 className="text-xl font-black italic tracking-tighter">UI Lab</h1>
        </div>

        <nav className="flex-1 space-y-2 overflow-auto no-scrollbar">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-4 px-2">
            Components
          </p>

          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all active:scale-95",
                activeTab === item.id
                  ? "bg-btn-primary text-white shadow-lg shadow-btn-primary/20"
                  : "text-slate-500 hover:bg-btn-primary/10 hover:text-btn-primary"
              )}
            >
              {item.icon}
              {item.name}
            </button>
          ))}
        </nav>

        {/* Theme Toggle in Sidebar */}
        <button
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          className="mt-auto flex items-center justify-between p-4 rounded-2xl border transition-all bg-slate-100 border-slate-200 text-blue-600 dark:bg-slate-800 dark:border-slate-700 dark:text-yellow-400"
        >
          <span className="text-xs font-black uppercase tracking-widest opacity-70">
            {resolvedTheme === "dark" ? "Dark Mode" : "Light Mode"}
          </span>
          {resolvedTheme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 overflow-y-auto no-scrollbar">
        {activeTab === "alert" && <AlertLab />}
        {activeTab === "card" && <CardLab />}
        {activeTab === "tabs" && <TabsLab />}
        {activeTab === "form" && <FormLab />}
        {activeTab === "badge" && <BadgeLab />}
        {activeTab === "input" && <InputLab />}
        {activeTab === "radio" && <RadioLab />}
        {activeTab === "sheet" && <SheetLab />}
        {activeTab === "button" && <ButtonLab />}
        {activeTab === "select" && <SelectLab />}
        {activeTab === "dialog" && <DialogLab />}
        {activeTab === "slider" && <SliderLab />}
        {activeTab === "switch" && <SwitchLab />}
        {activeTab === "toggle" && <ToggleLab />}
        {activeTab === "tooltip" && <TooltipLab />}
        {activeTab === "popover" && <PopoverLab />}
        {activeTab === "command" && <CommandLab />}
        {activeTab === "carousel" && <CarouselLab />}
        {activeTab === "textarea" && <TextareaLab />}
        {activeTab === "checkbox" && <CheckboxLab />}
        {activeTab === "combobox" && <ComboboxLab />}
        {activeTab === "separator" && <SeparatorLab />}
        {activeTab === "accordion" && <AccordionLab />}
        {activeTab === "menu-selector" && <SidebarLab />}
        {activeTab === "breadcrumb" && <BreadcrumbLab />}
        {activeTab === "scroll-area" && <ScrollAreaLab />}
        {activeTab === "toggle-group" && <ToggleGroupLab />}
        {/* {activeTab === "alert-dialog" && <AlertDialogLab />} */}
        {activeTab === "multi-select" && <MultiSelectLab />}
        {activeTab === "dropdown-menu" && <DropdownMenuLab />}
        {activeTab === "textarea-group" && <TextareaGroupLab />}
        {activeTab === "navigation-menu" && <NavigationMenuLab />}
        {/* {activeTab === "composite-input" && <CompositeInputLab />} */}

        {![
          "card",
          "form",
          "tabs",
          "alert",
          "badge",
          "input",
          "sheet",
          "radio",
          "button",
          "select",
          "switch",
          "slider",
          "toggle",
          "dialog",
          "command",
          "popover",
          "tooltip",
          "carousel",
          "textarea",
          "checkbox",
          "combobox",
          "accordion",
          "separator",
          "breadcrumb",
          "scroll-area",
          "toggle-group",
          "alert-dialog",
          "multi-select",
          "menu-selector",
          "dropdown-menu",
          "textarea-group",
          "composite-input",
          "navigation-menu",
        ].includes(activeTab) && (
          <div className="h-full flex flex-col items-center justify-center opacity-20">
            <Layers size={80} />
            <h2 className="text-2xl font-black mt-4 uppercase italic">
              Coming Soon
            </h2>
          </div>
        )}
      </main>
    </div>
  );
};

export default MainLabShell;
