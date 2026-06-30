"use client";
import { Wallet } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { Expense } from "@/lib/demo-data";

const color: Record<string, string> = {
  Pending: "bg-amber-500/10 text-amber-600",
  Approved: "bg-blue-500/10 text-blue-500",
  Reimbursed: "bg-emerald-500/10 text-emerald-600",
};

const columns: Column<Expense>[] = [
  { key: "ref", label: "Ref", render: (r) => <span className="font-mono text-[11px]">{r.ref}</span> },
  { key: "category", label: "Category" },
  { key: "vendor", label: "Vendor", render: (r) => <span className="font-medium">{r.vendor}</span> },
  { key: "date", label: "Date" },
  { key: "amount", label: "Amount" },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${color[r.status] ?? "bg-muted"}`}>{r.status}</span> },
];

const createFields: CreateField[] = [
  { key: "ref", label: "Reference", required: true, placeholder: "EXP-2026-XXX" },
  { key: "category", label: "Category", type: "select", options: ["Travel", "Software", "Office", "Marketing", "Meals"] },
  { key: "vendor", label: "Vendor", required: true },
  { key: "date", label: "Date", type: "date" },
  { key: "amount", label: "Amount", required: true },
  { key: "status", label: "Status", type: "select", options: ["Pending", "Approved", "Reimbursed"], default: "Pending" },
];

export default function ExpensesPage() {
  return (
    <ModulePage<Expense>
      module="Expenses" moduleKey="expenses" idPrefix="EX" icon={Wallet}
      description="Spend approval and reimbursement"
      columns={columns} kanbanField="status" createFields={createFields}
      toRecord={(r) => ({ title: r.ref, subtitle: `${r.category} · ${r.vendor}`, fields: [
        { label: "Amount", value: r.amount }, { label: "Date", value: r.date }, { label: "Status", value: r.status }] })}
    />
  );
}
