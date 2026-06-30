"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CheckSquare, CalendarDays, FileBadge, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ShellProvider } from "@/components/admin/shell-context";
import { TopBar } from "@/components/admin/top-bar";
import { ManagerTeamSidebar } from "@/components/admin/manager-team-sidebar";
import { RightPanel } from "@/components/admin/right-panel";
import { StatusBar } from "@/components/admin/status-bar";
import { ManagerDashboard } from "@/components/erp/manager-dashboard";
import { PlaceholderScreen } from "@/components/erp/placeholder-screen";
import { TeamGrid } from "@/components/erp/team-grid";
import { SettingsScreen } from "@/components/erp/settings-screen";
import { MyLeavesScreen as RealMyLeavesScreen } from "@/components/erp/my-leaves-screen";
import { useERPStore } from "@/lib/erp-store";

const TeamOverviewScreen = () => (
  <PlaceholderScreen
    title="Team Overview"
    module="Team"
    icon={CheckSquare}
    description="Team composition and recent activity."
    stats={[
      { label: "Team Size", value: "14" },
      { label: "Active", value: "12" },
      { label: "On Leave", value: "2" },
      { label: "Open Roles", value: "3" },
    ]}
    columns={[
      { key: "name", label: "Member" },
      { key: "role", label: "Role" },
      { key: "project", label: "Project" },
      { key: "load", label: "Load", align: "right" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { name: "John Doe", role: "Senior Engineer", project: "Atlas", load: "80%", status: "Active" },
      { name: "Sara Khan", role: "Engineer", project: "Atlas", load: "70%", status: "Active" },
      { name: "Mike Chen", role: "Senior Engineer", project: "Mercury", load: "65%", status: "On Leave" },
      { name: "Priya Patel", role: "Designer", project: "Atlas", load: "90%", status: "Active" },
      { name: "Karan Verma", role: "QA Lead", project: "Mercury", load: "75%", status: "Active" },
      { name: "Anita Gupta", role: "Engineer", project: "Mercury", load: "60%", status: "Active" },
    ]}
  />
);

const TeamTasksScreen = () => (
  <PlaceholderScreen
    title="Team Tasks"
    module="Team"
    icon={CheckSquare}
    description="Tasks across your team this sprint."
    stats={[
      { label: "Total Tasks", value: "48" },
      { label: "In Progress", value: "18" },
      { label: "Overdue", value: "4" },
      { label: "Completed", value: "26" },
    ]}
    columns={[
      { key: "id", label: "Task" },
      { key: "title", label: "Title" },
      { key: "assignee", label: "Assignee" },
      { key: "priority", label: "Priority" },
      { key: "due", label: "Due" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { id: "T-211", title: "Review Q2 budget proposal", assignee: "John Doe", priority: "High", due: "2025-06-18", status: "In Progress" },
      { id: "T-212", title: "Refactor checkout flow", assignee: "Sara Khan", priority: "Medium", due: "2025-06-22", status: "In Progress" },
      { id: "T-213", title: "Vendor scorecard refresh", assignee: "Mike Chen", priority: "Low", due: "2025-06-25", status: "Pending" },
      { id: "T-214", title: "Design auth screens v2", assignee: "Priya Patel", priority: "High", due: "2025-06-12", status: "Overdue" },
      { id: "T-215", title: "QA regression — sprint 14", assignee: "Karan Verma", priority: "Medium", due: "2025-06-20", status: "In Progress" },
      { id: "T-216", title: "Optimize SQL on /reports", assignee: "Anita Gupta", priority: "High", due: "2025-06-19", status: "Pending" },
    ]}
  />
);

const LeaveApprovalsScreen = () => (
  <PlaceholderScreen
    title="Leave Approvals"
    module="HR"
    icon={CalendarDays}
    description="Leave requests waiting on your decision."
    stats={[
      { label: "Pending", value: "4" },
      { label: "Approved (30d)", value: "9" },
      { label: "Rejected (30d)", value: "1" },
      { label: "Team On Leave Today", value: "2" },
    ]}
    columns={[
      { key: "id", label: "Req" },
      { key: "name", label: "Employee" },
      { key: "type", label: "Type" },
      { key: "from", label: "From" },
      { key: "to", label: "To" },
      { key: "days", label: "Days", align: "right" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { id: "LV-409", name: "John Doe", type: "Casual", from: "2025-06-20", to: "2025-06-21", days: 2, status: "Pending" },
      { id: "LV-408", name: "Sara Khan", type: "Sick", from: "2025-06-15", to: "2025-06-16", days: 2, status: "Approved" },
      { id: "LV-407", name: "Mike Chen", type: "Vacation", from: "2025-06-25", to: "2025-07-01", days: 7, status: "Pending" },
      { id: "LV-406", name: "Priya Patel", type: "Casual", from: "2025-06-12", to: "2025-06-12", days: 1, status: "Approved" },
      { id: "LV-405", name: "Anita Gupta", type: "Vacation", from: "2025-07-10", to: "2025-07-14", days: 5, status: "Pending" },
    ]}
  />
);

const MyPayslipsScreen = () => (
  <PlaceholderScreen
    title="My Payslips"
    module="Finance"
    icon={FileBadge}
    description="Your payslips and YTD earnings."
    stats={[
      { label: "Net (May)", value: "\u20b96,420" },
      { label: "YTD Gross", value: "\u20b938,200" },
      { label: "YTD Tax", value: "\u20b97,640" },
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
      { period: "May 2025", gross: "\u20b98,100", deductions: "\u20b91,680", net: "\u20b96,420", issued: "2025-05-31", status: "Paid" },
      { period: "Apr 2025", gross: "\u20b98,100", deductions: "\u20b91,680", net: "\u20b96,420", issued: "2025-04-30", status: "Paid" },
      { period: "Mar 2025", gross: "\u20b98,100", deductions: "\u20b91,680", net: "\u20b96,420", issued: "2025-03-31", status: "Paid" },
      { period: "Feb 2025", gross: "\u20b97,800", deductions: "\u20b91,580", net: "\u20b96,220", issued: "2025-02-28", status: "Paid" },
    ]}
  />
);

const TeamChatScreen = () => (
  <PlaceholderScreen
    title="Team Chat"
    module="Communication"
    icon={MessageCircle}
    description="Recent activity across your team channels."
    stats={[
      { label: "Channels", value: "8" },
      { label: "Unread", value: "12" },
      { label: "Mentions", value: "3" },
      { label: "Online Now", value: "9" },
    ]}
    columns={[
      { key: "channel", label: "Channel" },
      { key: "from", label: "From" },
      { key: "preview", label: "Preview" },
      { key: "time", label: "Time" },
      { key: "status", label: "Status" },
    ]}
    rows={[
      { channel: "#atlas-team", from: "Sara Khan", preview: "PR #482 ready for review", time: "10:42", status: "Active" },
      { channel: "#general", from: "Priya Patel", preview: "Sprint demo Friday 4pm", time: "10:15", status: "Active" },
      { channel: "#mercury-eng", from: "Karan Verma", preview: "Staging is back up", time: "09:55", status: "Active" },
      { channel: "#random", from: "Anita Gupta", preview: "Coffee run anyone?", time: "09:30", status: "Active" },
    ]}
  />
);

const managerScreens: Record<string, React.ComponentType> = {
  "manager-dashboard": ManagerDashboard,
  "team-overview": TeamGrid,
  "team-tasks": TeamTasksScreen,
  "leave-approvals": LeaveApprovalsScreen,
  "my-payslips": MyPayslipsScreen,
  "team-chat": TeamChatScreen,
  settings: SettingsScreen,
};

export default function UserPortal() {
  const router = useRouter();
  const { activeScreen, userRole, isAuthenticated, authChecked, refreshSession } = useERPStore();

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  useEffect(() => {
    if (authChecked && !isAuthenticated) router.replace("/login");
    if (authChecked && isAuthenticated && userRole !== "manager") {
      router.replace(userRole === "superadmin" ? "/admin" : userRole === "admin" ? "/manager" : "/employee");
    }
  }, [authChecked, isAuthenticated, userRole, router]);

  if (!authChecked || !isAuthenticated || userRole !== "manager") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background font-mono text-xs uppercase tracking-widest text-muted-foreground">
        [ authenticating… ]
      </div>
    );
  }

  const ActiveScreen = managerScreens[activeScreen] || ManagerDashboard;

  return (
    <ShellProvider>
      <div className="h-screen flex flex-col bg-background text-foreground overflow-hidden">
        <TopBar />
        <div className="flex-1 flex overflow-hidden">
          <ManagerTeamSidebar />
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
