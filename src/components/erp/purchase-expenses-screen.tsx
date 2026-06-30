"use client";

import { Receipt, TrendingDown, IndianRupee, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

const chartConfig = {
  cash: { label: "Cash Expenses", color: "#ef4444" },
  credit: { label: "Credit Expenses", color: "#8b5cf6" },
} satisfies ChartConfig;

const expenseData = [
  { day: "Mon", cash: 3200, credit: 2100 },
  { day: "Tue", cash: 4500, credit: 1800 },
  { day: "Wed", cash: 2800, credit: 3400 },
  { day: "Thu", cash: 5100, credit: 2200 },
  { day: "Fri", cash: 3900, credit: 1500 },
  { day: "Sat", cash: 2100, credit: 4200 },
  { day: "Sun", cash: 1800, credit: 900 },
];

const todayCash = expenseData[expenseData.length - 1].cash;
const todayCredit = expenseData[expenseData.length - 1].credit;
const totalCash = expenseData.reduce((s, d) => s + d.cash, 0);
const totalCredit = expenseData.reduce((s, d) => s + d.credit, 0);

const expenses = [
  { id: "EXP-001", category: "Office Supplies", amount: 1800, type: "Cash", date: "Today", vendor: "Staples" },
  { id: "EXP-002", category: "Raw Material", amount: 12500, type: "Credit", date: "Today", vendor: "SteelCorp" },
  { id: "EXP-003", category: "Transport", amount: 2200, type: "Cash", date: "Today", vendor: "QuickFreight" },
  { id: "EXP-004", category: "Utilities", amount: 3400, type: "Credit", date: "Today", vendor: "PowerGrid" },
  { id: "EXP-005", category: "Packaging", amount: 1500, type: "Cash", date: "Yesterday", vendor: "PackRight" },
  { id: "EXP-006", category: "Maintenance", amount: 4200, type: "Credit", date: "Yesterday", vendor: "FixAll" },
];

export function PurchaseExpensesScreen() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-medium">Purchase Expenses</h1>
          <p className="text-xs text-muted-foreground">All purchase and expense transactions (Cash & Credit).</p>
        </div>
        <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5">
          <Filter className="h-3.5 w-3.5" /> Filter
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="h-9 w-9 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <Receipt className="h-4 w-4 text-red-600" />
              </div>
            </div>
            <div className="text-2xl font-bold">₹{(todayCash + todayCredit).toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Today&apos;s Total Expenses</div>
          </CardContent>
        </Card>
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="text-2xl font-bold">₹{todayCash.toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Cash Expenses</div>
            <div className="text-xs text-muted-foreground mt-1">Paid immediately</div>
          </CardContent>
        </Card>
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="text-2xl font-bold">₹{todayCredit.toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Credit Expenses</div>
            <div className="text-xs text-muted-foreground mt-1">Payable later</div>
          </CardContent>
        </Card>
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="text-2xl font-bold">₹{(totalCash + totalCredit).toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Week Total</div>
            <div className="text-xs text-muted-foreground mt-1">Cash: ₹{totalCash.toLocaleString("en-IN")} · Credit: ₹{totalCredit.toLocaleString("en-IN")}</div>
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-lg border border-border bg-background">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Weekly Expense Trend</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">Cash vs Credit expenses by day</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <BarChart data={expenseData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="cash" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={40} />
              <Bar dataKey="credit" fill="#8b5cf6" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="rounded-lg border border-border bg-background">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Recent Expenses</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-2">
            {expenses.map((exp) => (
              <div key={exp.id} className="flex items-center justify-between py-2.5 border-b last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${exp.type === "Cash" ? "bg-red-100 dark:bg-red-900/30" : "bg-purple-100 dark:bg-purple-900/30"}`}>
                    <Receipt className={`h-3.5 w-3.5 ${exp.type === "Cash" ? "text-red-600" : "text-purple-600"}`} />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{exp.category}</div>
                    <div className="text-[11px] text-muted-foreground">{exp.id} · {exp.vendor} · {exp.date}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold">₹{exp.amount.toLocaleString("en-IN")}</div>
                  <Badge variant={exp.type === "Cash" ? "destructive" : "secondary"} className="text-[9px] px-1 py-0">{exp.type}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
