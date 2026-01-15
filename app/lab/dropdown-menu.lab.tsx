"use client";

import * as React from "react";
import {
  Bolt,
  FileText,
  Languages,
  Mail,
  MessageSquare,
  ShieldCheck,
  User,
  Tag,
  AlertCircle,
  Activity,
  Key,
  LogIn,
  History,
  Terminal,
  Globe,
  BookOpen,
  Settings2,
  ShieldAlert,
  Sparkles,
  Layers,
  Code2,
  Copy,
  Check,
  LogOut,
  Github,
  LifeBuoy,
  Cloud,
  Plus,
  PlusCircle,
  CreditCard,
  Settings,
  Keyboard,
  Users,
  UserPlus,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

// --- Configuration & Data ---
const IconMap: Record<string, React.ElementType> = {
  tag: Tag,
  key: Key,
  bolt: Bolt,
  user: User,
  mail: Mail,
  globe: Globe,
  login: LogIn,
  logs: FileText,
  history: History,
  config: Settings2,
  terminal: Terminal,
  sms: MessageSquare,
  error: AlertCircle,
  activity: Activity,
  shield: ShieldCheck,
  languages: Languages,
  translation: BookOpen,
  security: ShieldAlert,
};

const fullManagementData = [
  {
    name: "User Management",
    icon: "user",
    submodules: [
      {
        name: "Users",
        icon: "user",
        permissions: ["View", "Create", "Edit", "Delete"],
      },
      {
        name: "Roles",
        icon: "shield",
        permissions: ["View", "Create", "Edit"],
      },
      { name: "Permissions", icon: "key", permissions: ["View", "Update"] },
    ],
  },
  {
    name: "Log Management",
    icon: "logs",
    submodules: [
      { name: "Login Logs", icon: "key" },
      { name: "Audit Logs", icon: "activity" },
      { name: "API Logs", icon: "bolt" },
      { name: "Error Logs", icon: "error" },
    ],
  },
  {
    name: "Language Management",
    icon: "languages",
    submodules: [
      { name: "Languages", icon: "languages" },
      { name: "Translations", icon: "languages" },
    ],
  },
  {
    name: "System Configs",
    icon: "bolt",
    submodules: [
      { name: "Email Templates", icon: "mail" },
      { name: "SMS Templates", icon: "message-square" },
      { name: "Configs", icon: "bolt" },
    ],
  },
];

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
      className="absolute top-3 right-3 p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all group/btn"
    >
      {copied ? (
        <Check size={14} className="text-green-400" />
      ) : (
        <Copy size={14} className="text-slate-400 group-hover/btn:text-white" />
      )}
    </button>
  );
};

// --- Your Existing Dropdown Logic (UNMODIFIED) ---
const SidebarMenuContent = ({ group }: { group: any }) => {
  const [env, setEnv] = React.useState("prod");
  const [debug, setDebug] = React.useState(true);
  const [maintenance, setMaintenance] = React.useState(false);

  return (
    <DropdownMenuContent side="right" align="start">
      <DropdownMenuLabel>{group.name}</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        {group.submodules.map((sub: any) => {
          const SubIcon = IconMap[sub.icon] || Bolt;
          if (sub.permissions) {
            return (
              <DropdownMenuSub key={sub.name}>
                <DropdownMenuSubTrigger>
                  <SubIcon className="mr-2 h-4 w-4 text-blue-400" />
                  <span>{sub.name}</span>
                </DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent>
                    {sub.permissions.map((p: string) => (
                      <DropdownMenuItem key={p}>
                        <ShieldCheck className="h-3.5 w-3.5 text-green-500" />
                        {p}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
            );
          }
          return (
            <DropdownMenuItem key={sub.name}>
              <SubIcon className="mr-2 h-4 w-4" />
              <span>{sub.name}</span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuLabel>Controls</DropdownMenuLabel>
      <DropdownMenuCheckboxItem checked={debug} onCheckedChange={setDebug}>
        Debug Mode
      </DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem
        checked={maintenance}
        onCheckedChange={setMaintenance}
      >
        Maintenance Mode
      </DropdownMenuCheckboxItem>
      <DropdownMenuSeparator />
      <DropdownMenuRadioGroup value={env} onValueChange={setEnv}>
        <DropdownMenuRadioItem value="dev">Development</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="prod">Production</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  );
};

// --- Main Lab Interface ---
export default function SidebarSystemLab() {
  const [showMore, setShowMore] = React.useState(true);
  const [showEmail, setShowEmail] = React.useState(true);
  const [showMessage, setShowMessage] = React.useState(true);

  const codeSmall = `"use client";

import * as React from "react";
import { Tag, Key, Bolt, Mail, User, Globe, LogIn, History, Terminal,
  BookOpen, Activity, FileText, Settings2, Languages, ShieldAlert,
  ShieldCheck, AlertCircle, MessageSquare, } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuSub, DropdownMenuItem,
  DropdownMenuGroup, DropdownMenuLabel, DropdownMenuPortal,
  DropdownMenuTrigger, DropdownMenuContent, DropdownMenuRadioItem,
  DropdownMenuSeparator, DropdownMenuSubContent, DropdownMenuSubTrigger,
  DropdownMenuRadioGroup, DropdownMenuCheckboxItem } from "@/components/ui/dropdown-menu";

const IconMap: Record<string, React.ElementType> = {
  tag: Tag, key: Key, bolt: Bolt, user: User, mail: Mail, 
  globe: Globe, login: LogIn, logs: FileText, history: History,
  config: Settings2, terminal: Terminal, sms: MessageSquare,
  error: AlertCircle, activity: Activity, shield: ShieldCheck,
  languages: Languages, translation: BookOpen, security: ShieldAlert };

const fullManagementData = [
  {
    name: "User Management",
    icon: "user",
    submodules: [
      {
        name: "Users",
        icon: "user",
        permissions: ["View", "Create", "Edit", "Delete"],
      },
      {
        name: "Roles",
        icon: "shield",
        permissions: ["View", "Create", "Edit"],
      },
      { name: "Permissions", icon: "key", permissions: ["View", "Update"] },
    ],
  },
  {
    name: "Log Management",
    icon: "logs",
    submodules: [
      { name: "Login Logs", icon: "key" },
      { name: "Audit Logs", icon: "activity" },
      { name: "API Logs", icon: "bolt" },
      { name: "Error Logs", icon: "error" },
    ],
  },
  {
    name: "Language Management",
    icon: "languages",
    submodules: [
      { name: "Languages", icon: "languages" },
      { name: "Translations", icon: "languages" },
    ],
  },
  {
    name: "System Configs",
    icon: "bolt",
    submodules: [
      { name: "Email Templates", icon: "mail" },
      { name: "SMS Templates", icon: "message-square" },
      { name: "Configs", icon: "bolt" },
    ],
  },
];

const SidebarMenuContent = ({ group }: { group: any }) => {
  const [env, setEnv] = React.useState("prod");
  const [debug, setDebug] = React.useState(true);
  const [maintenance, setMaintenance] = React.useState(false);

  return (
    <DropdownMenuContent side="right" align="start">
      <DropdownMenuLabel>{group.name}</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        {group.submodules.map((sub: any) => {
          const SubIcon = Bolt;
          if (sub.permissions) {
            return (
              <DropdownMenuSub key={sub.name}>
                <DropdownMenuSubTrigger>
                  <SubIcon className="mr-2 h-4 w-4 text-blue-400" />
                  <span>{sub.name}</span>
                </DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent>
                    {sub.permissions.map((p: string) => (
                      <DropdownMenuItem key={p}>
                        <ShieldCheck className="h-3.5 w-3.5 text-green-500" />
                        {p}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
            );
          }
          return (
            <DropdownMenuItem key={sub.name}>
              <SubIcon className="mr-2 h-4 w-4" />
              <span>{sub.name}</span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuLabel>Controls</DropdownMenuLabel>
      <DropdownMenuCheckboxItem checked={debug} onCheckedChange={setDebug}>
        Debug Mode
      </DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem
        checked={maintenance}
        onCheckedChange={setMaintenance}
      >
        Maintenance Mode
      </DropdownMenuCheckboxItem>
      <DropdownMenuSeparator />
      <DropdownMenuRadioGroup value={env} onValueChange={setEnv}>
        <DropdownMenuRadioItem value="dev">Development</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="prod">Production</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  );
};

export default function SmallSidebar() {
  return (
    <div className="flex w-screen h-screen items-center justify-center">
      <div className="flex flex-col gap-2">
        {fullManagementData.map((group) => {
          const GroupIcon = IconMap[group.icon] || Bolt;
          return (
            <DropdownMenu key={group.name}>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <GroupIcon size={20} />
                </Button>
              </DropdownMenuTrigger>
              <SidebarMenuContent group={group} />
            </DropdownMenu>
          );
        })}
      </div>
    </div>
  );
}`;

  const codeLarge = `"use client";
  
import { Tag, Key, Bolt, Mail, User, Globe, LogIn, History, Terminal,
  BookOpen, Activity, FileText, Settings2, Languages, ShieldAlert,
  ShieldCheck, AlertCircle, MessageSquare } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuSub, DropdownMenuItem, DropdownMenuGroup,
  DropdownMenuLabel, DropdownMenuPortal, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuSubContent, DropdownMenuSubTrigger,
  DropdownMenuRadioGroup, DropdownMenuCheckboxItem } from "@/components/ui/dropdown-menu";

const IconMap: Record<string, React.ElementType> = {
  tag: Tag,
  key: Key,
  bolt: Bolt,
  user: User,
  mail: Mail,
  globe: Globe,
  login: LogIn,
  logs: FileText,
  history: History,
  config: Settings2,
  terminal: Terminal,
  sms: MessageSquare,
  error: AlertCircle,
  activity: Activity,
  shield: ShieldCheck,
  languages: Languages,
  translation: BookOpen,
  security: ShieldAlert,
};

const fullManagementData = [
  {
    name: "User Management",
    icon: "user",
    submodules: [
      {
        name: "Users",
        icon: "user",
        permissions: ["View", "Create", "Edit", "Delete"],
      },
      {
        name: "Roles",
        icon: "shield",
        permissions: ["View", "Create", "Edit"],
      },
      { name: "Permissions", icon: "key", permissions: ["View", "Update"] },
    ],
  },
  {
    name: "Log Management",
    icon: "logs",
    submodules: [
      { name: "Login Logs", icon: "key" },
      { name: "Audit Logs", icon: "activity" },
      { name: "API Logs", icon: "bolt" },
      { name: "Error Logs", icon: "error" },
    ],
  },
  {
    name: "Language Management",
    icon: "languages",
    submodules: [
      { name: "Languages", icon: "languages" },
      { name: "Translations", icon: "languages" },
    ],
  },
  {
    name: "System Configs",
    icon: "bolt",
    submodules: [
      { name: "Email Templates", icon: "mail" },
      { name: "SMS Templates", icon: "message-square" },
      { name: "Configs", icon: "bolt" },
    ],
  },
];

const SidebarMenuContent = ({ group }: { group: any }) => {
  const [env, setEnv] = React.useState("prod");
  const [debug, setDebug] = React.useState(true);
  const [maintenance, setMaintenance] = React.useState(false);

  return (
    <DropdownMenuContent side="right" align="start">
      <DropdownMenuLabel>{group.name}</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        {group.submodules.map((sub: any) => {
          const SubIcon = Bolt;
          if (sub.permissions) {
            return (
              <DropdownMenuSub key={sub.name}>
                <DropdownMenuSubTrigger>
                  <SubIcon className="mr-2 h-4 w-4 text-blue-400" />
                  <span>{sub.name}</span>
                </DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent>
                    {sub.permissions.map((p: string) => (
                      <DropdownMenuItem key={p}>
                        <ShieldCheck className="h-3.5 w-3.5 text-green-500" />
                        {p}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
            );
          }
          return (
            <DropdownMenuItem key={sub.name}>
              <SubIcon className="mr-2 h-4 w-4" />
              <span>{sub.name}</span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuLabel>Controls</DropdownMenuLabel>
      <DropdownMenuCheckboxItem checked={debug} onCheckedChange={setDebug}>
        Debug Mode
      </DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem
        checked={maintenance}
        onCheckedChange={setMaintenance}
      >
        Maintenance Mode
      </DropdownMenuCheckboxItem>
      <DropdownMenuSeparator />
      <DropdownMenuRadioGroup value={env} onValueChange={setEnv}>
        <DropdownMenuRadioItem value="dev">Development</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="prod">Production</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  );
};

export default function SmallSidebar() {
  return (
    <div className="flex w-screen h-screen items-center justify-center">
      <div className="flex flex-col gap-2">
        {fullManagementData.map((group) => {
          const GroupIcon = IconMap[group.icon] || Bolt;
          return (
            <DropdownMenu key={group.name}>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <GroupIcon size={20} />
                  <span>{group.name}</span>
                  </Button>
              </DropdownMenuTrigger>
              <SidebarMenuContent group={group} />
            </DropdownMenu>
          );
        })}
      </div>
    </div>
  );
}
`;

  const codeNormal = `
"use client";

import * as React from "react";
import {
  Bolt,
  Cloud,
  CreditCard,
  Github,
  Keyboard,
  Languages,
  LifeBuoy,
  LogOut,
  Mail,
  MessageSquare,
  Plus,
  PlusCircle,
  Settings,
  User,
  UserPlus,
  Users,
  FileText,
  Tag,
  ShieldCheck,
  AlertCircle,
  Activity,
  Key,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu";

// Enhanced Icon Map based on your requirements
const IconMap: Record<string, React.ElementType> = {
  user: User,
  tag: Tag,
  logs: FileText,
  languages: Languages,
  bolt: Bolt,
  mail: Mail,
  shield: ShieldCheck,
  error: AlertCircle,
  activity: Activity,
  key: Key,
};

const fullManagementData = [
  {
    name: "User Management",
    icon: "user",
    submodules: [
      {
        name: "Users",
        icon: "user",
        permissions: ["View", "Create", "Edit", "Delete"],
      },
      {
        name: "Roles",
        icon: "shield",
        permissions: ["View", "Create", "Edit"],
      },
      { name: "Permissions", icon: "key", permissions: ["View", "Update"] },
    ],
  },
  {
    name: "Log Management",
    icon: "logs",
    submodules: [
      { name: "Login Logs", icon: "key" },
      { name: "Audit Logs", icon: "activity" },
      { name: "API Logs", icon: "bolt" },
      { name: "Error Logs", icon: "error" },
    ],
  },
  {
    name: "Language Management",
    icon: "languages",
    submodules: [
      { name: "Languages", icon: "languages" },
      { name: "Translations", icon: "languages" },
    ],
  },
  {
    name: "System Configs",
    icon: "bolt",
    submodules: [
      { name: "Email Templates", icon: "mail" },
      { name: "SMS Templates", icon: "message-square" },
      { name: "Configs", icon: "bolt" },
    ],
  },
];

export default function DropdownMenuLab() {
  return (
    <div className="flex items-center justify-center min-h-[500px] w-full bg-slate-50 dark:bg-slate-950 p-4">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Admin Dashboard</Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-64" align="center">
          <DropdownMenuLabel>System Administration</DropdownMenuLabel>
          <DropdownMenuSeparator />

          <DropdownMenuGroup>
            {fullManagementData.map((group) => {
              const GroupIcon = IconMap[group.icon] || Bolt;
              return (
                <DropdownMenuSub key={group.name}>
                  {/* Hovering this shows the submodules */}
                  <DropdownMenuSubTrigger>
                    <GroupIcon className="mr-2 h-4 w-4" />
                    <span>{group.name}</span>
                  </DropdownMenuSubTrigger>
                  <DropdownMenuPortal>
                    <DropdownMenuSubContent className="w-56">
                      {group.submodules.map((sub) => {
                        const SubIcon = IconMap[sub.icon] || Bolt;

                        if (sub.permissions) {
                          return (
                            <DropdownMenuSub key={sub.name}>
                              {/* Hovering this shows the permissions */}
                              <DropdownMenuSubTrigger>
                                <SubIcon className="mr-2 h-4 w-4" />
                                <span>{sub.name}</span>
                              </DropdownMenuSubTrigger>
                              <DropdownMenuPortal>
                                <DropdownMenuSubContent className="w-48">
                                  {sub.permissions.map((perm) => (
                                    <DropdownMenuItem key={perm}>
                                      <ShieldCheck className="mr-2 h-4 w-4 text-muted-foreground opacity-70" />
                                      <span>{perm}</span>
                                    </DropdownMenuItem>
                                  ))}
                                </DropdownMenuSubContent>
                              </DropdownMenuPortal>
                            </DropdownMenuSub>
                          );
                        }

                        return (
                          <DropdownMenuItem key={sub.name}>
                            <SubIcon className="mr-2 h-4 w-4" />
                            <span>{sub.name}</span>
                          </DropdownMenuItem>
                        );
                      })}
                    </DropdownMenuSubContent>
                  </DropdownMenuPortal>
                </DropdownMenuSub>
              );
            })}
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
            <LogOut className="mr-2 h-4 w-4" />
            <span>Close Session</span>
            <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
`;

  const codeFigmaDesing = `
"use client";

import * as React from "react";
import {
  Mail,
  Plus,
  User,
  Users,
  Cloud,
  Github,
  LogOut,
  Keyboard,
  LifeBuoy,
  Settings,
  UserPlus,
  PlusCircle,
  CreditCard,
  MessageSquare,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export default function DropdownMenuLab() {
  const [showMore, setShowMore] = React.useState(true);
  const [showEmail, setShowEmail] = React.useState(true);
  const [showMessage, setShowMessage] = React.useState(true);

  return (
    <div className="flex items-center justify-center min-h-[400px] w-full bg-slate-50 dark:bg-slate-950 p-4">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Open Menu</Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-56">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />

          <DropdownMenuGroup>
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CreditCard className="mr-2 h-4 w-4" />
              <span>Billing</span>
              <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
              <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Keyboard className="mr-2 h-4 w-4" />
              <span>Keyboard shortcuts</span>
              <DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <DropdownMenuGroup>
            <DropdownMenuItem>
              <Users className="mr-2 h-4 w-4" />
              <span>Team</span>
            </DropdownMenuItem>

            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <UserPlus className="mr-2 h-4 w-4" />
                <span>Invite users</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent className="w-36">
                  <DropdownMenuCheckboxItem
                    checked={showEmail}
                    onCheckedChange={setShowEmail}
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    <span>Email</span>
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    checked={showMessage}
                    onCheckedChange={setShowMessage}
                  >
                    <MessageSquare className="mr-2 h-4 w-4" />
                    <span>Message</span>
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuCheckboxItem
                    checked={showMore}
                    onCheckedChange={setShowMore}
                  >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    <span>More...</span>
                  </DropdownMenuCheckboxItem>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>

            <DropdownMenuItem>
              <Plus className="mr-2 h-4 w-4" />
              <span>New Team</span>
              <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <DropdownMenuGroup>
            <DropdownMenuItem>
              <Github className="mr-2 h-4 w-4" />
              <span>Github</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <LifeBuoy className="mr-2 h-4 w-4" />
              <span>Support</span>
            </DropdownMenuItem>
            <DropdownMenuItem disabled>
              <Cloud className="mr-2 h-4 w-4" />
              <span>API</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
            <LogOut className="mr-2 h-4 w-4" />
            <span>Logout</span>
            <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
`;

  return (
    <div className="p-12 space-y-10 max-w-7xl mx-auto min-h-screen">
      {/* --- HEADER --- */}
      <div className="p-8 rounded-[40px]">
        <div className="flex items-center gap-3">
          <Sparkles size={24} className="text-blue-500 animate-pulse" />
          <h1 className="text-3xl font-black tracking-tight italic uppercase">
            Full Sidebar System Audit
          </h1>
        </div>
      </div>

      {/* --- AUDIT MATRIX --- */}
      <div className="overflow-hidden rounded-[40px]">
        <div className="grid grid-cols-12 px-10 py-6 font-black text-[11px] uppercase tracking-[0.25em]">
          <div className="col-span-2 flex items-center gap-3">
            <Layers size={16} /> Layout Type
          </div>
          <div className="col-span-4 flex items-center justify-center gap-3">
            <Activity size={16} /> Complete UI Visual
          </div>
          <div className="col-span-6 flex items-center justify-center gap-3 text-emerald-500">
            <Code2 size={16} /> Implementation Code
          </div>
        </div>

        <div className="divide-y divide-slate-800">
          {/* SECTION 1: ALL SMALL ICONS TOGETHER */}
          <div className="grid grid-cols-12 items-start px-10 py-12 hover:bg-white/5 transition-colors">
            <div className="col-span-2 space-y-1">
              <h3 className="text-lg font-black">Small Icons Set</h3>
              <p className="text-xs text-slate-500 italic">
                Collapsed Sidebar Mode
              </p>
            </div>

            <div className="col-span-4 flex justify-center">
              {/* This is the Small Set (All 4 together) */}
              <div className="flex flex-col gap-3">
                {fullManagementData.map((group) => {
                  const GroupIcon = IconMap[group.icon] || Bolt;
                  return (
                    <DropdownMenu key={group.name}>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline">
                          <GroupIcon size={20} />
                        </Button>
                      </DropdownMenuTrigger>
                      <SidebarMenuContent group={group} />
                    </DropdownMenu>
                  );
                })}
              </div>
            </div>

            <div className="col-span-6 pl-4">
              <div className="relative rounded-xl border border-white/5 overflow-hidden">
                <pre className="no-scrollbar p-4 bg-slate-950 text-emerald-400 font-mono text-xs leading-tight max-h-[200px] overflow-y-auto">
                  <code>{codeSmall}</code>
                </pre>
                <CopyButton text={codeSmall} />
              </div>
            </div>
          </div>

          {/* SECTION 2: ALL LARGE SIDEBARS TOGETHER */}
          <div className="grid grid-cols-12 items-start px-10 py-12 hover:bg-white/5 transition-colors">
            <div className="col-span-2 space-y-1">
              <h3 className="text-lg font-black">Large Sidebar Set</h3>
              <p className="text-xs text-slate-500 italic">
                Expanded Sidebar Mode
              </p>
            </div>

            <div className="col-span-4 flex justify-center">
              {/* This is the Large Set (All 4 together) */}
              <div className="flex flex-col gap-3">
                {fullManagementData.map((group) => {
                  const GroupIcon = IconMap[group.icon] || Bolt;
                  return (
                    <DropdownMenu key={group.name}>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline">
                          <GroupIcon size={20} />
                          <span>{group.name}</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <SidebarMenuContent group={group} />
                    </DropdownMenu>
                  );
                })}
              </div>
            </div>

            <div className="col-span-6 pl-4">
              <div className="relative rounded-xl border border-white/5 overflow-hidden">
                <pre className="no-scrollbar p-4 bg-slate-950 text-emerald-400 font-mono text-xs leading-tight max-h-[200px] overflow-y-auto">
                  <code>{codeLarge}</code>
                </pre>
                <CopyButton text={codeLarge} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 items-start px-10 py-12 hover:bg-white/5 transition-colors">
            <div className="col-span-2 space-y-1">
              <h3 className="text-lg font-black">Figma Set</h3>
              <p className="text-xs text-slate-500 italic">
                Expanded Figma Mode
              </p>
            </div>

            <div className="col-span-4 flex justify-center">
              {/* This is the Large Set (All 4 together) */}
              <div className="flex flex-col gap-3">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline">Open Menu</Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent className="w-56">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />

                    <DropdownMenuGroup>
                      <DropdownMenuItem>
                        <User className="mr-2 h-4 w-4" />
                        <span>Profile</span>
                        <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <CreditCard className="mr-2 h-4 w-4" />
                        <span>Billing</span>
                        <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Settings</span>
                        <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Keyboard className="mr-2 h-4 w-4" />
                        <span>Keyboard shortcuts</span>
                        <DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
                      </DropdownMenuItem>
                    </DropdownMenuGroup>

                    <DropdownMenuSeparator />

                    <DropdownMenuGroup>
                      <DropdownMenuItem>
                        <Users className="mr-2 h-4 w-4" />
                        <span>Team</span>
                      </DropdownMenuItem>

                      <DropdownMenuSub>
                        <DropdownMenuSubTrigger>
                          <UserPlus className="mr-2 h-4 w-4" />
                          <span>Invite users</span>
                        </DropdownMenuSubTrigger>
                        <DropdownMenuPortal>
                          <DropdownMenuSubContent className="w-36">
                            <DropdownMenuCheckboxItem
                              checked={showEmail}
                              onCheckedChange={setShowEmail}
                            >
                              <Mail className="mr-2 h-4 w-4" />
                              <span>Email</span>
                            </DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem
                              checked={showMessage}
                              onCheckedChange={setShowMessage}
                            >
                              <MessageSquare className="mr-2 h-4 w-4" />
                              <span>Message</span>
                            </DropdownMenuCheckboxItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuCheckboxItem
                              checked={showMore}
                              onCheckedChange={setShowMore}
                            >
                              <PlusCircle className="mr-2 h-4 w-4" />
                              <span>More...</span>
                            </DropdownMenuCheckboxItem>
                          </DropdownMenuSubContent>
                        </DropdownMenuPortal>
                      </DropdownMenuSub>

                      <DropdownMenuItem>
                        <Plus className="mr-2 h-4 w-4" />
                        <span>New Team</span>
                        <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
                      </DropdownMenuItem>
                    </DropdownMenuGroup>

                    <DropdownMenuSeparator />

                    <DropdownMenuGroup>
                      <DropdownMenuItem>
                        <Github className="mr-2 h-4 w-4" />
                        <span>Github</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <LifeBuoy className="mr-2 h-4 w-4" />
                        <span>Support</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem disabled>
                        <Cloud className="mr-2 h-4 w-4" />
                        <span>API</span>
                      </DropdownMenuItem>
                    </DropdownMenuGroup>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Logout</span>
                      <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            <div className="col-span-6 pl-4">
              <div className="relative rounded-xl border border-white/5 overflow-hidden">
                <pre className="no-scrollbar p-4 bg-slate-950 text-emerald-400 font-mono text-xs leading-tight max-h-[200px] overflow-y-auto">
                  <code>{codeFigmaDesing}</code>
                </pre>
                <CopyButton text={codeFigmaDesing} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 items-start px-10 py-12 hover:bg-white/5 transition-colors">
            <div className="col-span-2 space-y-1">
              <h3 className="text-lg font-black">Large Normal Set</h3>
              <p className="text-xs text-slate-500 italic">
                Expanded Normal Mode
              </p>
            </div>

            <div className="col-span-4 flex justify-center">
              {/* This is the Large Set (All 4 together) */}
              <div className="flex flex-col gap-3">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline">Admin Dashboard</Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent className="w-64" align="center">
                    <DropdownMenuLabel>System Administration</DropdownMenuLabel>
                    <DropdownMenuSeparator />

                    <DropdownMenuGroup>
                      {fullManagementData.map((group) => {
                        const GroupIcon = IconMap[group.icon] || Bolt;
                        return (
                          <DropdownMenuSub key={group.name}>
                            {/* Hovering this shows the submodules */}
                            <DropdownMenuSubTrigger>
                              <GroupIcon className="mr-2 h-4 w-4" />
                              <span>{group.name}</span>
                            </DropdownMenuSubTrigger>
                            <DropdownMenuPortal>
                              <DropdownMenuSubContent className="w-56">
                                {group.submodules.map((sub) => {
                                  const SubIcon = IconMap[sub.icon] || Bolt;

                                  if ('permissions' in sub) {
                                    return (
                                      <DropdownMenuSub key={sub.name}>
                                        {/* Hovering this shows the permissions */}
                                        <DropdownMenuSubTrigger>
                                          <SubIcon className="mr-2 h-4 w-4" />
                                          <span>{sub.name}</span>
                                        </DropdownMenuSubTrigger>
                                        <DropdownMenuPortal>
                                          <DropdownMenuSubContent className="w-48">
                                            {sub.permissions.map((perm) => (
                                              <DropdownMenuItem key={perm}>
                                                <ShieldCheck className="mr-2 h-4 w-4 text-muted-foreground opacity-70" />
                                                <span>{perm}</span>
                                              </DropdownMenuItem>
                                            ))}
                                          </DropdownMenuSubContent>
                                        </DropdownMenuPortal>
                                      </DropdownMenuSub>
                                    );
                                  }

                                  return (
                                    <DropdownMenuItem key={sub.name}>
                                      <SubIcon className="mr-2 h-4 w-4" />
                                      <span>{sub.name}</span>
                                    </DropdownMenuItem>
                                  );
                                })}
                              </DropdownMenuSubContent>
                            </DropdownMenuPortal>
                          </DropdownMenuSub>
                        );
                      })}
                    </DropdownMenuGroup>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Close Session</span>
                      <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            <div className="col-span-6 pl-4">
              <div className="relative rounded-xl border border-white/5 overflow-hidden">
                <pre className="no-scrollbar p-4 bg-slate-950 text-emerald-400 font-mono text-xs leading-tight max-h-[200px] overflow-y-auto">
                  <code>{codeNormal}</code>
                </pre>
                <CopyButton text={codeNormal} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
