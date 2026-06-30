"use client";

import { IndianRupee, TrendingUp, ArrowUpRight, Filter } from "lucide-react";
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
  cash: { label: "Cash Sales", color: "#10b981" },
} satisfies ChartConfig;

const cashData = [
  { day: "Mon", amount: 12500 },
  { day: "Tue", amount: 15200 },
  { day: "Wed", amount: 11800 },
  { day: "Thu", amount: 18400 },
  { day: "Fri", amount: 14600 },
  { day: "Sat", amount: 22100 },
  { day: "Sun", amount: 9800 },
];

const todayAmount = cashData[cashData.length - 1].amount;
const weekTotal = cashData.reduce((s, d) => s + d.amount, 0);

const cashInvoices = [
  { id: "CS-001", customer: "Raj Trading Co.", amount: 15200, time: "10:30 AM", items: 5, payment: "Cash" },
  { id: "CS-002", customer: "Patel Brothers", amount: 8700, time: "12:00 PM", items: 3, payment: "Cash" },
  { id: "CS-003", customer: "Mehta & Sons", amount: 11300, time: "02:30 PM", items: 4, payment: "Cash" },
  { id: "CS-004", customer: "Joshi Traders", amount: 6500, time: "03:15 PM", items: 2, payment: "Cash" },
  { id: "CS-005", customer: "Desai Traders", amount: 4200, time: "04:45 PM", items: 1, payment: "Cash" },
];

export function CashSalesScreen() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-medium">Cash Sales</h1>
          <p className="text-xs text-muted-foreground">All cash-based sales transactions for today.</p>
        </div>
        <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5">
          <Filter className="h-3.5 w-3.5" /> Filter
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="h-9 w-9 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                <IndianRupee className="h-4 w-4 text-emerald-600" />
              </div>
              <Badge variant="outline" className="text-[10px] text-emerald-600"><ArrowUpRight className="h-2.5 w-2.5 mr-0.5" /> +8%</Badge>
            </div>
            <div className="text-2xl font-bold">₹{todayAmount.toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Today&apos;s Cash Sales</div>
          </CardContent>
        </Card>
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="text-2xl font-bold">₹{weekTotal.toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Week Total</div>
          </CardContent>
        </Card>
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="text-2xl font-bold">{cashInvoices.length}</div>
            <div className="text-sm font-medium mt-1">Today&apos;s Invoices</div>
            <div className="text-xs text-muted-foreground mt-1">All paid in cash</div>
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-lg border border-border bg-background">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Weekly Cash Sales</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">Daily cash collection trend</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <BarChart data={cashData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="amount" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={48} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="rounded-lg border border-border bg-background">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Today&apos;s Cash Invoices</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-2">
            {cashInvoices.map((inv) => (
              <div key={inv.id} className="flex items-center justify-between py-2.5 border-b last:border-0">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                    <IndianRupee className="h-3.5 w-3.5 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{inv.customer}</div>
                    <div className="text-[11px] text-muted-foreground">{inv.id} · {inv.time} · {inv.items} items</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold">₹{inv.amount.toLocaleString("en-IN")}</div>
                  <Badge variant="default" className="text-[9px] px-1 py-0">Paid</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
