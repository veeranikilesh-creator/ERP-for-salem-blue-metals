"use client";

import { IndianRupee, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Filter } from "lucide-react";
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
  credit: { label: "Credit Sales", color: "#f97316" },
} satisfies ChartConfig;

const dailyData = [
  { day: "Mon", cash: 12500, credit: 8300 },
  { day: "Tue", cash: 15200, credit: 6800 },
  { day: "Wed", cash: 11800, credit: 9200 },
  { day: "Thu", cash: 18400, credit: 7500 },
  { day: "Fri", cash: 14600, credit: 11200 },
  { day: "Sat", cash: 22100, credit: 5400 },
  { day: "Sun", cash: 9800, credit: 3200 },
];

const todayCash = dailyData[dailyData.length - 1].cash;
const todayCredit = dailyData[dailyData.length - 1].credit;
const totalCash = dailyData.reduce((s, d) => s + d.cash, 0);
const totalCredit = dailyData.reduce((s, d) => s + d.credit, 0);

const recentSales = [
  { id: "S-1001", customer: "Raj Trading Co.", amount: 15200, type: "Cash", time: "10:30 AM", items: 5 },
  { id: "S-1002", customer: "Sharma Enterprises", amount: 28500, type: "Credit", time: "11:15 AM", items: 8 },
  { id: "S-1003", customer: "Patel Brothers", amount: 8700, type: "Cash", time: "12:00 PM", items: 3 },
  { id: "S-1004", customer: "Gupta Industries", amount: 42000, type: "Credit", time: "01:45 PM", items: 12 },
  { id: "S-1005", customer: "Mehta & Sons", amount: 11300, type: "Cash", time: "02:30 PM", items: 4 },
  { id: "S-1006", customer: "Joshi Traders", amount: 6500, type: "Cash", time: "03:15 PM", items: 2 },
  { id: "S-1007", customer: "Kumar Supplies", amount: 19800, type: "Credit", time: "04:00 PM", items: 7 },
];

export function DailySalesScreen() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-medium">Daily Sales</h1>
          <p className="text-xs text-muted-foreground">Overview of all sales (Cash & Credit) for today and this week.</p>
        </div>
        <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5">
          <Filter className="h-3.5 w-3.5" /> Filter
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="h-9 w-9 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                <IndianRupee className="h-4 w-4 text-emerald-600" />
              </div>
              <Badge variant="outline" className="text-[10px] text-emerald-600"><ArrowUpRight className="h-2.5 w-2.5 mr-0.5" /> +8%</Badge>
            </div>
            <div className="text-2xl font-bold">₹{todayCash.toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Today&apos;s Cash Sales</div>
          </CardContent>
        </Card>
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="h-9 w-9 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-amber-600" />
              </div>
            </div>
            <div className="text-2xl font-bold">₹{todayCredit.toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Today&apos;s Credit Sales</div>
          </CardContent>
        </Card>
        <Card className="rounded-lg border border-border bg-background">
          <CardContent className="p-5">
            <div className="text-2xl font-bold">₹{(todayCash + todayCredit).toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Today&apos;s Total</div>
            <div className="text-xs text-muted-foreground mt-1">{recentSales.length} invoices today</div>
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
          <CardTitle className="text-base font-semibold">Weekly Sales Trend</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">Cash vs Credit sales by day</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <BarChart data={dailyData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="cash" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={40} />
              <Bar dataKey="credit" fill="#f97316" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="rounded-lg border border-border bg-background">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Today&apos;s Sales</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-2">
            {recentSales.map((sale) => (
              <div key={sale.id} className="flex items-center justify-between py-2.5 border-b last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${sale.type === "Cash" ? "bg-emerald-100 dark:bg-emerald-900/30" : "bg-amber-100 dark:bg-amber-900/30"}`}>
                    <IndianRupee className={`h-3.5 w-3.5 ${sale.type === "Cash" ? "text-emerald-600" : "text-amber-600"}`} />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{sale.customer}</div>
                    <div className="text-[11px] text-muted-foreground">{sale.id} · {sale.time} · {sale.items} items</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold">₹{sale.amount.toLocaleString("en-IN")}</div>
                  <Badge variant={sale.type === "Cash" ? "default" : "secondary"} className="text-[9px] px-1 py-0">{sale.type}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
