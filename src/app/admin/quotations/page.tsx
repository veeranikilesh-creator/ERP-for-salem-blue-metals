"use client";
import { FileText } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { Quotation } from "@/lib/demo-data";

const color: Record<string, string> = {
  Draft: "bg-muted text-muted-foreground",
  Sent: "bg-blue-500/10 text-blue-500",
  Accepted: "bg-emerald-500/10 text-emerald-600",
  Rejected: "bg-red-500/10 text-red-500",
};

const columns: Column<Quotation>[] = [
  { key: "number", label: "Quote #", render: (r) => <span className="font-mono text-[11px]">{r.number}</span> },
  { key: "customer", label: "Customer", render: (r) => <span className="font-medium">{r.customer}</span> },
  { key: "amount", label: "Amount" },
  { key: "validUntil", label: "Valid until" },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${color[r.status] ?? "bg-muted"}`}>{r.status}</span> },
];

const createFields: CreateField[] = [
  { key: "number", label: "Quote #", required: true, placeholder: "QT-2026-XXX" },
  { key: "customer", label: "Customer", required: true },
  { key: "amount", label: "Amount", required: true },
  { key: "validUntil", label: "Valid until", type: "date" },
  { key: "status", label: "Status", type: "select", options: ["Draft", "Sent", "Accepted", "Rejected"], default: "Draft" },
];

export default function QuotationsPage() {
  return (
    <ModulePage<Quotation>
      module="Quotations" moduleKey="quotations" idPrefix="Q" icon={FileText}
      description="Sales quotes and proposals"
      columns={columns} kanbanField="status" createFields={createFields}
      toRecord={(r) => ({ title: r.number, subtitle: r.customer, fields: [
        { label: "Amount", value: r.amount }, { label: "Valid until", value: r.validUntil }, { label: "Status", value: r.status }] })}
    />
  );
}
