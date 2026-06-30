"use client";
import { ShoppingCart } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { SalesOrder } from "@/lib/demo-data";

const color: Record<string, string> = {
  Pending: "bg-amber-500/10 text-amber-600",
  Confirmed: "bg-blue-500/10 text-blue-500",
  Shipped: "bg-indigo-500/10 text-indigo-500",
  Delivered: "bg-emerald-500/10 text-emerald-600",
};

const columns: Column<SalesOrder>[] = [
  { key: "number", label: "Order #", render: (r) => <span className="font-mono text-[11px]">{r.number}</span> },
  { key: "customer", label: "Customer", render: (r) => <span className="font-medium">{r.customer}</span> },
  { key: "amount", label: "Amount" },
  { key: "orderDate", label: "Order date" },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${color[r.status] ?? "bg-muted"}`}>{r.status}</span> },
];

const createFields: CreateField[] = [
  { key: "number", label: "Order #", required: true, placeholder: "SO-2026-XXX" },
  { key: "customer", label: "Customer", required: true },
  { key: "amount", label: "Amount", required: true },
  { key: "orderDate", label: "Order date", type: "date" },
  { key: "status", label: "Status", type: "select", options: ["Pending", "Confirmed", "Shipped", "Delivered"], default: "Pending" },
];

export default function SalesOrdersPage() {
  return (
    <ModulePage<SalesOrder>
      module="Sales Orders" moduleKey="sales-orders" idPrefix="SO" icon={ShoppingCart}
      description="Order book and fulfillment"
      columns={columns} kanbanField="status" createFields={createFields}
      toRecord={(r) => ({ title: r.number, subtitle: `${r.customer} · ${r.amount}`, fields: [
        { label: "Order date", value: r.orderDate }, { label: "Status", value: r.status }] })}
    />
  );
}
