"use client";
import { IndianRupee } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { Payroll } from "@/lib/demo-data";

const color: Record<string, string> = {
  Draft: "bg-muted text-muted-foreground",
  Processed: "bg-blue-500/10 text-blue-500",
  Paid: "bg-emerald-500/10 text-emerald-600",
};

const columns: Column<Payroll>[] = [
  { key: "period", label: "Period" },
  { key: "employee", label: "Employee", render: (r) => <span className="font-medium">{r.employee}</span> },
  { key: "gross", label: "Gross" },
  { key: "deductions", label: "Deductions" },
  { key: "net", label: "Net" },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${color[r.status] ?? "bg-muted"}`}>{r.status}</span> },
];

const createFields: CreateField[] = [
  { key: "period", label: "Period", required: true, placeholder: "Jul 2026" },
  { key: "employee", label: "Employee", required: true },
  { key: "gross", label: "Gross", required: true },
  { key: "deductions", label: "Deductions", default: "₹0" },
  { key: "net", label: "Net", required: true },
  { key: "status", label: "Status", type: "select", options: ["Draft", "Processed", "Paid"], default: "Draft" },
];

export default function PayrollPage() {
  return (
    <ModulePage<Payroll>
      module="Payroll" moduleKey="payroll" idPrefix="P" icon={IndianRupee}
      description="Salary processing and statutory"
      columns={columns} kanbanField="status" createFields={createFields}
      toRecord={(r) => ({ title: `${r.employee} · ${r.period}`, subtitle: `Net ${r.net}`, fields: [
        { label: "Gross", value: r.gross }, { label: "Deductions", value: r.deductions }, { label: "Status", value: r.status }] })}
    />
  );
}
