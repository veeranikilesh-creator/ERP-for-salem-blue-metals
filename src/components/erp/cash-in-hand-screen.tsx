"use client";

import { Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, PieChart, Pie, Cell, Legend } from "recharts";

const barConfig = {
  inflow: { label: "Cash Inflow", color: "#10b981" },
  outflow: { label: "Cash Outflow", color: "#ef4444" },
} satisfies ChartConfig;

const pieConfig = {
  opening: { label: "Opening Balance", color: "#3b82f6" },
  inflow: { label: "Cash Inflow", color: "#10b981" },
  outflow: { label: "Cash Outflow", color: "#ef4444" },
} satisfies ChartConfig;

const weeklyData = [
  { day: "Mon", inflow: 12500, outflow: 3200 },
  { day: "Tue", inflow: 15200, outflow: 4500 },
  { day: "Wed", inflow: 11800, outflow: 2800 },
  { day: "Thu", inflow: 18400, outflow: 5100 },
  { day: "Fri", inflow: 14600, outflow: 3900 },
  { day: "Sat", inflow: 22100, outflow: 2100 },
  { day: "Sun", inflow: 9800, outflow: 1800 },
];

const openingBalance = 50000;
const totalInflow = weeklyData.reduce((s, d) => s + d.inflow, 0);
const totalOutflow = weeklyData.reduce((s, d) => s + d.outflow, 0);
const currentBalance = openingBalance + totalInflow - totalOutflow;

const pieData = [
  { name: "Opening Balance", value: openingBalance, fill: "var(--color-opening)" },
  { name: "Cash Inflow", value: totalInflow, fill: "var(--color-inflow)" },
  { name: "Cash Outflow", value: totalOutflow, fill: "var(--color-outflow)" },
];

const recentMovements = [
  { id: "M-001", desc: "Cash sales collection", type: "Inflow", amount: 9800, time: "04:30 PM" },
  { id: "M-002", desc: "Office rent payment", type: "Outflow", amount: 1800, time: "03:00 PM" },
  { id: "M-003", desc: "Cash sales collection", type: "Inflow", amount: 6500, time: "02:15 PM" },
  { id: "M-004", desc: "Petty cash - supplies", type: "Outflow", amount: 400, time: "01:30 PM" },
  { id: "M-005", desc: "Customer payment received", type: "Inflow", amount: 15200, time: "11:00 AM" },
  { id: "M-006", desc: "Transport expense", type: "Outflow", amount: 2200, time: "10:00 AM" },
];

export function CashInHandScreen() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-medium">Cash in Hand</h1>
        <p className="text-xs text-muted-foreground">Real-time cash position and daily movement tracking.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="h-9 w-9 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Wallet className="h-4 w-4 text-blue-600" />
              </div>
            </div>
            <div className="text-2xl font-bold">₹{currentBalance.toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Current Balance</div>
            <div className="text-xs text-muted-foreground mt-1">As of now</div>
          </CardContent>
        </Card>
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="h-9 w-9 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-emerald-600" />
              </div>
              <Badge variant="outline" className="text-[10px] text-emerald-600"><ArrowUpRight className="h-2.5 w-2.5 mr-0.5" /> Inflow</Badge>
            </div>
            <div className="text-2xl font-bold">₹{totalInflow.toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Week Inflow</div>
            <div className="text-xs text-muted-foreground mt-1">Total cash received</div>
          </CardContent>
        </Card>
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="h-9 w-9 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <TrendingDown className="h-4 w-4 text-red-600" />
              </div>
              <Badge variant="outline" className="text-[10px] text-red-600"><ArrowDownRight className="h-2.5 w-2.5 mr-0.5" /> Outflow</Badge>
            </div>
            <div className="text-2xl font-bold">₹{totalOutflow.toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Week Outflow</div>
            <div className="text-xs text-muted-foreground mt-1">Total cash spent</div>
          </CardContent>
        </Card>
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="text-2xl font-bold">₹{openingBalance.toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Opening Balance</div>
            <div className="text-xs text-muted-foreground mt-1">Start of week</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <Card className="lg:col-span-2 rounded-lg border border-border bg-background">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Daily Cash Movement</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">Inflow vs Outflow this week</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <ChartContainer config={barConfig} className="h-[250px] w-full">
              <BarChart data={weeklyData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="inflow" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={32} />
                <Bar dataKey="outflow" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="rounded-lg border border-border bg-background">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Cash Composition</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <ChartContainer config={pieConfig} className="h-[250px] w-full">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent />} />
                <Pie data={pieData} cx="50%" cy="40%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value" strokeWidth={2} stroke="var(--color-background)">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-lg border border-border bg-background">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Today&apos;s Cash Movements</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-2">
            {recentMovements.map((m) => (
              <div key={m.id} className="flex items-center justify-between py-2.5 border-b last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${m.type === "Inflow" ? "bg-emerald-100 dark:bg-emerald-900/30" : "bg-red-100 dark:bg-red-900/30"}`}>
                    {m.type === "Inflow" ? (
                      <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <TrendingDown className="h-3.5 w-3.5 text-red-600" />
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-medium">{m.desc}</div>
                    <div className="text-[11px] text-muted-foreground">{m.id} · {m.time}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-sm font-semibold ${m.type === "Inflow" ? "text-emerald-600" : "text-red-600"}`}>
                    {m.type === "Inflow" ? "+" : "-"}₹{m.amount.toLocaleString("en-IN")}
                  </div>
                  <Badge variant={m.type === "Inflow" ? "default" : "destructive"} className="text-[9px] px-1 py-0">{m.type}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
