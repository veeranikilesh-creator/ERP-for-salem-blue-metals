"use client";
import { Factory } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { WorkOrder } from "@/lib/demo-data";

const color: Record<string, string> = {
  Planned: "bg-blue-500/10 text-blue-500",
  "In Progress": "bg-amber-500/10 text-amber-600",
  Completed: "bg-emerald-500/10 text-emerald-600",
};

const columns: Column<WorkOrder>[] = [
  { key: "number", label: "WO #", render: (r) => <span className="font-mono text-[11px]">{r.number}</span> },
  { key: "product", label: "Product", render: (r) => <span className="font-medium">{r.product}</span> },
  { key: "qty", label: "Qty" },
  { key: "due", label: "Due" },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${color[r.status] ?? "bg-muted"}`}>{r.status}</span> },
];

const createFields: CreateField[] = [
  { key: "number", label: "WO #", required: true, placeholder: "WO-2026-XXX" },
  { key: "product", label: "Product", required: true },
  { key: "qty", label: "Quantity", type: "number", default: "1" },
  { key: "due", label: "Due", type: "date" },
  { key: "status", label: "Status", type: "select", options: ["Planned", "In Progress", "Completed"], default: "Planned" },
];

export default function WorkOrdersPage() {
  return (
    <ModulePage<WorkOrder>
      module="Work Orders" moduleKey="work-orders" idPrefix="WO" icon={Factory}
      description="Production runs and shop-floor"
      columns={columns} kanbanField="status" createFields={createFields}
      toRecord={(r) => ({ title: r.number, subtitle: `${r.product} · ${r.qty}`, fields: [
        { label: "Due", value: r.due }, { label: "Status", value: r.status }] })}
    />
  );
}
