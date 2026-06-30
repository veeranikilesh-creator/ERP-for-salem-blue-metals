"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Users,
  Package,
  Truck,
  CreditCard,
  Receipt,
  PieChart,
  Boxes,
  AlertTriangle,
  Building2,
  ClipboardList,
  FileBarChart,
  CheckSquare,
  CalendarDays,
  FileBadge,
  MessageCircle,
  LogOut,
  Moon,
  Sun,
  type LucideIcon,
} from "lucide-react";
import { useTheme } from "next-themes";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import { useERPStore, type ERPScreen } from "@/lib/erp-store";

type NavCmd = {
  id: string;
  label: string;
  module: string;
  screen: ERPScreen;
  icon: LucideIcon;
  hint?: string;
};

const adminNav: NavCmd[] = [
  { id: "a-dash", label: "Dashboard", module: "Home", screen: "dashboard", icon: LayoutDashboard },
  { id: "a-inv", label: "Invoices", module: "Finance", screen: "invoices", icon: FileText },
  { id: "a-pay", label: "Payments", module: "Finance", screen: "payments", icon: CreditCard },
  { id: "a-exp", label: "Expenses", module: "Finance", screen: "expenses", icon: Receipt },
  { id: "a-bud", label: "Budgets", module: "Finance", screen: "budgets", icon: PieChart },
  { id: "a-emp",  label: "Employee Directory", module: "HR", screen: "employees",     icon: Users },
  { id: "a-att",  label: "Attendance",         module: "HR", screen: "attendance",    icon: CheckSquare },
  { id: "a-dep",  label: "Departments",        module: "HR", screen: "departments",   icon: Building2 },
  { id: "a-hrf",  label: "Finance Team",       module: "HR", screen: "hr-finance",    icon: Users },
  { id: "a-hro",  label: "Operations Team",    module: "HR", screen: "hr-operations", icon: Users },
  { id: "a-hrm",  label: "Marketing Team",     module: "HR", screen: "hr-marketing",  icon: Users },
  { id: "a-hrsv", label: "Service Team",       module: "HR", screen: "hr-service",    icon: Users },
  { id: "a-hrst", label: "Sales Team",         module: "HR", screen: "hr-sales-team", icon: Users },
  { id: "a-hron", label: "Onboarding",         module: "HR", screen: "hr-onboarding", icon: Users },
  { id: "a-stk", label: "Stock Overview", module: "Inventory", screen: "inventory", icon: Package },
  { id: "a-wh", label: "Warehouses", module: "Inventory", screen: "warehouses", icon: Boxes },
  { id: "a-alr", label: "Inventory Alerts", module: "Inventory", screen: "inventory-alerts", icon: AlertTriangle },
  { id: "a-po", label: "Purchase Orders", module: "Procurement", screen: "purchase-order", icon: Truck },
  { id: "a-ven", label: "Vendors", module: "Procurement", screen: "vendors", icon: Building2 },
  { id: "a-rfq", label: "RFQ", module: "Procurement", screen: "rfq", icon: ClipboardList },
  { id: "a-so", label: "Sales Orders", module: "Sales", screen: "sales-orders", icon: ClipboardList },
  { id: "a-cust", label: "Customers", module: "Sales", screen: "customers", icon: Users },
  { id: "a-quo", label: "Quotations", module: "Sales", screen: "quotations", icon: FileText },
  { id: "a-wo", label: "Work Orders", module: "Manufacturing", screen: "work-orders", icon: ClipboardList },
  { id: "a-bom", label: "BOM", module: "Manufacturing", screen: "bom", icon: FileBarChart },
  { id: "a-qc", label: "Quality Control", module: "Manufacturing", screen: "quality-control", icon: CheckSquare },
  { id: "a-rep", label: "Reports", module: "Reports", screen: "reports", icon: FileBarChart },
];

const managerNav: NavCmd[] = [
  { id: "m-dash", label: "Team Dashboard", module: "Home", screen: "manager-dashboard", icon: LayoutDashboard },
  { id: "m-team", label: "Team Overview", module: "Team", screen: "team-overview", icon: Users },
  { id: "m-tt", label: "Team Tasks", module: "Team", screen: "team-tasks", icon: CheckSquare },
  { id: "m-la", label: "Leave Approvals", module: "HR", screen: "leave-approvals", icon: CalendarDays },
  { id: "m-pay", label: "My Payslips", module: "Finance", screen: "my-payslips", icon: FileBadge },
  { id: "m-chat", label: "Team Chat", module: "Communication", screen: "team-chat", icon: MessageCircle },
];

const userNav: NavCmd[] = [
  { id: "u-dash", label: "My Dashboard", module: "Home", screen: "user-dashboard", icon: LayoutDashboard },
  { id: "u-tasks", label: "My Tasks", module: "Workspace", screen: "my-tasks", icon: CheckSquare },
  { id: "u-leaves", label: "My Leaves", module: "HR", screen: "my-leaves", icon: CalendarDays },
  { id: "u-pay", label: "My Payslips", module: "Finance", screen: "my-payslips", icon: FileBadge },
  { id: "u-chat", label: "Team Chat", module: "Communication", screen: "team-chat", icon: MessageCircle },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const { userRole, setActiveScreen, setActiveModule, logout } = useERPStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  const nav =
    userRole === "admin" ? adminNav : userRole === "manager" ? managerNav : userNav;

  const go = (cmd: NavCmd) => {
    setActiveScreen(cmd.screen);
    setActiveModule(cmd.label);
    setOpen(false);
  };

  const handleSignOut = async () => {
    const wasAdmin = userRole === "admin";
    setOpen(false);
    await logout();
    router.replace(wasAdmin ? "/admin/login" : "/login");
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title="Command palette"
      description="Jump to any screen or run a quick action."
      className="glass-popover"
    >
      <CommandInput placeholder="Type a screen, action, or vendor…" />
      <CommandList>
        <CommandEmpty>No matches.</CommandEmpty>

        <CommandGroup heading="Navigate">
          {nav.map((cmd) => {
            const Icon = cmd.icon;
            return (
              <CommandItem key={cmd.id} value={`${cmd.module} ${cmd.label}`} onSelect={() => go(cmd)}>
                <Icon className="h-4 w-4 text-brand" />
                <span className="flex-1">{cmd.label}</span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  {cmd.module}
                </span>
              </CommandItem>
            );
          })}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Actions">
          <CommandItem
            value="theme toggle dark light"
            onSelect={() => {
              setTheme(theme === "dark" ? "light" : "dark");
              setOpen(false);
            }}
          >
            {theme === "dark" ? <Sun className="h-4 w-4 text-brand" /> : <Moon className="h-4 w-4 text-brand" />}
            <span className="flex-1">
              Switch to {theme === "dark" ? "light" : "dark"} mode
            </span>
            <CommandShortcut>theme</CommandShortcut>
          </CommandItem>
          <CommandItem value="sign out logout" onSelect={handleSignOut}>
            <LogOut className="h-4 w-4 text-brand" />
            <span className="flex-1">Sign out</span>
            <CommandShortcut>auth</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
