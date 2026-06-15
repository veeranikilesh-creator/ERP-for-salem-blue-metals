"use client";

import { useEffect, useState } from "react";
import { Users, ClipboardList, CalendarCheck, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Employee = {
  id: string;
  name: string;
  role: string;
  department: string;
  status: string;
  avatar: string;
};

export function ManagerDashboard() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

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

  const stats = [
    {
      label: "Team Members",
      value: employees.length,
      icon: Users,
      hint: `${activeCount} active`,
    },
    {
      label: "Pending Leaves",
      value: pendingLeaves,
      icon: CalendarCheck,
      hint: "Awaiting your approval",
    },
    {
      label: "Open Tasks",
      value: teamTasks,
      icon: ClipboardList,
      hint: "Across the team",
    },
    {
      label: "Team Performance",
      value: "92%",
      icon: TrendingUp,
      hint: "Quarterly KPIs",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Manager Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Overview of your team and pending approvals.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="h-9 w-9 rounded-lg bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center">
                  <s.icon className="h-4 w-4 text-[#2563EB]" />
                </div>
              </div>
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-sm font-medium mt-1">{s.label}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.hint}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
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
                    <div className="h-9 w-9 rounded-full bg-[#2563EB] text-white text-xs font-semibold flex items-center justify-center">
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
