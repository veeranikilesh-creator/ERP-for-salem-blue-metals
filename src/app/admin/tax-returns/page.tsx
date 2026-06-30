"use client";
import { Calculator } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { TaxReturn } from "@/lib/demo-data";

const color: Record<string, string> = {
  Draft: "bg-muted text-muted-foreground",
  Filed: "bg-emerald-500/10 text-emerald-600",
  Overdue: "bg-red-500/10 text-red-500",
};

const columns: Column<TaxReturn>[] = [
  { key: "type", label: "Return", render: (r) => <span className="font-medium">{r.type}</span> },
  { key: "period", label: "Period" },
  { key: "due", label: "Due" },
  { key: "amount", label: "Amount" },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${color[r.status] ?? "bg-muted"}`}>{r.status}</span> },
];

const createFields: CreateField[] = [
  { key: "type", label: "Return type", type: "select", options: ["GSTR-1", "GSTR-3B", "GSTR-9", "TDS-26Q", "TDS-24Q"], required: true },
  { key: "period", label: "Period", required: true, placeholder: "Jun 2026" },
  { key: "due", label: "Due", type: "date" },
  { key: "amount", label: "Amount" },
  { key: "status", label: "Status", type: "select", options: ["Draft", "Filed", "Overdue"], default: "Draft" },
];

export default function TaxReturnsPage() {
  return (
    <ModulePage<TaxReturn>
      module="Tax Returns" moduleKey="tax-returns" idPrefix="TR" icon={Calculator}
      description="GST and statutory filings"
      columns={columns} kanbanField="status" createFields={createFields}
      toRecord={(r) => ({ title: `${r.type} · ${r.period}`, subtitle: `Due ${r.due}`, fields: [
        { label: "Amount", value: r.amount }, { label: "Status", value: r.status }] })}
    />
  );
}
