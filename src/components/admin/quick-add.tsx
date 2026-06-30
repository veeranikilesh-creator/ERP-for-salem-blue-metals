"use client";

import { Plus, Target, Users, Building2, Handshake, CalendarCheck, Receipt, FileText, UserCog, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { useAdminStore, newId, ModuleKey } from "@/lib/admin-store";

const ITEMS: { label: string; icon: typeof Target; route: string; key: ModuleKey; build: () => Record<string, unknown> }[] = [
  { label: "Lead", icon: Target, route: "/admin/leads", key: "leads", build: () => ({ name: "Untitled lead", company: "—", email: "—", phone: "—", source: "Web", status: "New", owner: "Unassigned", created: new Date().toISOString().slice(0, 10) }) },
  { label: "Contact", icon: Users, route: "/admin/contacts", key: "contacts", build: () => ({ name: "Untitled contact", title: "—", account: "—", email: "—", phone: "—", owner: "Unassigned" }) },
  { label: "Account", icon: Building2, route: "/admin/accounts", key: "accounts", build: () => ({ name: "Untitled account", industry: "—", type: "Prospect", revenue: "—", employees: 0, city: "—" }) },
  { label: "Deal", icon: Handshake, route: "/admin/deals", key: "deals", build: () => ({ name: "Untitled deal", account: "—", amount: "₹0", stage: "Qualification", closing: new Date().toISOString().slice(0, 10), owner: "Unassigned" }) },
  { label: "Activity", icon: CalendarCheck, route: "/admin/activities", key: "activities", build: () => ({ subject: "New task", type: "Task", related: "—", due: new Date().toISOString().slice(0, 10), status: "Open", owner: "Unassigned" }) },
  { label: "Invoice", icon: Receipt, route: "/admin/invoices", key: "invoices", build: () => ({ number: `INV-${Date.now().toString().slice(-6)}`, customer: "—", amount: "₹0", issued: new Date().toISOString().slice(0, 10), due: new Date().toISOString().slice(0, 10), status: "Draft" }) },
  { label: "Quotation", icon: FileText, route: "/admin/quotations", key: "quotations", build: () => ({ number: `QT-${Date.now().toString().slice(-6)}`, customer: "—", amount: "₹0", validUntil: new Date().toISOString().slice(0, 10), status: "Draft" }) },
  { label: "Sales Order", icon: ShoppingCart, route: "/admin/sales-orders", key: "sales-orders", build: () => ({ number: `SO-${Date.now().toString().slice(-6)}`, customer: "—", amount: "₹0", orderDate: new Date().toISOString().slice(0, 10), status: "Pending" }) },
  { label: "Employee", icon: UserCog, route: "/admin/employees", key: "employees", build: () => ({ empNo: `EMP-${Date.now().toString().slice(-5)}`, name: "New hire", department: "—", designation: "—", joined: new Date().toISOString().slice(0, 10), status: "Active" }) },
];

export function QuickAdd() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const create = useAdminStore((s) => s.createRecord);
  const pushNotice = useAdminStore((s) => s.pushNotice);

  const handle = (item: (typeof ITEMS)[number]) => {
    const id = newId(item.label.slice(0, 2).toUpperCase());
    create(item.key, { id, ...item.build() });
    pushNotice(`Quick add: ${item.label}`, `Draft ${item.label.toLowerCase()} created — open to fill details`);
    toast.success(`New ${item.label} created`, { description: "Opening the list…", action: { label: "Open", onClick: () => router.push(item.route) } });
    router.push(item.route);
    setOpen(false);
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <button
          aria-label="Quick add"
          className={`fixed bottom-10 right-6 h-12 w-12 rounded-full bg-brand text-brand-foreground shadow-lg hover:shadow-xl transition-all flex items-center justify-center z-20 ${open ? "rotate-45" : ""}`}
        >
          <Plus className="h-5 w-5" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="end" className="w-56 mb-2">
        <DropdownMenuLabel className="text-[10px] uppercase tracking-wider text-muted-foreground">
          Quick create
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <DropdownMenuItem key={item.label} className="text-xs cursor-pointer" onClick={() => handle(item)}>
              <Icon className="h-3.5 w-3.5 mr-2 text-muted-foreground" />
              New {item.label}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
