"use client";

import { FileBarChart, Download, FileText, Users, Package, Handshake } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Line, LineChart, ResponsiveContainer } from "recharts";
import { toast } from "sonner";

type SparkRow = {
  name: string;
  detail: string;
  spark: number[];
  color: string;
};

const sparkRows: SparkRow[] = [
  {
    name: "Human Resources",
    detail: "1,284 employees · ₹2.16M payroll",
    spark: [22, 18, 24, 16, 20, 14, 12, 9],
    color: "var(--brand)",
  },
  {
    name: "Finance",
    detail: "₹4.82M revenue · 39.7% margin",
    spark: [20, 16, 12, 14, 10, 12, 6, 4],
    color: "#10b981",
  },
  {
    name: "CRM / Sales",
    detail: "247 deals · ₹1.24M pipeline",
    spark: [22, 20, 18, 16, 18, 10, 12, 8],
    color: "#a855f7",
  },
  {
    name: "Inventory",
    detail: "2,847 SKUs · 18 low-stock alerts",
    spark: [6, 10, 14, 12, 16, 18, 20, 22],
    color: "#ef4444",
  },
  {
    name: "Projects",
    detail: "14 active · 78% team utilization",
    spark: [18, 14, 10, 12, 8, 10, 6, 4],
    color: "#f59e0b",
  },
];

const exports = [
  { title: "Annual Financial Report", meta: "PDF · Last generated Jun 1", icon: FileText },
  { title: "HR & Payroll Summary", meta: "Excel · Last generated Jun 10", icon: Users },
  { title: "Inventory Status Report", meta: "CSV · Last generated Jun 15", icon: Package },
  { title: "CRM & Sales Pipeline", meta: "PDF · Last generated Jun 17", icon: Handshake },
];

const stats = [
  { value: "₹4.82M", label: "Annual Revenue", color: "text-emerald-500" },
  { value: "39.7%", label: "Profit Margin", color: "text-brand" },
  { value: "92%", label: "Customer Retention", color: "text-violet-500" },
  { value: "4.7★", label: "Avg. Satisfaction", color: "text-amber-500" },
];

export function ReportsScreen() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-brand-soft ring-1 ring-[color:var(--brand)]/30 flex items-center justify-center brand-glow">
          <FileBarChart className="h-5 w-5 text-brand" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight neon-orange">Reports</h1>
          <p className="text-sm text-muted-foreground">Cross-module performance and exports.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="glass-card cursor-glow !bg-transparent rounded-xl">
            <CardContent className="p-5 text-center">
              <p className={`text-3xl font-bold tracking-tight tabular-nums ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="glass-card cursor-glow !bg-transparent rounded-xl">
          <CardContent className="p-5">
            <h3 className="text-base font-semibold mb-4">Module Performance</h3>
            <div className="divide-y divide-border">
              {sparkRows.map((r) => (
                <div key={r.name} className="py-3 flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-foreground truncate">{r.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{r.detail}</div>
                  </div>
                  <div className="w-24 h-8 flex-shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={r.spark.map((y, i) => ({ x: i, y }))}>
                        <Line
                          type="monotone"
                          dataKey="y"
                          stroke={r.color}
                          strokeWidth={2}
                          dot={false}
                          isAnimationActive
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card cursor-glow !bg-transparent rounded-xl">
          <CardContent className="p-5">
            <h3 className="text-base font-semibold mb-4">Export Reports</h3>
            <div className="space-y-2.5">
              {exports.map((ex) => {
                const Icon = ex.icon;
                return (
                  <div
                    key={ex.title}
                    onClick={() =>
                      toast.success("Download queued", { description: ex.title })
                    }
                    className="glass-card cursor-glow !bg-transparent rounded-lg p-3.5 flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-md bg-brand-soft ring-1 ring-[color:var(--brand)]/30 flex items-center justify-center">
                        <Icon className="h-4 w-4 text-brand" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-foreground">{ex.title}</div>
                        <div className="text-[11px] text-muted-foreground">{ex.meta}</div>
                      </div>
                    </div>
                    <Download className="h-4 w-4 text-brand" />
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
