"use client";

import { UserCheck, CheckCircle2, Circle, Plus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

type Step = "Paperwork" | "Equipment" | "Training" | "First Day";
const allSteps: Step[] = ["Paperwork", "Equipment", "Training", "First Day"];

type NewHire = {
  name: string;
  role: string;
  department: string;
  startDate: string;
  completed: Step[];
};

const newHires: NewHire[] = [
  { name: "Aman Sinha",      role: "Senior SDE",          department: "Engineering", startDate: "2026-06-22", completed: ["Paperwork", "Equipment"] },
  { name: "Riya Kapoor",     role: "Product Designer",    department: "Engineering", startDate: "2026-06-22", completed: ["Paperwork"] },
  { name: "Karthik Iyer",    role: "Account Executive",   department: "Sales",       startDate: "2026-06-23", completed: ["Paperwork", "Equipment", "Training"] },
  { name: "Megha Bansal",    role: "Brand Marketer",      department: "Marketing",   startDate: "2026-06-25", completed: [] },
  { name: "Suresh Pillai",   role: "Support Engineer",    department: "Service",     startDate: "2026-06-25", completed: ["Paperwork"] },
  { name: "Anjali Rao",      role: "Operations Analyst",  department: "Operations",  startDate: "2026-06-29", completed: ["Paperwork", "Equipment"] },
  { name: "Vikram Chauhan",  role: "Finance Manager",     department: "Finance",     startDate: "2026-07-01", completed: [] },
];

const palette = [
  ["#f97316", "#ea580c"],
  ["#06b6d4", "#0891b2"],
  ["#a855f7", "#7c3aed"],
  ["#10b981", "#059669"],
  ["#f43f5e", "#e11d48"],
  ["#3b82f6", "#1d4ed8"],
];
const gradFor = (n: string) => {
  let h = 0;
  for (let i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) >>> 0;
  return palette[h % palette.length];
};
const initials = (n: string) =>
  n.split(/\s+/).filter(Boolean).slice(0, 2).map((s) => s[0]!.toUpperCase()).join("");

export function OnboardingScreen() {
  const totalSteps = newHires.length * allSteps.length;
  const completedSteps = newHires.reduce((s, h) => s + h.completed.length, 0);
  const completionPct = Math.round((completedSteps / totalSteps) * 100);
  const startingThisWeek = newHires.filter((h) => {
    const d = new Date(h.startDate);
    const now = new Date();
    const week = 7 * 24 * 60 * 60 * 1000;
    return d.getTime() - now.getTime() <= week && d.getTime() - now.getTime() >= 0;
  }).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-brand-soft ring-1 ring-[color:var(--brand)]/30 flex items-center justify-center brand-glow">
          <UserCheck className="h-5 w-5 text-brand" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight neon-orange">Onboarding</h1>
          <p className="text-sm text-muted-foreground">New hires in flight — paperwork, equipment, training, first day.</p>
        </div>
        <Button
          onClick={() => toast.info("Add Hire", { description: "Open the hiring pipeline to start a new onboarding." })}
          className="btn-shimmer ml-auto bg-[#f97316] hover:bg-[#ea580c] text-white gap-1.5"
        >
          <Plus className="h-4 w-4" /> Add Hire
        </Button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "In Onboarding", value: newHires.length },
          { label: "Starting This Week", value: startingThisWeek },
          { label: "Steps Done", value: `${completedSteps}/${totalSteps}` },
          { label: "Completion", value: `${completionPct}%` },
        ].map((s) => (
          <Card key={s.label} className="glass-card cursor-glow !bg-transparent rounded-xl">
            <CardContent className="p-5">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{s.label}</p>
              <p className="text-2xl font-bold tracking-tight tabular-nums mt-1">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {newHires.map((h) => {
          const [from, to] = gradFor(h.name);
          return (
            <Card key={h.name} className="glass-card cursor-glow !bg-transparent rounded-xl">
              <CardContent className="p-5">
                <div className="flex items-start gap-3">
                  <div
                    className="h-12 w-12 rounded-full text-white text-sm font-bold flex items-center justify-center shrink-0"
                    style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
                  >
                    {initials(h.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold">{h.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{h.role} · {h.department}</p>
                  </div>
                  <Badge className="text-[10px] bg-brand-soft text-brand whitespace-nowrap">
                    Starts {h.startDate.slice(5)}
                  </Badge>
                </div>

                <div className="mt-4 grid grid-cols-4 gap-2">
                  {allSteps.map((step) => {
                    const done = h.completed.includes(step);
                    return (
                      <div
                        key={step}
                        className={`rounded-lg border px-2 py-2 flex flex-col items-center gap-1 transition-colors ${
                          done
                            ? "border-[color:var(--brand)]/40 bg-brand-soft text-brand"
                            : "border-border text-muted-foreground"
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <Circle className="h-4 w-4" />
                        )}
                        <span className="text-[10px] font-semibold tracking-wide">{step}</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
