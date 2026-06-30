"use client";
import { AlertTriangle } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { StockAlert } from "@/lib/demo-data";

const color: Record<string, string> = {
  Low: "bg-amber-500/10 text-amber-600",
  Critical: "bg-red-500/10 text-red-500",
};

const columns: Column<StockAlert>[] = [
  { key: "sku", label: "SKU", render: (r) => <span className="font-mono text-[11px]">{r.sku}</span> },
  { key: "name", label: "Item", render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "warehouse", label: "Warehouse" },
  { key: "onHand", label: "On hand" },
  { key: "reorder", label: "Reorder at" },
  { key: "severity", label: "Severity", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${color[r.severity] ?? "bg-muted"}`}>{r.severity}</span> },
];

const createFields: CreateField[] = [
  { key: "sku", label: "SKU", required: true },
  { key: "name", label: "Item", required: true },
  { key: "warehouse", label: "Warehouse" },
  { key: "onHand", label: "On hand", type: "number", default: "0" },
  { key: "reorder", label: "Reorder at", type: "number", default: "10" },
  { key: "severity", label: "Severity", type: "select", options: ["Low", "Critical"], default: "Low" },
];

export default function StockAlertsPage() {
  return (
    <ModulePage<StockAlert>
      module="Stock Alerts" moduleKey="stock-alerts" idPrefix="SA" icon={AlertTriangle}
      description="Items at or below reorder levels"
      columns={columns} kanbanField="severity" createFields={createFields}
      toRecord={(r) => ({ title: r.name, subtitle: `${r.sku} · ${r.warehouse}`, fields: [
        { label: "On hand", value: String(r.onHand) }, { label: "Reorder at", value: String(r.reorder) }, { label: "Severity", value: r.severity }] })}
    />
  );
}
