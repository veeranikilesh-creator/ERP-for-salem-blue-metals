"use client";

import { CreditCard, Clock, ArrowUpRight, Filter } from "lucide-react";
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
  credit: { label: "Credit Sales", color: "#f97316" },
} satisfies ChartConfig;

const creditData = [
  { day: "Mon", amount: 8300 },
  { day: "Tue", amount: 6800 },
  { day: "Wed", amount: 9200 },
  { day: "Thu", amount: 7500 },
  { day: "Fri", amount: 11200 },
  { day: "Sat", amount: 5400 },
  { day: "Sun", amount: 3200 },
];

const todayAmount = creditData[creditData.length - 1].amount;
const weekTotal = creditData.reduce((s, d) => s + d.amount, 0);

const creditInvoices = [
  { id: "CR-001", customer: "Sharma Enterprises", amount: 28500, time: "11:15 AM", items: 8, due: "7 days" },
  { id: "CR-002", customer: "Gupta Industries", amount: 42000, time: "01:45 PM", items: 12, due: "15 days" },
  { id: "CR-003", customer: "Kumar Supplies", amount: 19800, time: "04:00 PM", items: 7, due: "10 days" },
  { id: "CR-004", customer: "Singh Traders", amount: 12400, time: "Yesterday", items: 4, due: "3 days" },
];

export function CreditSalesScreen() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-medium">Credit Sales</h1>
          <p className="text-xs text-muted-foreground">All credit-based sales and pending collections.</p>
        </div>
        <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5">
          <Filter className="h-3.5 w-3.5" /> Filter
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="h-9 w-9 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                <CreditCard className="h-4 w-4 text-amber-600" />
              </div>
            </div>
            <div className="text-2xl font-bold">₹{todayAmount.toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Today&apos;s Credit Sales</div>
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
            <div className="text-2xl font-bold">{creditInvoices.length}</div>
            <div className="text-sm font-medium mt-1">Pending Collections</div>
            <div className="text-xs text-muted-foreground mt-1">Awaiting payment</div>
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-lg border border-border bg-background">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Weekly Credit Sales</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">Daily credit sales trend</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <BarChart data={creditData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="amount" fill="#f97316" radius={[4, 4, 0, 0]} maxBarSize={48} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="rounded-lg border border-border bg-background">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Pending Credit Invoices</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-2">
            {creditInvoices.map((inv) => (
              <div key={inv.id} className="flex items-center justify-between py-2.5 border-b last:border-0">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                    <Clock className="h-3.5 w-3.5 text-amber-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{inv.customer}</div>
                    <div className="text-[11px] text-muted-foreground">{inv.id} · {inv.time} · {inv.items} items · Due in {inv.due}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold">₹{inv.amount.toLocaleString("en-IN")}</div>
                  <Badge variant="secondary" className="text-[9px] px-1 py-0">Pending</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
