"use client";

import { useEffect, useState } from "react";
import { Users, ClipboardList, CalendarCheck, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useERPStore } from "@/lib/erp-store";

type Employee = {
  id: string;
  name: string;
  role: string;
  department: string;
  status: string;
  avatar: string;
};

export function ManagerDashboard() {
  const { setActiveScreen, setActiveModule } = useERPStore();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  const goTo = (
    screen: "team-overview" | "team-tasks" | "leave-approvals",
    module: string,
  ) => {
    setActiveScreen(screen);
    setActiveModule(module);
  };

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/employees", { cache: "no-store" });
        const data = await res.json();
        if (active) setEmployees(data.items ?? []);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const activeCount = employees.filter((e) => e.status === "Active").length;
  const pendingLeaves = 4; // placeholder
  const teamTasks = 18; // placeholder

  const stats: Array<{
    label: string;
    value: number | string;
    icon: typeof Users;
    hint: string;
    onClick: () => void;
  }> = [
    {
      label: "Team Members",
      value: employees.length,
      icon: Users,
      hint: `${activeCount} active`,
      onClick: () => goTo("team-overview", "Team"),
    },
    {
      label: "Pending Leaves",
      value: pendingLeaves,
      icon: CalendarCheck,
      hint: "Awaiting your approval",
      onClick: () => goTo("leave-approvals", "HR"),
    },
    {
      label: "Open Tasks",
      value: teamTasks,
      icon: ClipboardList,
      hint: "Across the team",
      onClick: () => goTo("team-tasks", "Team"),
    },
    {
      label: "Team Performance",
      value: "92%",
      icon: TrendingUp,
      hint: "Quarterly KPIs",
      onClick: () => goTo("team-overview", "Team"),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-medium">Manager Dashboard</h1>
        <p className="text-xs text-muted-foreground">
          Overview of your team and pending approvals.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map((s) => (
          <Card
            key={s.label}
            role="button"
            tabIndex={0}
            onClick={s.onClick}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                s.onClick();
              }
            }}
            className="rounded-lg border border-border bg-background cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand/40"
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="h-9 w-9 rounded-lg bg-brand/10 flex items-center justify-center">
                  <s.icon className="h-4 w-4 text-brand" />
                </div>
              </div>
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-sm font-medium mt-1">{s.label}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.hint}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="rounded-lg border border-border bg-background">
        <CardHeader>
          <CardTitle className="text-base">My Team</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-sm text-muted-foreground py-6 text-center">Loading…</div>
          ) : employees.length === 0 ? (
            <div className="text-sm text-muted-foreground py-6 text-center">No team members yet.</div>
          ) : (
            <div className="divide-y">
              {employees.slice(0, 8).map((e) => (
                <div key={e.id} className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-brand text-brand-foreground text-xs font-semibold flex items-center justify-center">
                      {e.avatar}
                    </div>
                    <div>
                      <div className="text-sm font-medium">{e.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {e.role} · {e.department}
                      </div>
                    </div>
                  </div>
                  <Badge variant={e.status === "Active" ? "default" : "secondary"} className="text-[10px]">
                    {e.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
