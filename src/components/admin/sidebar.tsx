"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  ShoppingCart,
  Receipt,
  CreditCard,
  Wallet,
  Calculator,
  UserCog,
  Briefcase,
  CalendarDays,
  IndianRupee,
  Boxes,
  Warehouse,
  AlertTriangle,
  Truck,
  ClipboardList,
  Settings,
} from "lucide-react";
import { LucideIcon } from "lucide-react";
import { useShell } from "./shell-context";

type NavItem = { href: string; label: string; icon: LucideIcon };
type NavGroup = { title: string; items: NavItem[] };

const GROUPS: NavGroup[] = [
  {
    title: "Workspace",
    items: [{ href: "/admin", label: "Home", icon: LayoutDashboard }],
  },
  {
    title: "Sales",
    items: [
      { href: "/admin/invoices", label: "Invoices", icon: FileText },
      { href: "/admin/quotations", label: "Quotations", icon: Receipt },
      { href: "/admin/sales-orders", label: "Sales Orders", icon: ShoppingCart },
    ],
  },
  {
    title: "Finance",
    items: [
      { href: "/admin/payments", label: "Payments", icon: CreditCard },
      { href: "/admin/expenses", label: "Expenses", icon: Wallet },
      { href: "/admin/tax-returns", label: "Tax Returns", icon: Calculator },
    ],
  },
  {
    title: "HR & Payroll",
    items: [
      { href: "/admin/employees", label: "Employees", icon: UserCog },
      { href: "/admin/departments", label: "Departments", icon: Briefcase },
      { href: "/admin/leave-requests", label: "Leave Requests", icon: CalendarDays },
      { href: "/admin/payroll", label: "Payroll", icon: IndianRupee },
    ],
  },
  {
    title: "Inventory",
    items: [
      { href: "/admin/stock", label: "Stock Items", icon: Boxes },
      { href: "/admin/warehouses", label: "Warehouses", icon: Warehouse },
      { href: "/admin/stock-alerts", label: "Stock Alerts", icon: AlertTriangle },
    ],
  },
  {
    title: "Procurement",
    items: [
      { href: "/admin/vendors", label: "Vendors", icon: Truck },
      { href: "/admin/purchase-orders", label: "Purchase Orders", icon: ClipboardList },
    ],
  },
];

export function Sidebar() {
  const { sidebarCollapsed } = useShell();
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || (href !== "/admin" && pathname.startsWith(href));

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
              const active = isActive(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={`flex items-center gap-3 px-3 py-1.5 mx-1 my-0.5 rounded-md text-xs transition-colors ${
                    active
                      ? "bg-brand/10 text-brand"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="border-t border-border p-1">
        <Link
          href="/admin/settings"
          title={sidebarCollapsed ? "Settings" : undefined}
          className={`flex items-center gap-3 px-3 py-2 rounded-md text-xs transition-colors ${
            isActive("/admin/settings")
              ? "bg-brand/10 text-brand"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          <Settings className="h-4 w-4 shrink-0" />
          {!sidebarCollapsed && <span>Settings</span>}
        </Link>
      </div>
    </aside>
  );
}
