"use client";

import { Plus, Rocket, AlarmClock, Activity } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

type Project = {
  name: string;
  description: string;
  status: "In Progress" | "Review" | "Planning" | "Completed" | "At Risk";
  progress: number;
  due: string;
  team: { initials: string; from: string; to: string }[];
  extra?: number;
};

const projects: Project[] = [
  {
    name: "Atlas Platform v2.0",
    description: "Rebuild of core platform with microservices architecture and a new API layer.",
    status: "In Progress",
    progress: 72,
    due: "Jul 31",
    team: [
      { initials: "RK", from: "#f97316", to: "#ea580c" },
      { initials: "SB", from: "#06b6d4", to: "#0891b2" },
      { initials: "AM", from: "#a855f7", to: "#7c3aed" },
    ],
    extra: 4,
  },
  {
    name: "CRM Integration Module",
    description: "Sync Salesforce data pipeline with internal CRM for real-time updates.",
    status: "Review",
    progress: 91,
    due: "Jun 28",
    team: [
      { initials: "NK", from: "#f43f5e", to: "#e11d48" },
      { initials: "VR", from: "#f59e0b", to: "#d97706" },
    ],
  },
  {
    name: "Warehouse Automation",
    description: "IoT-based warehouse management with automated reorder for inventory.",
    status: "Planning",
    progress: 18,
    due: "Sep 15",
    team: [
      { initials: "PM", from: "#3b82f6", to: "#1d4ed8" },
      { initials: "AS", from: "#10b981", to: "#059669" },
    ],
    extra: 6,
  },
  {
    name: "HR Payroll Migration",
    description: "Migration of legacy payroll system to cloud-native infrastructure.",
    status: "Completed",
    progress: 100,
    due: "Done Jun 10",
    team: [
      { initials: "RK", from: "#f97316", to: "#ea580c" },
      { initials: "PM", from: "#a855f7", to: "#7c3aed" },
    ],
  },
  {
    name: "Analytics Dashboard",
    description: "Real-time business-intelligence dashboard with cross-module reporting.",
    status: "In Progress",
    progress: 44,
    due: "Aug 20",
    team: [
      { initials: "SB", from: "#06b6d4", to: "#0891b2" },
      { initials: "NK", from: "#f43f5e", to: "#e11d48" },
    ],
    extra: 3,
  },
  {
    name: "Customer Portal Redesign",
    description: "Full UX overhaul of the client-facing portal with accessibility improvements.",
    status: "At Risk",
    progress: 55,
    due: "Jun 20",
    team: [
      { initials: "AS", from: "#10b981", to: "#059669" },
      { initials: "VR", from: "#f59e0b", to: "#d97706" },
    ],
  },
];

const statusStyle: Record<Project["status"], { badge: string; bar: string }> = {
  "In Progress": {
    badge: "bg-[color:var(--brand)]/15 text-brand",
    bar: "bg-brand",
  },
  Review: {
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
    bar: "bg-amber-500",
  },
  Planning: {
    badge: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400",
    bar: "bg-violet-500",
  },
  Completed: {
    badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    bar: "bg-emerald-500",
  },
  "At Risk": {
    badge: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    bar: "bg-red-500",
  },
};

export function ProjectsBoard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-brand-soft ring-1 ring-[color:var(--brand)]/30 flex items-center justify-center brand-glow">
          <Rocket className="h-5 w-5 text-brand" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight neon-orange">Projects Board</h1>
          <p className="text-sm text-muted-foreground">Active engagements across the company.</p>
        </div>
        <Button
          onClick={() =>
            toast.info("New Project", { description: "Project intake form is not yet available." })
          }
          className="btn-shimmer ml-auto bg-[#f97316] hover:bg-[#ea580c] text-white gap-1.5"
        >
          <Plus className="h-4 w-4" /> New Project
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="glass-card cursor-glow !bg-transparent rounded-xl">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-brand-soft flex items-center justify-center">
              <Rocket className="h-5 w-5 text-brand" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Projects</p>
              <p className="text-2xl font-bold tracking-tight">{projects.filter((p) => p.status !== "Completed").length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card cursor-glow !bg-transparent rounded-xl">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <AlarmClock className="h-5 w-5 text-red-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Tasks Due Today</p>
              <p className="text-2xl font-bold tracking-tight">28</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card cursor-glow !bg-transparent rounded-xl">
          <CardContent className="p-5 flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
              <Activity className="h-5 w-5 text-emerald-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Team Utilization</p>
              <p className="text-2xl font-bold tracking-tight">78%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p) => {
          const s = statusStyle[p.status];
          return (
            <Card key={p.name} className="glass-card cursor-glow !bg-transparent rounded-xl">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <Badge className={`text-[10px] uppercase tracking-widest ${s.badge}`}>
                    {p.status}
                  </Badge>
                  <span className="text-[11px] text-muted-foreground">Due {p.due}</span>
                </div>
                <h3 className="text-base font-semibold text-foreground">{p.name}</h3>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{p.description}</p>

                <div className="flex justify-between text-[11px] text-muted-foreground mt-4 mb-1.5">
                  <span>Progress</span>
                  <span className="tabular-nums">{p.progress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div className={`h-full rounded-full ${s.bar}`} style={{ width: `${p.progress}%` }} />
                </div>

                <div className="flex mt-4">
                  {p.team.map((m, i) => (
                    <div
                      key={i}
                      className="h-7 w-7 rounded-full text-[10px] font-bold text-white flex items-center justify-center border-2 border-[color:var(--card)] -ml-1.5 first:ml-0"
                      style={{ background: `linear-gradient(135deg, ${m.from}, ${m.to})` }}
                    >
                      {m.initials}
                    </div>
                  ))}
                  {p.extra && (
                    <div className="h-7 w-7 rounded-full text-[10px] font-semibold text-muted-foreground flex items-center justify-center border-2 border-[color:var(--card)] -ml-1.5 bg-muted">
                      +{p.extra}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
