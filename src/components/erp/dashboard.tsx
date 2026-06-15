"use client";

import {
  DollarSign,
  FileText,
  Package,
  Users,
  TrendingUp,
  TrendingDown,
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

const revenueChartConfig = {
  revenue: { label: "Revenue", color: "#2563EB" },
  expenses: { label: "Expenses", color: "#94a3b8" },
} satisfies ChartConfig;

const inventoryChartConfig = {
  rawMaterials: { label: "Raw Materials", color: "#2563EB" },
  finishedGoods: { label: "Finished Goods", color: "#10b981" },
  wip: { label: "Work in Progress", color: "#f59e0b" },
  mro: { label: "MRO Supplies", color: "#8b5cf6" },
  packaging: { label: "Packaging", color: "#ec4899" },
} satisfies ChartConfig;

const kpiCards = [
  {
    title: "Total Revenue",
    value: "$2,936,000",
    change: "+12.5%",
    trend: "up" as const,
    icon: DollarSign,
    description: "vs last quarter",
  },
  {
    title: "Outstanding Invoices",
    value: "$148,600",
    change: "+3.2%",
    trend: "down" as const,
    icon: FileText,
    description: "4 invoices pending",
  },
  {
    title: "Inventory Value",
    value: "$1,284,500",
    change: "+8.1%",
    trend: "up" as const,
    icon: Package,
    description: "across 3 warehouses",
  },
  {
    title: "Active Employees",
    value: "247",
    change: "+2.3%",
    trend: "up" as const,
    icon: Users,
    description: "12 departments",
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
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.title} className="shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground font-medium">
                      {kpi.title}
                    </p>
                    <p className="text-2xl font-bold tracking-tight">
                      {kpi.value}
                    </p>
                  </div>
                  <div className="h-10 w-10 rounded-lg bg-[#2563EB]/10 flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5 text-[#2563EB]" />
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  {kpi.trend === "up" ? (
                    <TrendingUp className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <TrendingDown className="h-3.5 w-3.5 text-red-500" />
                  )}
                  <span
                    className={`text-xs font-semibold ${
                      kpi.trend === "up" ? "text-emerald-600" : "text-red-500"
                    }`}
                  >
                    {kpi.change}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {kpi.description}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue vs Expenses Line Chart */}
        <Card className="lg:col-span-2 shadow-sm">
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
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#2563EB"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: "#2563EB" }}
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
        <Card className="shadow-sm">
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
        <Card className="lg:col-span-3 shadow-sm">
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
                      ${txn.amount.toLocaleString("en-US", {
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
        <Card className="shadow-sm">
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
              className="w-full justify-start gap-3 h-11 bg-[#2563EB] hover:bg-[#1d4ed8]"
              onClick={() => navigateTo("purchase-order", "Purchase Orders")}
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="text-sm">New Purchase Order</span>
            </Button>
            <Button
              className="w-full justify-start gap-3 h-11 bg-[#2563EB] hover:bg-[#1d4ed8]"
              onClick={() => navigateTo("invoices", "Invoices")}
            >
              <FileText className="h-4 w-4" />
              <span className="text-sm">Create Invoice</span>
            </Button>
            <Button
              className="w-full justify-start gap-3 h-11 bg-[#2563EB] hover:bg-[#1d4ed8]"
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
