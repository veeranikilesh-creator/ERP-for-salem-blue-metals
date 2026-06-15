"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ERPSidebar } from "@/components/erp/erp-sidebar";
import { ERPHeader } from "@/components/erp/erp-header";
import { ManagerDashboard } from "@/components/erp/manager-dashboard";
import { UserDashboard } from "@/components/erp/user-dashboard";
import { useERPStore } from "@/lib/erp-store";

const managerScreens: Record<string, React.ComponentType> = {
  "manager-dashboard": ManagerDashboard,
  "team-overview": ManagerDashboard,
  "team-tasks": ManagerDashboard,
  "leave-approvals": ManagerDashboard,
  "user-dashboard": UserDashboard,
  "my-tasks": UserDashboard,
  "my-leaves": UserDashboard,
  "my-payslips": UserDashboard,
  "team-chat": UserDashboard,
};

export default function ManagerPortal() {
  const router = useRouter();
  const { activeScreen, userRole, isAuthenticated, authChecked, refreshSession } = useERPStore();

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    if (authChecked && !isAuthenticated) router.replace("/login");
    if (authChecked && isAuthenticated && userRole !== "manager") {
      router.replace(userRole === "admin" ? "/admin" : "/user");
    }
  }, [authChecked, isAuthenticated, userRole, router]);

  if (!authChecked || !isAuthenticated || userRole !== "manager") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 font-mono text-xs uppercase tracking-widest text-zinc-500">
        [ authenticating… ]
      </div>
    );
  }

  const ActiveScreen = managerScreens[activeScreen] || ManagerDashboard;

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
