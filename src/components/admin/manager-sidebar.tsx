"use client";

import {
  LayoutDashboard,
  TrendingUp,
  Banknote,
  CreditCard,
  Receipt,
  Wallet,
  HandCoins,
  FileText,
  Target,
  Users,
  Building2,
  Handshake,
  CalendarCheck,
  Megaphone,
  Factory,
  Cog,
  FileBarChart,
  BarChart3,
  Package,
  ShieldCheck,
  History,
  Settings,
} from "lucide-react";
import { LucideIcon } from "lucide-react";
import { useShell } from "./shell-context";
import { useERPStore, ERPScreen } from "@/lib/erp-store";

type NavItem = { screen: ERPScreen; label: string; icon: LucideIcon };
type NavGroup = { title: string; items: NavItem[] };

const GROUPS: NavGroup[] = [
  {
    title: "Workspace",
    items: [{ screen: "admin-dashboard", label: "Home", icon: LayoutDashboard }],
  },
  {
    title: "Sales",
    items: [
      { screen: "daily-sales", label: "Daily Sales", icon: TrendingUp },
      { screen: "cash-sales", label: "Cash Sales", icon: Banknote },
      { screen: "credit-sales", label: "Credit Sales", icon: CreditCard },
      { screen: "invoices", label: "Invoices", icon: FileText },
    ],
  },
  {
    title: "Finance",
    items: [
      { screen: "purchase-expenses", label: "Purchase Expenses", icon: Receipt },
      { screen: "cash-in-hand", label: "Cash in Hand", icon: Wallet },
      { screen: "credit-collection", label: "Credit Collection", icon: HandCoins },
    ],
  },
  {
    title: "CRM",
    items: [
      { screen: "leads", label: "Leads", icon: Target },
      { screen: "contacts", label: "Contacts", icon: Users },
      { screen: "accounts", label: "Accounts", icon: Building2 },
      { screen: "deals", label: "Deals", icon: Handshake },
      { screen: "activities", label: "Activities", icon: CalendarCheck },
      { screen: "campaigns", label: "Campaigns", icon: Megaphone },
    ],
  },
  {
    title: "Manufacturing",
    items: [
      { screen: "work-orders", label: "Work Orders", icon: Factory },
      { screen: "bom", label: "BOM", icon: Cog },
    ],
  },
  {
    title: "Analytics",
    items: [
      { screen: "reports", label: "Reports", icon: FileBarChart },
      { screen: "dashboards", label: "Dashboards", icon: BarChart3 },
    ],
  },
  {
    title: "System",
    items: [
      { screen: "products", label: "Products", icon: Package },
      { screen: "users", label: "Users", icon: ShieldCheck },
      { screen: "audit-log", label: "Audit Log", icon: History },
    ],
  },
];

export function ManagerSidebar() {
  const { sidebarCollapsed } = useShell();
  const { activeScreen, setActiveScreen } = useERPStore();

  return (
    <aside
      className={`shrink-0 border-r border-border bg-background flex flex-col transition-all duration-200 ${
        sidebarCollapsed ? "w-12" : "w-56"
      }`}
    >
      <nav className="flex-1 overflow-y-auto py-2">
        {GROUPS.map((group) => (
          <div key={group.title} className="mb-2">
            {!sidebarCollapsed && (
              <div className="px-4 py-1.5 text-[9px] font-mono uppercase tracking-widest text-muted-foreground/70">
                {group.title}
              </div>
            )}
            {sidebarCollapsed && group.title !== "Workspace" && (
              <div className="mx-2 my-1 border-t border-border" />
            )}
            {group.items.map((item) => {
              const active = activeScreen === item.screen;
              const Icon = item.icon;
              return (
                <button
                  key={item.screen}
                  onClick={() => setActiveScreen(item.screen)}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-1.5 mx-1 my-0.5 rounded-md text-xs transition-colors ${
                    active
                      ? "bg-brand/10 text-brand"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="border-t border-border p-1">
        <button
          onClick={() => setActiveScreen("settings")}
          title={sidebarCollapsed ? "Settings" : undefined}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-xs transition-colors ${
            activeScreen === "settings"
              ? "bg-brand/10 text-brand"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          <Settings className="h-4 w-4 shrink-0" />
          {!sidebarCollapsed && <span>Settings</span>}
        </button>
      </div>
    </aside>
  );
}
