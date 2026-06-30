"use client";

import { useEffect, useState } from "react";
import { Users, UserPlus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

type Employee = {
  id: string;
  name: string;
  role: string;
  department: string;
  status: string;
  avatar: string;
};

const palette = [
  ["#f97316", "#ea580c"],
  ["#06b6d4", "#0891b2"],
  ["#a855f7", "#7c3aed"],
  ["#10b981", "#059669"],
  ["#f43f5e", "#e11d48"],
  ["#3b82f6", "#1d4ed8"],
  ["#f59e0b", "#d97706"],
  ["#8b5cf6", "#6d28d9"],
];

const gradFor = (name: string) => {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return palette[h % palette.length];
};

const statusBadge = (s: string) => {
  const v = s.toLowerCase();
  if (v === "active") return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400";
  if (v.includes("leave")) return "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";
  return "bg-muted text-muted-foreground";
};

export function TeamGrid() {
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

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-brand-soft ring-1 ring-[color:var(--brand)]/30 flex items-center justify-center brand-glow">
          <Users className="h-5 w-5 text-brand" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight neon-orange">Team Overview</h1>
          <p className="text-sm text-muted-foreground">
            {loading ? "Loading…" : `${employees.length} members · ${activeCount} active`}
          </p>
        </div>
        <Button
          onClick={() => toast.info("Add Member", { description: "Member intake is admin-only." })}
          className="btn-shimmer ml-auto bg-[#f97316] hover:bg-[#ea580c] text-white gap-1.5"
        >
          <UserPlus className="h-4 w-4" /> Add Member
        </Button>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Card key={i} className="glass-card !bg-transparent rounded-xl animate-pulse">
              <CardContent className="p-5 h-40" />
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {employees.map((e) => {
            const [from, to] = gradFor(e.name);
            return (
              <Card
                key={e.id}
                className="glass-card cursor-glow !bg-transparent rounded-xl cursor-pointer"
                onClick={() => toast.info(e.name, { description: `${e.role} · ${e.department}` })}
              >
                <CardContent className="p-5 flex flex-col items-center text-center gap-2.5">
                  <div
                    className="h-14 w-14 rounded-full flex items-center justify-center text-lg font-bold text-white"
                    style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
                  >
                    {e.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{e.name}</div>
                    <div className="text-xs text-muted-foreground">{e.role}</div>
                    <div className="text-[11px] text-muted-foreground/70 mt-0.5">{e.department}</div>
                  </div>
                  <Badge className={`text-[10px] ${statusBadge(e.status)}`}>{e.status}</Badge>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
