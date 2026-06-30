"use client";
import { Handshake } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { Deal } from "@/lib/demo-data";

const stageColor: Record<string, string> = {
  Qualification: "bg-blue-500/10 text-blue-500",
  "Needs Analysis": "bg-indigo-500/10 text-indigo-500",
  Proposal: "bg-amber-500/10 text-amber-600",
  Negotiation: "bg-orange-500/10 text-orange-600",
  "Closed Won": "bg-emerald-500/10 text-emerald-600",
  "Closed Lost": "bg-red-500/10 text-red-500",
};

const columns: Column<Deal>[] = [
  { key: "name", label: "Deal", render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "account", label: "Account" },
  { key: "amount", label: "Amount", render: (r) => <span className="font-medium">{r.amount}</span> },
  { key: "stage", label: "Stage", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${stageColor[r.stage] ?? "bg-muted"}`}>{r.stage}</span> },
  { key: "closing", label: "Closing" },
  { key: "owner", label: "Owner" },
];

const createFields: CreateField[] = [
  { key: "name", label: "Deal name", required: true },
  { key: "account", label: "Account", required: true },
  { key: "amount", label: "Amount", placeholder: "₹1,00,000" },
  { key: "stage", label: "Stage", type: "select", options: ["Qualification", "Needs Analysis", "Proposal", "Negotiation", "Closed Won", "Closed Lost"], default: "Qualification" },
  { key: "closing", label: "Closing date", type: "date" },
  { key: "owner", label: "Owner", default: "Unassigned" },
];

export default function DealsPage() {
  return (
    <ModulePage<Deal>
      module="Deals" moduleKey="deals" idPrefix="D" icon={Handshake}
      description="Opportunities in your pipeline"
      columns={columns} kanbanField="stage" createFields={createFields}
      toRecord={(r) => ({ title: r.name, subtitle: `${r.account} · ${r.amount}`, fields: [
        { label: "Stage", value: r.stage }, { label: "Closing", value: r.closing }, { label: "Owner", value: r.owner }] })}
    />
  );
}
