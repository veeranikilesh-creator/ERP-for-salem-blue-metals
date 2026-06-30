"use client";
import { Receipt } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { Invoice } from "@/lib/demo-data";

const color: Record<string, string> = {
  Draft: "bg-muted text-muted-foreground",
  Sent: "bg-blue-500/10 text-blue-500",
  Paid: "bg-emerald-500/10 text-emerald-600",
  Overdue: "bg-red-500/10 text-red-500",
};

const columns: Column<Invoice>[] = [
  { key: "number", label: "Invoice #", render: (r) => <span className="font-mono text-[11px]">{r.number}</span> },
  { key: "customer", label: "Customer", render: (r) => <span className="font-medium">{r.customer}</span> },
  { key: "amount", label: "Amount" },
  { key: "issued", label: "Issued" },
  { key: "due", label: "Due" },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${color[r.status] ?? "bg-muted"}`}>{r.status}</span> },
];

const createFields: CreateField[] = [
  { key: "number", label: "Invoice #", required: true, placeholder: "INV-2026-XXX" },
  { key: "customer", label: "Customer", required: true },
  { key: "amount", label: "Amount", required: true },
  { key: "issued", label: "Issued", type: "date" },
  { key: "due", label: "Due", type: "date" },
  { key: "status", label: "Status", type: "select", options: ["Draft", "Sent", "Paid", "Overdue"], default: "Draft" },
];

export default function InvoicesPage() {
  return (
    <ModulePage<Invoice>
      module="Invoices" moduleKey="invoices" idPrefix="IN" icon={Receipt}
      description="Customer invoices and collections"
      columns={columns} kanbanField="status" createFields={createFields}
      toRecord={(r) => ({ title: r.number, subtitle: `${r.customer} · ${r.amount}`, fields: [
        { label: "Issued", value: r.issued }, { label: "Due", value: r.due }, { label: "Status", value: r.status }] })}
    />
  );
}
