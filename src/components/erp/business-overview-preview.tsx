"use client";

import { motion } from "framer-motion";
import { Plus, ChevronDown, TrendingUp } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const profitData = [
  { m: "Jan", v: 38 },
  { m: "Feb", v: 72 },
  { m: "Mar", v: 28 },
  { m: "Apr", v: 65 },
  { m: "May", v: 32 },
  { m: "Jun", v: 60 },
  { m: "Jul", v: 78 },
  { m: "Aug", v: 24 },
  { m: "Sep", v: 56 },
  { m: "Oct", v: 70 },
  { m: "Nov", v: 84 },
  { m: "Dec", v: 60 },
];

const indicators = [
  { label: "Monthly Recurring Revenue", value: "₹74K" },
  { label: "Avg. Revenue per Employee", value: "₹25K" },
  { label: "Low Stock Items", value: "47" },
  { label: "Day Payable Outstanding (DPO)", value: "9 Days" },
  { label: "Day Sales Outstanding (DSO)", value: "12 Days" },
  { label: "Inventory Turn Over Ratio", value: "6" },
];

const receivable = {
  total: "₹2,50,000",
  delta: "+7%",
  parts: [
    { label: "Current", value: "₹1,57,500", pct: 63, color: "var(--brand)" },
    { label: "Overdue", value: "₹92,500", pct: 37, color: "var(--accent2)" },
  ],
};

const payable = {
  total: "₹18,80,000",
  delta: "+9%",
  parts: [
    { label: "Bills", value: "₹6,50,000", pct: 35, color: "var(--brand)" },
    { label: "Advance", value: "₹2,30,000", pct: 12, color: "var(--accent2)" },
    { label: "Payroll", value: "₹10,00,000", pct: 53, color: "#10b981" },
  ],
};

function PerfRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5 border-b border-border/60 last:border-b-0">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-brand shrink-0" />
        <span>{label}</span>
      </div>
      <span className="text-sm font-semibold tabular-nums">{value}</span>
    </div>
  );
}

function StackedBar({ parts }: { parts: { label: string; value: string; pct: number; color: string }[] }) {
  return (
    <>
      <div className="flex h-2.5 rounded-full overflow-hidden mt-3 bg-muted">
        {parts.map((p) => (
          <div key={p.label} style={{ width: `${p.pct}%`, background: p.color }} />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
        {parts.map((p) => (
          <div key={p.label} className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm" style={{ background: p.color }} />
            <span className="text-muted-foreground">{p.label} :</span>
            <span className="font-semibold tabular-nums">{p.value}</span>
          </div>
        ))}
      </div>
    </>
  );
}

export function BusinessOverviewPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className="glass-card cursor-glow !bg-transparent rounded-2xl overflow-hidden"
    >
      {/* Toolbar */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border/60">
        <div className="flex items-center gap-3">
          <h3 className="text-base font-semibold">Business Overview</h3>
          <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
            <span>Date Range :</span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-border bg-foreground/5">
              This Year <ChevronDown className="h-3 w-3" />
            </span>
          </div>
        </div>
        <button className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:opacity-80">
          <Plus className="h-3.5 w-3.5" /> New Dashboard
        </button>
      </div>

      <div className="p-5 grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Net Profit/Loss — large */}
        <div className="lg:col-span-2 glass-card cursor-glow !bg-transparent rounded-xl p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Net Profit/Loss</p>
            <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
              This Year <ChevronDown className="h-3 w-3" />
            </span>
          </div>
          <div className="mt-3">
            <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Net Profit/Loss</p>
            <div className="flex items-end gap-3">
              <p className="text-2xl font-bold tracking-tight tabular-nums">₹60,12,147.75</p>
              <span className="text-xs font-semibold text-emerald-500 inline-flex items-center gap-0.5 mb-1">
                <TrendingUp className="h-3.5 w-3.5" /> 15%
              </span>
            </div>
          </div>
          <div className="h-[200px] mt-3 -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={profitData} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="profitLineFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--brand)" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="var(--brand)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="m"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
                  tickFormatter={(v) => `${v}L`}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    fontSize: 11,
                  }}
                  formatter={(v: number) => [`₹${v}L`, "Profit"]}
                />
                <Area
                  type="monotone"
                  dataKey="v"
                  stroke="var(--brand)"
                  strokeWidth={2.5}
                  fill="url(#profitLineFill)"
                  isAnimationActive
                  animationDuration={1200}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance Indicators */}
        <div className="glass-card cursor-glow !bg-transparent rounded-xl p-4">
          <p className="text-sm font-semibold mb-3">Performance Indicators</p>
          <div className="space-y-0">
            {indicators.map((i) => (
              <PerfRow key={i.label} {...i} />
            ))}
          </div>
        </div>

        {/* Receivable Summary */}
        <div className="lg:col-span-1 lg:row-start-2 glass-card cursor-glow !bg-transparent rounded-xl p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Receivable Summary</p>
            <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
              This Year <ChevronDown className="h-3 w-3" />
            </span>
          </div>
          <p className="text-[11px] uppercase tracking-widest text-muted-foreground mt-3">
            Total Unpaid Invoice
          </p>
          <div className="flex items-end gap-2">
            <p className="text-xl font-bold tabular-nums">{receivable.total}</p>
            <span className="text-xs font-semibold text-emerald-500 inline-flex items-center gap-0.5 mb-0.5">
              <TrendingUp className="h-3 w-3" /> {receivable.delta}
            </span>
          </div>
          <StackedBar parts={receivable.parts} />
        </div>

        {/* Payable Summary */}
        <div className="lg:col-span-2 lg:row-start-2 glass-card cursor-glow !bg-transparent rounded-xl p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Payable Summary</p>
            <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
              This Year <ChevronDown className="h-3 w-3" />
            </span>
          </div>
          <p className="text-[11px] uppercase tracking-widest text-muted-foreground mt-3">
            Total Unpaid Amount
          </p>
          <div className="flex items-end gap-2">
            <p className="text-xl font-bold tabular-nums">{payable.total}</p>
            <span className="text-xs font-semibold text-emerald-500 inline-flex items-center gap-0.5 mb-0.5">
              <TrendingUp className="h-3 w-3" /> {payable.delta}
            </span>
          </div>
          <StackedBar parts={payable.parts} />
        </div>
      </div>
    </motion.div>
  );
}
