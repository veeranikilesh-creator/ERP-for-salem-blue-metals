"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ERPSidebar } from "@/components/erp/erp-sidebar";
import { ERPHeader } from "@/components/erp/erp-header";
import { Dashboard } from "@/components/erp/dashboard";
import { InvoiceList } from "@/components/erp/invoice-list";
import { EmployeeDirectory } from "@/components/erp/employee-directory";
import { InventoryGrid } from "@/components/erp/inventory-grid";
import { PurchaseOrderForm } from "@/components/erp/purchase-order-form";
import { useERPStore } from "@/lib/erp-store";

const adminScreens: Record<string, React.ComponentType> = {
  dashboard: Dashboard,
  invoices: InvoiceList,
  employees: EmployeeDirectory,
  inventory: InventoryGrid,
  "purchase-order": PurchaseOrderForm,
};

export default function AdminPortal() {
  const router = useRouter();
  const { activeScreen, userRole, isAuthenticated, authChecked, refreshSession } = useERPStore();

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    if (authChecked && !isAuthenticated) router.replace("/admin/login");
    if (authChecked && isAuthenticated && userRole !== "admin") {
      router.replace(userRole === "manager" ? "/manager" : "/user");
    }
  }, [authChecked, isAuthenticated, userRole, router]);

  if (!authChecked || !isAuthenticated || userRole !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 font-mono text-xs uppercase tracking-widest text-zinc-500">
        [ authenticating… ]
      </div>
    );
  }

  const ActiveScreen = adminScreens[activeScreen] || Dashboard;

  return (
    <div className="flex h-screen overflow-hidden">
      <ERPSidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <ERPHeader />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 max-w-[1600px] mx-auto">
            <ActiveScreen />
          </div>
        </main>
      </div>
    </div>
  );
}
