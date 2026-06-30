"use client";
import { CreditCard } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { Payment } from "@/lib/demo-data";

const color: Record<string, string> = {
  Paid: "bg-emerald-500/10 text-emerald-600",
  Pending: "bg-amber-500/10 text-amber-600",
  Failed: "bg-red-500/10 text-red-500",
};

const columns: Column<Payment>[] = [
  { key: "ref", label: "Ref", render: (r) => <span className="font-mono text-[11px]">{r.ref}</span> },
  { key: "party", label: "Party", render: (r) => <span className="font-medium">{r.party}</span> },
  { key: "method", label: "Method" },
  { key: "date", label: "Date" },
  { key: "amount", label: "Amount" },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${color[r.status] ?? "bg-muted"}`}>{r.status}</span> },
];

const createFields: CreateField[] = [
  { key: "ref", label: "Reference", required: true, placeholder: "PAY-2026-XXX" },
  { key: "party", label: "Party", required: true },
  { key: "method", label: "Method", type: "select", options: ["ACH", "Wire", "Card", "Cheque", "UPI"], default: "ACH" },
  { key: "date", label: "Date", type: "date" },
  { key: "amount", label: "Amount", required: true },
  { key: "status", label: "Status", type: "select", options: ["Pending", "Paid", "Failed"], default: "Pending" },
];

export default function PaymentsPage() {
  return (
    <ModulePage<Payment>
      module="Payments" moduleKey="payments" idPrefix="PY" icon={CreditCard}
      description="Inbound and outbound transactions"
      columns={columns} kanbanField="status" createFields={createFields}
      toRecord={(r) => ({ title: r.ref, subtitle: `${r.party} · ${r.amount}`, fields: [
        { label: "Method", value: r.method }, { label: "Date", value: r.date }, { label: "Status", value: r.status }] })}
    />
  );
}
