"use client";
import { ClipboardList } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { PurchaseOrder } from "@/lib/demo-data";

const color: Record<string, string> = {
  Draft: "bg-muted text-muted-foreground",
  Sent: "bg-blue-500/10 text-blue-500",
  Received: "bg-emerald-500/10 text-emerald-600",
  Closed: "bg-indigo-500/10 text-indigo-500",
};

const columns: Column<PurchaseOrder>[] = [
  { key: "number", label: "PO #", render: (r) => <span className="font-mono text-[11px]">{r.number}</span> },
  { key: "vendor", label: "Vendor", render: (r) => <span className="font-medium">{r.vendor}</span> },
  { key: "amount", label: "Amount" },
  { key: "created", label: "Created" },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${color[r.status] ?? "bg-muted"}`}>{r.status}</span> },
];

const createFields: CreateField[] = [
  { key: "number", label: "PO #", required: true, placeholder: "PO-2026-XXX" },
  { key: "vendor", label: "Vendor", required: true },
  { key: "amount", label: "Amount", required: true },
  { key: "created", label: "Created", type: "date" },
  { key: "status", label: "Status", type: "select", options: ["Draft", "Sent", "Received", "Closed"], default: "Draft" },
];

export default function PurchaseOrdersPage() {
  return (
    <ModulePage<PurchaseOrder>
      module="Purchase Orders" moduleKey="purchase-orders" idPrefix="PO" icon={ClipboardList}
      description="Procurement to receipt"
      columns={columns} kanbanField="status" createFields={createFields}
      toRecord={(r) => ({ title: r.number, subtitle: `${r.vendor} · ${r.amount}`, fields: [
        { label: "Created", value: r.created }, { label: "Status", value: r.status }] })}
    />
  );
}
