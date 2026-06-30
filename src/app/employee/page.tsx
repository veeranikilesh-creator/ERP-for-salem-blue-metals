"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CheckSquare, CalendarDays, FileBadge, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ShellProvider } from "@/components/admin/shell-context";
import { TopBar } from "@/components/admin/top-bar";
import { UserSidebar } from "@/components/admin/user-sidebar";
import { RightPanel } from "@/components/admin/right-panel";
import { StatusBar } from "@/components/admin/status-bar";
import { UserDashboard } from "@/components/erp/user-dashboard";
import { PlaceholderScreen } from "@/components/erp/placeholder-screen";
import { SettingsScreen } from "@/components/erp/settings-screen";
import { MyLeavesScreen as RealMyLeavesScreen } from "@/components/erp/my-leaves-screen";
import { useERPStore } from "@/lib/erp-store";

const MyTasksScreen = () => (
  <PlaceholderScreen
    title="My Tasks"
    module="Workspace"
    icon={CheckSquare}
    description="Tasks assigned to you across active projects."
    stats={[
      { label: "Total", value: "12" },
      { label: "In Progress", value: "5" },
      { label: "Overdue", value: "2" },
      { label: "Completed", value: "5" },
    ]}
    columns={[
      { key: "id", label: "Task" },
      { key: "title", label: "Title" },
      { key: "project", label: "Project" },
      { key: "priority", label: "Priority" },
      { key: "due", label: "Due" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { id: "T-301", title: "Implement password reset", project: "Atlas", priority: "High", due: "2025-06-18", status: "In Progress" },
      { id: "T-302", title: "Write API contract for /orders", project: "Mercury", priority: "Medium", due: "2025-06-20", status: "In Progress" },
      { id: "T-303", title: "Fix tooltip alignment", project: "Atlas", priority: "Low", due: "2025-06-15", status: "Completed" },
      { id: "T-304", title: "Sprint retro notes", project: "Atlas", priority: "Low", due: "2025-06-13", status: "Overdue" },
      { id: "T-305", title: "Review PR #482", project: "Mercury", priority: "Medium", due: "2025-06-16", status: "Pending" },
    ]}
  />
);

const MyLeavesScreen = () => (
  <PlaceholderScreen
    title="My Leaves"
    module="HR"
    icon={CalendarDays}
    description="Your leave balance and history."
    stats={[
      { label: "Balance", value: "13d" },
      { label: "Used", value: "5d" },
      { label: "Pending", value: "1d" },
      { label: "Carry Fwd", value: "3d" },
    ]}
    columns={[
      { key: "id", label: "Req" },
      { key: "type", label: "Type" },
      { key: "from", label: "From" },
      { key: "to", label: "To" },
      { key: "days", label: "Days", align: "right" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { id: "LV-409", type: "Casual", from: "2025-06-20", to: "2025-06-21", days: 2, status: "Pending" },
      { id: "LV-402", type: "Sick", from: "2025-05-08", to: "2025-05-08", days: 1, status: "Approved" },
      { id: "LV-398", type: "Vacation", from: "2025-04-14", to: "2025-04-17", days: 4, status: "Approved" },
      { id: "LV-389", type: "Casual", from: "2025-03-21", to: "2025-03-21", days: 1, status: "Rejected" },
    ]}
  />
);

const MyPayslipsScreen = () => (
  <PlaceholderScreen
    title="My Payslips"
    module="Finance"
    icon={FileBadge}
    description="Your monthly payslips."
    stats={[
      { label: "Net (May)", value: "\u20b94,820" },
      { label: "YTD Gross", value: "\u20b928,500" },
      { label: "YTD Tax", value: "\u20b95,720" },
      { label: "Next Payday", value: "Jun 30" },
    ]}
    columns={[
      { key: "period", label: "Period" },
      { key: "gross", label: "Gross", align: "right" },
      { key: "deductions", label: "Deductions", align: "right" },
      { key: "net", label: "Net Pay", align: "right" },
      { key: "issued", label: "Issued" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { period: "May 2025", gross: "\u20b96,100", deductions: "\u20b91,280", net: "\u20b94,820", issued: "2025-05-31", status: "Paid" },
      { period: "Apr 2025", gross: "\u20b96,100", deductions: "\u20b91,280", net: "\u20b94,820", issued: "2025-04-30", status: "Paid" },
      { period: "Mar 2025", gross: "\u20b96,100", deductions: "\u20b91,280", net: "\u20b94,820", issued: "2025-03-31", status: "Paid" },
      { period: "Feb 2025", gross: "\u20b95,800", deductions: "\u20b91,180", net: "\u20b94,620", issued: "2025-02-28", status: "Paid" },
    ]}
  />
);

const TeamChatScreen = () => (
  <PlaceholderScreen
    title="Team Chat"
    module="Communication"
    icon={MessageCircle}
    description="Recent activity in your channels."
    stats={[
      { label: "Channels", value: "5" },
      { label: "Unread", value: "7" },
      { label: "Mentions", value: "2" },
      { label: "Online Now", value: "12" },
    ]}
    columns={[
      { key: "channel", label: "Channel" },
      { key: "from", label: "From" },
      { key: "preview", label: "Preview" },
      { key: "time", label: "Time" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { channel: "#atlas-team", from: "Maya Manager", preview: "Standup at 10:30", time: "09:58", status: "Active" },
      { channel: "#general", from: "Priya Patel", preview: "Town hall recording is up", time: "09:30", status: "Active" },
      { channel: "#dev-help", from: "Sara Khan", preview: "Anyone seen flaky e2e?", time: "09:12", status: "Active" },
      { channel: "#random", from: "Anita Gupta", preview: "Lunch at the new place?", time: "08:55", status: "Active" },
    ]}
  />
);

const employeeScreens: Record<string, React.ComponentType> = {
  "user-dashboard": UserDashboard,
  "my-tasks": MyTasksScreen,
  "my-leaves": RealMyLeavesScreen,
  "my-payslips": MyPayslipsScreen,
  "team-chat": TeamChatScreen,
  settings: SettingsScreen,
};

export default function EmployeePortal() {
  const router = useRouter();
  const { activeScreen, userRole, isAuthenticated, authChecked, refreshSession } = useERPStore();

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    if (authChecked && !isAuthenticated) router.replace("/employee/login");
    if (authChecked && isAuthenticated && userRole !== "employee") {
      router.replace(userRole === "superadmin" ? "/admin" : userRole === "admin" ? "/manager" : "/user");
    }
  }, [authChecked, isAuthenticated, userRole, router]);

  if (!authChecked || !isAuthenticated || userRole !== "employee") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background font-mono text-xs uppercase tracking-widest text-muted-foreground">
        [ authenticating… ]
      </div>
    );
  }

  const ActiveScreen = employeeScreens[activeScreen] || UserDashboard;

  return (
    <ShellProvider>
      <div className="h-screen flex flex-col bg-background text-foreground overflow-hidden">
        <TopBar />
        <div className="flex-1 flex overflow-hidden">
          <UserSidebar />
          <main className="flex-1 overflow-y-auto bg-muted/20">
            <div className="p-6 max-w-[1600px] mx-auto relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeScreen}
                  initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
                  transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
                >
                  <ActiveScreen />
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
          <RightPanel />
        </div>
        <StatusBar />
      </div>
    </ShellProvider>
  );
}
