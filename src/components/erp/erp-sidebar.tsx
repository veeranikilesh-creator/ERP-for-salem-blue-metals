"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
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
  CheckSquare,
  CalendarDays,
  FileBadge,
  MessageCircle,
  Home,
  DollarSign as IconDollar,
  Cog,
  Megaphone,
  Headset,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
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
      { label: "Payments", screen: "payments", icon: CreditCard },
      { label: "Expenses", screen: "expenses", icon: Receipt },
      { label: "Budgets", screen: "budgets", icon: PieChart },
    ],
  },
  {
    label: "HR",
    icon: Users,
    subItems: [
      { label: "All Employees", screen: "employees",      icon: UserPlus },
      { label: "Finance",       screen: "hr-finance",     icon: IconDollar },
      { label: "Operations",    screen: "hr-operations",  icon: Cog },
      { label: "Marketing",     screen: "hr-marketing",   icon: Megaphone },
      { label: "Service",       screen: "hr-service",     icon: Headset },
      { label: "Sales",         screen: "hr-sales-team",  icon: TrendingUp },
      { label: "Onboarding",    screen: "hr-onboarding",  icon: UserCheck },
    ],
  },
  {
    label: "Inventory",
    icon: Package,
    subItems: [
      { label: "Stock Overview", screen: "inventory", icon: ClipboardList },
      { label: "Warehouses", screen: "warehouses", icon: Boxes },
      { label: "Alerts", screen: "inventory-alerts", icon: AlertTriangle },
    ],
  },
  {
    label: "Procurement",
    icon: ShoppingCart,
    subItems: [
      { label: "Purchase Orders", screen: "purchase-order", icon: Truck },
      { label: "Vendors", screen: "vendors", icon: Building2 },
      { label: "RFQ", screen: "rfq", icon: ClipboardList },
    ],
  },
  {
    label: "Sales",
    icon: TrendingUp,
    subItems: [
      { label: "Orders", screen: "sales-orders", icon: ClipboardList },
      { label: "Customers", screen: "customers", icon: Users },
      { label: "Quotations", screen: "quotations", icon: FileText },
    ],
  },
  {
    label: "Manufacturing",
    icon: Factory,
    subItems: [
      { label: "Work Orders", screen: "work-orders", icon: ClipboardList },
      { label: "BOM", screen: "bom", icon: BarChart3 },
      { label: "Quality Control", screen: "quality-control", icon: FileSpreadsheet },
    ],
  },
  {
    label: "Reports",
    icon: FileBarChart,
    screen: "reports",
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
    logout,
  } = useERPStore();
  const router = useRouter();
  const [hovering, setHovering] = useState(false);
  const collapseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const effectiveCollapsed = sidebarCollapsed && !hovering;

  const handleMouseEnter = () => {
    if (collapseTimer.current) {
      clearTimeout(collapseTimer.current);
      collapseTimer.current = null;
    }
    setHovering(true);
  };

  const handleMouseLeave = () => {
    if (collapseTimer.current) clearTimeout(collapseTimer.current);
    collapseTimer.current = setTimeout(() => {
      setHovering(false);
      collapseTimer.current = null;
    }, 800);
  };

  const handleSignOut = async () => {
    const wasAdmin = userRole === "admin";
    await logout();
    router.replace(wasAdmin ? "/admin/login" : "/login");
  };

  const handleSettings = () => {
    setActiveScreen("settings");
    setActiveModule("Settings");
  };

  const handleHelp = () => {
    toast.info("Help & Support", {
      description: "Contact support at info.sashainfinity@gmail.com",
    });
  };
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

  const isOverlay = sidebarCollapsed && hovering;

  return (
    <TooltipProvider delayDuration={0}>
      <div
        className={cn(
          "shrink-0 h-screen transition-[width] duration-300 ease-in-out relative",
          sidebarCollapsed ? "w-[68px]" : "w-[260px]"
        )}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
      <aside
        className={cn(
          "sidebar-glass flex flex-col h-screen text-sidebar-foreground border-r border-sidebar-border transition-[width] duration-300 ease-in-out overflow-hidden",
          effectiveCollapsed ? "w-[68px]" : "w-[260px]",
          isOverlay
            ? "absolute inset-y-0 left-0 z-40 shadow-[0_0_60px_-10px_color-mix(in_oklch,var(--brand)_45%,transparent)]"
            : "relative"
        )}
      >
        {/* Ambient orange wash behind the chrome */}
        <div className="pointer-events-none absolute inset-0 [background:radial-gradient(120%_60%_at_0%_0%,color-mix(in_oklch,var(--brand)_22%,transparent),transparent_60%),radial-gradient(120%_60%_at_100%_100%,color-mix(in_oklch,var(--accent2)_14%,transparent),transparent_60%)]" />
        {/* Subtle grid pattern */}
        <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,color-mix(in_oklch,var(--sidebar-border)_60%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklch,var(--sidebar-border)_60%,transparent)_1px,transparent_1px)] [background-size:36px_36px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_30%,#000_40%,transparent_100%)]" />

        {/* Logo Area */}
        <div className="relative flex items-center h-16 px-4 border-b border-sidebar-border shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-brand-soft border border-brand brand-glow flex items-center justify-center shrink-0">
              <Building2 className="w-4 h-4 text-brand neon-orange" />
            </div>
            {!effectiveCollapsed && (
              <div className="min-w-0 font-mono">
                <h1 className="text-sm font-semibold tracking-tight truncate text-sidebar-foreground">
                  SASHA <span className="text-sidebar-foreground/40">//</span> ERP
                </h1>
                <p className="text-[10px] uppercase tracking-widest truncate text-brand neon-orange">
                  {roleLabel}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="relative flex-1 min-h-0 overflow-y-auto py-3 [scrollbar-width:thin] [scrollbar-color:#3f3f46_transparent]">
          <nav className="space-y-1 px-2">
            {navModules.map((module) => {
              const active = isModuleActive(module);
              const expanded = expandedModules.includes(module.label);
              const Icon = module.icon;

              if (effectiveCollapsed) {
                return (
                  <Tooltip key={module.label}>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        onClick={() => handleNavClick(module)}
                        className={cn(
                          "relative w-full h-10 px-0 justify-center text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent rounded-md",
                          active && "nav-active-neon !text-[color:var(--brand)]"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent
                      side="right"
                      className="glass-popover text-foreground font-mono text-xs"
                    >
                      {module.label}
                    </TooltipContent>
                  </Tooltip>
                );
              }

              return (
                <div key={module.label} className="relative">
                  <Button
                    variant="ghost"
                    onClick={() => handleNavClick(module)}
                    className={cn(
                      "w-full h-10 px-3 justify-start text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent gap-3 rounded-md",
                      active && "nav-active-neon !text-[color:var(--brand)]"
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
                    <div className="ml-4 mt-1 space-y-0.5 border-l border-sidebar-border pl-3">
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
                              "w-full h-8 px-2 justify-start gap-2.5 text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent rounded-md",
                              subActive && "nav-active-neon !text-[color:var(--brand)]"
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
        </div>

        {/* Bottom Section */}
        <div className="relative shrink-0 border-t border-sidebar-border p-2 space-y-1">
          {!effectiveCollapsed ? (
            <>
              <Button
                variant="ghost"
                onClick={handleSettings}
                className="w-full h-9 px-3 justify-start gap-3 text-sidebar-foreground/60 hover:text-brand hover:bg-sidebar-accent rounded-md"
              >
                <Settings className="h-4 w-4" />
                <span className="text-xs">Settings</span>
              </Button>
              <Button
                variant="ghost"
                onClick={handleHelp}
                className="w-full h-9 px-3 justify-start gap-3 text-sidebar-foreground/60 hover:text-brand hover:bg-sidebar-accent rounded-md"
              >
                <HelpCircle className="h-4 w-4" />
                <span className="text-xs">Help & Support</span>
              </Button>
              <Separator className="bg-sidebar-border my-1" />
              <Button
                variant="ghost"
                onClick={handleSignOut}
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
                    onClick={handleSettings}
                    className="w-full h-9 px-0 justify-center text-sidebar-foreground/60 hover:text-brand hover:bg-sidebar-accent rounded-md"
                  >
                    <Settings className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent
                  side="right"
                  className="glass-popover text-foreground font-mono text-xs"
                >
                  Settings
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    onClick={handleSignOut}
                    className="w-full h-9 px-0 justify-center text-red-400/70 hover:text-red-400 hover:bg-red-500/10"
                  >
                    <LogOut className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent
                  side="right"
                  className="glass-popover text-foreground font-mono text-xs"
                >
                  Sign Out
                </TooltipContent>
              </Tooltip>
            </>
          )}
        </div>
      </aside>
      </div>
    </TooltipProvider>
  );
}
