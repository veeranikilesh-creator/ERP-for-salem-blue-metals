"use client";

import {
  DollarSign,
  FileText,
  Package,
  Users,
  ShoppingCart,
  UserPlus,
  Plus,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  revenueExpenseData,
  inventoryCategoryData,
  recentTransactions,
} from "@/lib/erp-data";
import { useERPStore } from "@/lib/erp-store";
import { KpiCard } from "./kpi-card";

const revenueChartConfig = {
  revenue: { label: "Revenue", color: "#f97316" },
  expenses: { label: "Expenses", color: "#94a3b8" },
} satisfies ChartConfig;

const inventoryChartConfig = {
  rawMaterials: { label: "Raw Materials", color: "#f97316" },
  finishedGoods: { label: "Finished Goods", color: "#10b981" },
  wip: { label: "Work in Progress", color: "#f59e0b" },
  mro: { label: "MRO Supplies", color: "#8b5cf6" },
  packaging: { label: "Packaging", color: "#ec4899" },
} satisfies ChartConfig;

type KpiTarget = {
  screen: "invoices" | "employees" | "inventory" | "purchase-order";
  module: string;
};

const kpiCards: Array<{
  title: string;
  value: number;
  display: (n: number) => string;
  change: string;
  trend: "up" | "down";
  icon: typeof DollarSign;
  description: string;
  spark: number[];
  target: KpiTarget;
}> = [
  {
    title: "Total Revenue",
    value: 2936000,
    display: (n) => `₹${(n / 1000).toFixed(0)}K`,
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
    description: "vs last quarter",
    spark: [22, 24, 23, 28, 27, 31, 30, 34, 33, 37, 36, 40],
    target: { screen: "invoices", module: "Invoices" },
  },
  {
    title: "Outstanding Invoices",
    value: 148600,
    display: (n) => `₹${(n / 1000).toFixed(1)}K`,
    change: "+3.2%",
    trend: "down",
    icon: FileText,
    description: "4 invoices pending",
    spark: [12, 14, 13, 16, 15, 17, 16, 15, 16, 17, 15, 14],
    target: { screen: "invoices", module: "Invoices" },
  },
  {
    title: "Inventory Value",
    value: 1284500,
    display: (n) => `₹${(n / 1000).toFixed(0)}K`,
    change: "+8.1%",
    trend: "up",
    icon: Package,
    description: "across 3 warehouses",
    spark: [18, 19, 18, 21, 22, 22, 24, 25, 24, 26, 27, 28],
    target: { screen: "inventory", module: "Stock Overview" },
  },
  {
    title: "Active Employees",
    value: 247,
    display: (n) => Math.round(n).toString(),
    change: "+2.3%",
    trend: "up",
    icon: Users,
    description: "12 departments",
    spark: [220, 224, 226, 228, 230, 233, 235, 238, 240, 243, 245, 247],
    target: { screen: "employees", module: "Employee Directory" },
  },
];

const statusColorMap: Record<string, string> = {
  Paid: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  Pending: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Overdue: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export function Dashboard() {
  const { setActiveScreen, setActiveModule } = useERPStore();

  const navigateTo = (screen: "invoices" | "employees" | "inventory" | "purchase-order", module: string) => {
    setActiveScreen(screen);
    setActiveModule(module);
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi) => (
          <KpiCard
            key={kpi.title}
            title={kpi.title}
            value={kpi.value}
            display={kpi.display}
            change={kpi.change}
            trend={kpi.trend}
            description={kpi.description}
            icon={kpi.icon}
            spark={kpi.spark}
            onClick={() => navigateTo(kpi.target.screen, kpi.target.module)}
          />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue vs Expenses Line Chart */}
        <Card className="lg:col-span-2 glass-card cursor-glow !bg-transparent rounded-xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">
              Revenue vs Expenses
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Monthly comparison for 2025
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <ChartContainer config={revenueChartConfig} className="h-[280px] w-full">
              <LineChart
                data={revenueExpenseData}
                margin={{ top: 5, right: 10, left: 10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#f97316"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: "#f97316" }}
                  activeDot={{ r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="expenses"
                  stroke="#94a3b8"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ r: 3, fill: "#94a3b8" }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Inventory Category Donut Chart */}
        <Card className="glass-card cursor-glow !bg-transparent rounded-xl">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">
              Inventory Breakdown
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              By category
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <ChartContainer config={inventoryChartConfig} className="h-[280px] w-full">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent />} />
                <Pie
                  data={inventoryCategoryData}
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                  nameKey="name"
                  strokeWidth={2}
                  stroke="var(--color-background)"
                >
                  {inventoryCategoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <ChartLegend
                  content={<ChartLegendContent nameKey="name" />}
                  verticalAlign="bottom"
                />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Recent Transactions Table */}
        <Card className="lg:col-span-3 glass-card cursor-glow !bg-transparent rounded-xl">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-semibold">
                  Recent Transactions
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                  Latest financial activities
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="text-xs"
                onClick={() => navigateTo("invoices", "Invoices")}
              >
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs font-semibold">ID</TableHead>
                  <TableHead className="text-xs font-semibold">Description</TableHead>
                  <TableHead className="text-xs font-semibold">Vendor</TableHead>
                  <TableHead className="text-xs font-semibold">Date</TableHead>
                  <TableHead className="text-xs font-semibold text-right">Amount</TableHead>
                  <TableHead className="text-xs font-semibold">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentTransactions.map((txn) => (
                  <TableRow
                    key={txn.id}
                    onClick={() => navigateTo("invoices", "Invoices")}
                    className="cursor-pointer hover:bg-muted/50 transition-colors"
                  >
                    <TableCell className="text-xs font-mono text-muted-foreground">
                      {txn.id}
                    </TableCell>
                    <TableCell className="text-sm font-medium">
                      {txn.description}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {txn.vendor}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {txn.date}
                    </TableCell>
                    <TableCell className="text-sm font-medium text-right">
                      ₹{txn.amount.toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                      })}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          statusColorMap[txn.status]
                        }`}
                      >
                        {txn.status}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="glass-card cursor-glow !bg-transparent rounded-xl">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">
              Quick Actions
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Common operations
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0 space-y-3">
            <Button
              className="btn-shimmer w-full justify-start gap-3 h-11 bg-[#f97316] hover:bg-[#ea580c] text-white"
              onClick={() => navigateTo("purchase-order", "Purchase Orders")}
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="text-sm">New Purchase Order</span>
            </Button>
            <Button
              className="btn-shimmer w-full justify-start gap-3 h-11 bg-[#f97316] hover:bg-[#ea580c] text-white"
              onClick={() => navigateTo("invoices", "Invoices")}
            >
              <FileText className="h-4 w-4" />
              <span className="text-sm">Create Invoice</span>
            </Button>
            <Button
              className="btn-shimmer w-full justify-start gap-3 h-11 bg-[#f97316] hover:bg-[#ea580c] text-white"
              onClick={() => navigateTo("employees", "Employee Directory")}
            >
              <UserPlus className="h-4 w-4" />
              <span className="text-sm">Add Employee</span>
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start gap-3 h-11"
              onClick={() => navigateTo("inventory", "Stock Overview")}
            >
              <Package className="h-4 w-4" />
              <span className="text-sm">Stock Adjustment</span>
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start gap-3 h-11"
              onClick={() => navigateTo("invoices", "Payments")}
            >
              <DollarSign className="h-4 w-4" />
              <span className="text-sm">Record Payment</span>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
