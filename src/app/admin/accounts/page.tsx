"use client";
import { Building2 } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { Account } from "@/lib/demo-data";

const columns: Column<Account>[] = [
  { key: "name", label: "Account", render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "industry", label: "Industry" },
  { key: "type", label: "Type", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${r.type === "Customer" ? "bg-emerald-500/10 text-emerald-600" : "bg-blue-500/10 text-blue-500"}`}>{r.type}</span> },
  { key: "revenue", label: "Revenue" },
  { key: "employees", label: "Employees", render: (r) => r.employees.toLocaleString() },
  { key: "city", label: "City" },
];

const createFields: CreateField[] = [
  { key: "name", label: "Account name", required: true },
  { key: "industry", label: "Industry", type: "select", options: ["Manufacturing", "Technology", "Software", "Retail", "Healthcare", "Education", "Defence", "Conglomerate", "Pharma"] },
  { key: "type", label: "Type", type: "select", options: ["Customer", "Prospect", "Partner"], default: "Prospect" },
  { key: "revenue", label: "Revenue" },
  { key: "employees", label: "Employees", type: "number", default: "0" },
  { key: "city", label: "City" },
];

export default function AccountsPage() {
  return (
    <ModulePage<Account>
      module="Accounts" moduleKey="accounts" idPrefix="A" icon={Building2}
      description="Companies you do business with"
      columns={columns} kanbanField="type" createFields={createFields}
      toRecord={(r) => ({ title: r.name, subtitle: `${r.industry} · ${r.city}`, fields: [
        { label: "Type", value: r.type }, { label: "Revenue", value: r.revenue }, { label: "Employees", value: String(r.employees) }] })}
    />
  );
}
