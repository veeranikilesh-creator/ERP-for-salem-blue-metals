"use client";
import { Boxes } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { StockItem } from "@/lib/demo-data";

const color: Record<string, string> = {
  OK: "bg-emerald-500/10 text-emerald-600",
  Low: "bg-amber-500/10 text-amber-600",
  Out: "bg-red-500/10 text-red-500",
};

const columns: Column<StockItem>[] = [
  { key: "sku", label: "SKU", render: (r) => <span className="font-mono text-[11px]">{r.sku}</span> },
  { key: "name", label: "Name", render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "warehouse", label: "Warehouse" },
  { key: "onHand", label: "On hand" },
  { key: "reorder", label: "Reorder at" },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${color[r.status] ?? "bg-muted"}`}>{r.status}</span> },
];

const createFields: CreateField[] = [
  { key: "sku", label: "SKU", required: true },
  { key: "name", label: "Name", required: true },
  { key: "warehouse", label: "Warehouse", type: "select", options: ["WH-DEL", "WH-MUM", "WH-BLR", "WH-CHN"] },
  { key: "onHand", label: "On hand", type: "number", default: "0" },
  { key: "reorder", label: "Reorder at", type: "number", default: "10" },
  { key: "status", label: "Status", type: "select", options: ["OK", "Low", "Out"], default: "OK" },
];

export default function StockPage() {
  return (
    <ModulePage<StockItem>
      module="Stock Items" moduleKey="stock" idPrefix="ST" icon={Boxes}
      description="On-hand inventory across warehouses"
      columns={columns} kanbanField="status" createFields={createFields}
      toRecord={(r) => ({ title: r.name, subtitle: `${r.sku} · ${r.warehouse}`, fields: [
        { label: "On hand", value: String(r.onHand) }, { label: "Reorder at", value: String(r.reorder) }, { label: "Status", value: r.status }] })}
    />
  );
}
