"use client";

import {
  LayoutDashboard,
  Users,
  CheckSquare,
  CalendarDays,
  FileBadge,
  MessageCircle,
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
    items: [{ screen: "manager-dashboard", label: "Home", icon: LayoutDashboard }],
  },
  {
    title: "Team",
    items: [
      { screen: "team-overview", label: "Team Overview", icon: Users },
      { screen: "team-tasks", label: "Team Tasks", icon: CheckSquare },
      { screen: "leave-approvals", label: "Leave Approvals", icon: CalendarDays },
    ],
  },
  {
    title: "Finance",
    items: [{ screen: "my-payslips", label: "My Payslips", icon: FileBadge }],
  },
  {
    title: "Communication",
    items: [{ screen: "team-chat", label: "Team Chat", icon: MessageCircle }],
  },
];

export function ManagerTeamSidebar() {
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
