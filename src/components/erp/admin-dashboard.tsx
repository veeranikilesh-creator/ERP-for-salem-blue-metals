"use client";

import {
  IndianRupee,
  TrendingUp,
  TrendingDown,
  Wallet,
  ShoppingCart,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  FileText,
  Receipt,
  Banknote,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useERPStore } from "@/lib/erp-store";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, PieChart, Pie, Cell } from "recharts";

const salesChartConfig = {
  cash: { label: "Cash Sales", color: "#10b981" },
  credit: { label: "Credit Sales", color: "#f97316" },
} satisfies ChartConfig;

const expenseChartConfig = {
  cash: { label: "Cash Expenses", color: "#ef4444" },
  credit: { label: "Credit Expenses", color: "#8b5cf6" },
} satisfies ChartConfig;

const pieConfig = {
  cashIn: { label: "Cash In", color: "#10b981" },
  cashOut: { label: "Cash Out", color: "#ef4444" },
} satisfies ChartConfig;

const dailySalesData = [
  { day: "Mon", cash: 12500, credit: 8300 },
  { day: "Tue", cash: 15200, credit: 6800 },
  { day: "Wed", cash: 11800, credit: 9200 },
  { day: "Thu", cash: 18400, credit: 7500 },
  { day: "Fri", cash: 14600, credit: 11200 },
  { day: "Sat", cash: 22100, credit: 5400 },
  { day: "Sun", cash: 9800, credit: 3200 },
];

const expenseData = [
  { day: "Mon", cash: 3200, credit: 2100 },
  { day: "Tue", cash: 4500, credit: 1800 },
  { day: "Wed", cash: 2800, credit: 3400 },
  { day: "Thu", cash: 5100, credit: 2200 },
  { day: "Fri", cash: 3900, credit: 1500 },
  { day: "Sat", cash: 2100, credit: 4200 },
  { day: "Sun", cash: 1800, credit: 900 },
];

const cashFlowPie = [
  { name: "Cash In", value: 104400, fill: "var(--color-cashIn)" },
  { name: "Cash Out", value: 23400, fill: "var(--color-cashOut)" },
];

const recentInvoices = [
  { id: "INV-001", customer: "Raj Trading Co.", amount: 15200, type: "Cash", date: "Today", status: "Paid" },
  { id: "INV-002", customer: "Sharma Enterprises", amount: 28500, type: "Credit", date: "Today", status: "Pending" },
  { id: "INV-003", customer: "Patel Brothers", amount: 8700, type: "Cash", date: "Today", status: "Paid" },
  { id: "INV-004", customer: "Gupta Industries", amount: 42000, type: "Credit", date: "Yesterday", status: "Pending" },
  { id: "INV-005", customer: "Mehta & Sons", amount: 11300, type: "Cash", date: "Yesterday", status: "Paid" },
];

const creditCollections = [
  { id: "COL-001", customer: "Sharma Enterprises", amount: 28500, dueDate: "Today", overdue: false },
  { id: "COL-002", customer: "Gupta Industries", amount: 42000, dueDate: "Yesterday", overdue: true },
  { id: "COL-003", customer: "Singh Traders", amount: 18900, dueDate: "Today", overdue: false },
  { id: "COL-004", customer: "Verma Corp", amount: 35200, dueDate: "2 days ago", overdue: true },
];

const totalCashSales = dailySalesData.reduce((s, d) => s + d.cash, 0);
const totalCreditSales = dailySalesData.reduce((s, d) => s + d.credit, 0);
const totalCashExpenses = expenseData.reduce((s, d) => s + d.cash, 0);
const totalCreditExpenses = expenseData.reduce((s, d) => s + d.credit, 0);
const cashInHand = totalCashSales - totalCashExpenses;
const totalCreditPending = creditCollections.reduce((s, c) => s + c.amount, 0);

export function AdminDashboard() {
  const { setActiveScreen, setActiveModule } = useERPStore();

  const goTo = (screen: string, module: string) => {
    setActiveScreen(screen as any);
    setActiveModule(module);
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-medium">Admin Dashboard</h1>
        <p className="text-xs text-muted-foreground">
          Daily sales, expenses, and cash position overview.
        </p>
      </div>

      {/* KPI Cards Row 1 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Card
          role="button"
          tabIndex={0}
          onClick={() => goTo("daily-sales", "Sales")}
          className="rounded-lg border border-border bg-background cursor-pointer hover:ring-2 hover:ring-brand/20 transition-all"
        >
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="h-9 w-9 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-emerald-600" />
              </div>
              <Badge variant="outline" className="text-[10px] text-emerald-600">
                <ArrowUpRight className="h-2.5 w-2.5 mr-0.5" /> +12.5%
              </Badge>
            </div>
            <div className="text-2xl font-bold">₹{(totalCashSales + totalCreditSales).toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Today&apos;s Total Sales</div>
            <div className="text-xs text-muted-foreground mt-1">
              Cash: ₹{totalCashSales.toLocaleString("en-IN")} · Credit: ₹{totalCreditSales.toLocaleString("en-IN")}
            </div>
          </CardContent>
        </Card>

        <Card
          role="button"
          tabIndex={0}
          onClick={() => goTo("cash-in-hand", "Finance")}
          className="rounded-lg border border-border bg-background cursor-pointer hover:ring-2 hover:ring-brand/20 transition-all"
        >
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="h-9 w-9 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Wallet className="h-4 w-4 text-blue-600" />
              </div>
            </div>
            <div className="text-2xl font-bold">₹{cashInHand.toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Cash in Hand</div>
            <div className="text-xs text-muted-foreground mt-1">
              Net after today&apos;s expenses
            </div>
          </CardContent>
        </Card>

        <Card
          role="button"
          tabIndex={0}
          onClick={() => goTo("purchase-expenses", "Expenses")}
          className="rounded-lg border border-border bg-background cursor-pointer hover:ring-2 hover:ring-brand/20 transition-all"
        >
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="h-9 w-9 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <TrendingDown className="h-4 w-4 text-red-600" />
              </div>
              <Badge variant="outline" className="text-[10px] text-red-600">
                <ArrowDownRight className="h-2.5 w-2.5 mr-0.5" /> -3.2%
              </Badge>
            </div>
            <div className="text-2xl font-bold">₹{(totalCashExpenses + totalCreditExpenses).toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Today&apos;s Expenses</div>
            <div className="text-xs text-muted-foreground mt-1">
              Cash: ₹{totalCashExpenses.toLocaleString("en-IN")} · Credit: ₹{totalCreditExpenses.toLocaleString("en-IN")}
            </div>
          </CardContent>
        </Card>

        <Card
          role="button"
          tabIndex={0}
          onClick={() => goTo("credit-collection", "Collections")}
          className="rounded-lg border border-border bg-background cursor-pointer hover:ring-2 hover:ring-brand/20 transition-all"
        >
          <CardContent className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="h-9 w-9 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                <Clock className="h-4 w-4 text-amber-600" />
              </div>
              <Badge variant="outline" className="text-[10px] text-amber-600">
                {creditCollections.filter((c) => c.overdue).length} overdue
              </Badge>
            </div>
            <div className="text-2xl font-bold">₹{totalCreditPending.toLocaleString("en-IN")}</div>
            <div className="text-sm font-medium mt-1">Credit Collections Due</div>
            <div className="text-xs text-muted-foreground mt-1">
              {creditCollections.length} invoices pending
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <Card className="lg:col-span-2 rounded-lg border border-border bg-background">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Daily Sales Breakdown</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Cash vs Credit sales this week
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <ChartContainer config={salesChartConfig} className="h-[220px] w-full">
              <BarChart data={dailySalesData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="cash" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={32} />
                <Bar dataKey="credit" fill="#f97316" radius={[4, 4, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="rounded-lg border border-border bg-background">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Cash Flow</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Today&apos;s cash position
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <ChartContainer config={pieConfig} className="h-[220px] w-full">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent />} />
                <Pie data={cashFlowPie} cx="50%" cy="45%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value" strokeWidth={2} stroke="var(--color-background)">
                  {cashFlowPie.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
            <div className="flex justify-center gap-4 mt-2">
              <div className="flex items-center gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="text-[11px] text-muted-foreground">In: ₹{totalCashSales.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-red-500" />
                <span className="text-[11px] text-muted-foreground">Out: ₹{totalCashExpenses.toLocaleString("en-IN")}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Expenses Chart + Recent Invoices */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <Card className="rounded-lg border border-border bg-background">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Purchase Expenses</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Cash vs Credit expenses this week
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <ChartContainer config={expenseChartConfig} className="h-[220px] w-full">
              <BarChart data={expenseData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="cash" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={32} />
                <Bar dataKey="credit" fill="#8b5cf6" radius={[4, 4, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="rounded-lg border border-border bg-background">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-semibold">Today&apos;s Invoices</CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                  Recent invoice activity
                </CardDescription>
              </div>
              <button
                onClick={() => goTo("invoices", "Sales")}
                className="text-xs text-brand hover:underline"
              >
                View All
              </button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {recentInvoices.map((inv) => (
                <div key={inv.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-brand/10 flex items-center justify-center">
                      <FileText className="h-3.5 w-3.5 text-brand" />
                    </div>
                    <div>
                      <div className="text-sm font-medium">{inv.customer}</div>
                      <div className="text-[11px] text-muted-foreground">{inv.id} · {inv.date}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold">₹{inv.amount.toLocaleString("en-IN")}</div>
                    <div className="flex items-center gap-1.5">
                      <Badge variant={inv.type === "Cash" ? "default" : "secondary"} className="text-[9px] px-1 py-0">
                        {inv.type}
                      </Badge>
                      <Badge variant={inv.status === "Paid" ? "default" : "destructive"} className="text-[9px] px-1 py-0">
                        {inv.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Credit Collections */}
      <Card className="rounded-lg border border-border bg-background">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-amber-500" />
                Credit Sale Collections (Today)
              </CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                Outstanding credit invoices due for collection
              </CardDescription>
            </div>
            <button
              onClick={() => goTo("credit-collection", "Collections")}
              className="text-xs text-brand hover:underline"
            >
              View All
            </button>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {creditCollections.map((col) => (
              <div
                key={col.id}
                className={`p-3 rounded-lg border ${col.overdue ? "border-red-200 dark:border-red-800 bg-red-50/50 dark:bg-red-900/10" : "border-border bg-muted/20"}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono text-muted-foreground">{col.id}</span>
                  <Badge variant={col.overdue ? "destructive" : "secondary"} className="text-[9px]">
                    {col.overdue ? "Overdue" : "Due Today"}
                  </Badge>
                </div>
                <div className="text-sm font-medium">{col.customer}</div>
                <div className="text-lg font-bold mt-1">₹{col.amount.toLocaleString("en-IN")}</div>
                <div className="text-[11px] text-muted-foreground mt-1">
                  <Clock className="h-3 w-3 inline mr-1" />
                  {col.dueDate}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
