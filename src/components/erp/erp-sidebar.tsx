"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useERPStore, type ERPScreen, type UserRole } from "@/lib/erp-store";
import { getAccent } from "@/lib/portal-theme";
import {
  LayoutDashboard,
  DollarSign,
  Users,
  Package,
  ShoppingCart,
  TrendingUp,
  Factory,
  FileBarChart,
  ChevronDown,
  FileText,
  CreditCard,
  Receipt,
  PieChart,
  UserPlus,
  UserCog,
  Building2,
  ClipboardList,
  Boxes,
  AlertTriangle,
  Truck,
  BarChart3,
  FileSpreadsheet,
  Settings,
  HelpCircle,
  LogOut,
  ChevronLeft,
  CheckSquare,
  CalendarDays,
  FileBadge,
  MessageCircle,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface SubItem {
  label: string;
  screen: ERPScreen;
  icon: React.ElementType;
}

interface NavModule {
  label: string;
  icon: React.ElementType;
  screen?: ERPScreen;
  subItems?: SubItem[];
}

const adminModules: NavModule[] = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    screen: "dashboard",
  },
  {
    label: "Finance",
    icon: DollarSign,
    subItems: [
      { label: "Invoices", screen: "invoices", icon: FileText },
      { label: "Payments", screen: "invoices", icon: CreditCard },
      { label: "Expenses", screen: "invoices", icon: Receipt },
      { label: "Budgets", screen: "dashboard", icon: PieChart },
    ],
  },
  {
    label: "HR",
    icon: Users,
    subItems: [
      { label: "Employee Directory", screen: "employees", icon: UserPlus },
      { label: "Attendance", screen: "employees", icon: UserCog },
      { label: "Departments", screen: "employees", icon: Building2 },
    ],
  },
  {
    label: "Inventory",
    icon: Package,
    subItems: [
      { label: "Stock Overview", screen: "inventory", icon: ClipboardList },
      { label: "Warehouses", screen: "inventory", icon: Boxes },
      { label: "Alerts", screen: "inventory", icon: AlertTriangle },
    ],
  },
  {
    label: "Procurement",
    icon: ShoppingCart,
    subItems: [
      { label: "Purchase Orders", screen: "purchase-order", icon: Truck },
      { label: "Vendors", screen: "purchase-order", icon: Building2 },
      { label: "RFQ", screen: "purchase-order", icon: ClipboardList },
    ],
  },
  {
    label: "Sales",
    icon: TrendingUp,
    subItems: [
      { label: "Orders", screen: "invoices", icon: ClipboardList },
      { label: "Customers", screen: "employees", icon: Users },
      { label: "Quotations", screen: "invoices", icon: FileText },
    ],
  },
  {
    label: "Manufacturing",
    icon: Factory,
    subItems: [
      { label: "Work Orders", screen: "inventory", icon: ClipboardList },
      { label: "BOM", screen: "inventory", icon: BarChart3 },
      { label: "Quality Control", screen: "inventory", icon: FileSpreadsheet },
    ],
  },
  {
    label: "Reports",
    icon: FileBarChart,
    screen: "dashboard",
  },
];

const userModules: NavModule[] = [
  {
    label: "My Dashboard",
    icon: Home,
    screen: "user-dashboard",
  },
  {
    label: "My Tasks",
    icon: CheckSquare,
    screen: "my-tasks",
  },
  {
    label: "My Leaves",
    icon: CalendarDays,
    screen: "my-leaves",
  },
  {
    label: "My Payslips",
    icon: FileBadge,
    screen: "my-payslips",
  },
  {
    label: "Team Chat",
    icon: MessageCircle,
    screen: "team-chat",
  },
];

const managerModules: NavModule[] = [
  {
    label: "Team Dashboard",
    icon: Home,
    screen: "manager-dashboard",
  },
  {
    label: "Team Overview",
    icon: Users,
    screen: "team-overview",
  },
  {
    label: "Team Tasks",
    icon: CheckSquare,
    screen: "team-tasks",
  },
  {
    label: "Leave Approvals",
    icon: CalendarDays,
    screen: "leave-approvals",
  },
  {
    label: "My Payslips",
    icon: FileBadge,
    screen: "my-payslips",
  },
  {
    label: "Team Chat",
    icon: MessageCircle,
    screen: "team-chat",
  },
];

const moduleSets: Record<UserRole, NavModule[]> = {
  admin: adminModules,
  manager: managerModules,
  user: userModules,
};

export function ERPSidebar() {
  const {
    activeScreen,
    activeModule,
    sidebarCollapsed,
    userRole,
    setActiveScreen,
    setActiveModule,
    toggleSidebar,
  } = useERPStore();
  const [expandedModules, setExpandedModules] = useState<string[]>([
    "Finance",
  ]);

  const navModules = moduleSets[userRole];

  const toggleModule = (label: string) => {
    setExpandedModules((prev) =>
      prev.includes(label)
        ? prev.filter((m) => m !== label)
        : [...prev, label]
    );
  };

  const handleNavClick = (module: NavModule) => {
    if (module.subItems) {
      toggleModule(module.label);
    } else if (module.screen) {
      setActiveScreen(module.screen);
      setActiveModule(module.label);
    }
  };

  const handleSubItemClick = (subItem: SubItem) => {
    setActiveScreen(subItem.screen);
    setActiveModule(subItem.label);
  };

  const isModuleActive = (module: NavModule) => {
    if (module.screen && activeScreen === module.screen && activeModule === module.label)
      return true;
    if (module.subItems) {
      return module.subItems.some(
        (sub) => sub.screen === activeScreen && sub.label === activeModule
      );
    }
    return false;
  };

  const roleLabel =
    userRole === "admin"
      ? "Admin Panel"
      : userRole === "manager"
        ? "Manager Portal"
        : "Employee Portal";
  const accent = getAccent(userRole);

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          "flex flex-col h-screen bg-zinc-950 text-zinc-200 border-r border-zinc-800/60 transition-all duration-300 ease-in-out relative",
          sidebarCollapsed ? "w-[68px]" : "w-[260px]"
        )}
      >
        {/* Logo Area */}
        <div className="flex items-center h-16 px-4 border-b border-zinc-800/60 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className={cn("w-8 h-8 rounded-lg bg-zinc-900 border flex items-center justify-center shrink-0", accent.border)}>
              <Building2 className={cn("w-4 h-4", accent.text)} />
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0 font-mono">
                <h1 className="text-sm font-semibold tracking-tight truncate text-zinc-100">
                  SASHA <span className="text-zinc-500">//</span> ERP
                </h1>
                <p className={cn("text-[10px] uppercase tracking-widest truncate", accent.text)}>
                  {roleLabel}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Collapse Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className={cn(
            "absolute -right-3 top-20 z-50 h-6 w-6 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-300 hover:text-zinc-100 shadow-lg",
          )}
        >
          <ChevronLeft
            className={cn(
              "h-3 w-3 transition-transform",
              sidebarCollapsed && "rotate-180"
            )}
          />
        </Button>

        {/* Navigation */}
        <ScrollArea className="flex-1 py-3">
          <nav className="space-y-1 px-2">
            {navModules.map((module) => {
              const active = isModuleActive(module);
              const expanded = expandedModules.includes(module.label);
              const Icon = module.icon;

              if (sidebarCollapsed) {
                return (
                  <Tooltip key={module.label}>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        onClick={() => handleNavClick(module)}
                        className={cn(
                          "relative w-full h-10 px-0 justify-center text-zinc-500 hover:text-zinc-100 hover:bg-zinc-900",
                          active && cn("bg-zinc-900", accent.text)
                        )}
                      >
                        {active && (
                          <span className={cn("absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-r", accent.vline)} />
                        )}
                        <Icon className="h-5 w-5" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent
                      side="right"
                      className="bg-zinc-900 text-zinc-100 border-zinc-700 font-mono text-xs"
                    >
                      {module.label}
                    </TooltipContent>
                  </Tooltip>
                );
              }

              return (
                <div key={module.label} className="relative">
                  {active && (
                    <span className={cn("absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-r", accent.vline)} />
                  )}
                  <Button
                    variant="ghost"
                    onClick={() => handleNavClick(module)}
                    className={cn(
                      "w-full h-10 px-3 justify-start text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 gap-3",
                      active && cn("bg-zinc-900/70", accent.text)
                    )}
                  >
                    <Icon className="h-4.5 w-4.5 shrink-0" />
                    <span className="text-sm flex-1 text-left truncate">
                      {module.label}
                    </span>
                    {module.subItems && (
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 shrink-0 transition-transform",
                          !expanded && "-rotate-90"
                        )}
                      />
                    )}
                  </Button>
                  {module.subItems && expanded && (
                    <div className="ml-4 mt-1 space-y-0.5 border-l border-zinc-800/60 pl-3">
                      {module.subItems.map((subItem) => {
                        const SubIcon = subItem.icon;
                        const subActive =
                          activeScreen === subItem.screen &&
                          activeModule === subItem.label;
                        return (
                          <Button
                            key={subItem.label}
                            variant="ghost"
                            onClick={() => handleSubItemClick(subItem)}
                            className={cn(
                              "w-full h-8 px-2 justify-start gap-2.5 text-zinc-500 hover:text-zinc-100 hover:bg-zinc-900",
                              subActive && cn("bg-zinc-900/60", accent.text)
                            )}
                          >
                            <SubIcon className="h-3.5 w-3.5 shrink-0" />
                            <span className="text-xs truncate">
                              {subItem.label}
                            </span>
                          </Button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </ScrollArea>

        {/* Bottom Section */}
        <div className="shrink-0 border-t border-zinc-800/60 p-2 space-y-1">
          {!sidebarCollapsed ? (
            <>
              <Button
                variant="ghost"
                className="w-full h-9 px-3 justify-start gap-3 text-zinc-500 hover:text-zinc-100 hover:bg-zinc-900"
              >
                <Settings className="h-4 w-4" />
                <span className="text-xs">Settings</span>
              </Button>
              <Button
                variant="ghost"
                className="w-full h-9 px-3 justify-start gap-3 text-zinc-500 hover:text-zinc-100 hover:bg-zinc-900"
              >
                <HelpCircle className="h-4 w-4" />
                <span className="text-xs">Help & Support</span>
              </Button>
              <Separator className="bg-zinc-800/60 my-1" />
              <Button
                variant="ghost"
                className="w-full h-9 px-3 justify-start gap-3 text-rose-400/70 hover:text-rose-400 hover:bg-rose-950/30 font-mono text-[10px] uppercase tracking-widest"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </Button>
            </>
          ) : (
            <>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    className="w-full h-9 px-0 justify-center text-zinc-500 hover:text-zinc-100 hover:bg-zinc-900"
                  >
                    <Settings className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent
                  side="right"
                  className="bg-zinc-900 text-zinc-100 border-zinc-700 font-mono text-xs"
                >
                  Settings
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    className="w-full h-9 px-0 justify-center text-red-400/70 hover:text-red-400 hover:bg-red-500/10"
                  >
                    <LogOut className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent
                  side="right"
                  className="bg-zinc-900 text-zinc-100 border-zinc-700 font-mono text-xs"
                >
                  Sign Out
                </TooltipContent>
              </Tooltip>
            </>
          )}
        </div>
      </aside>
    </TooltipProvider>
  );
}
