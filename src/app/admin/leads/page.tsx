"use client";
import { Target } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { Lead } from "@/lib/demo-data";

const statusColor: Record<string, string> = {
  New: "bg-blue-500/10 text-blue-500",
  Contacted: "bg-amber-500/10 text-amber-600",
  Qualified: "bg-emerald-500/10 text-emerald-600",
  Unqualified: "bg-muted text-muted-foreground",
};

const columns: Column<Lead>[] = [
  { key: "name", label: "Name", render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "company", label: "Company" },
  { key: "email", label: "Email", render: (r) => <span className="text-muted-foreground">{r.email}</span> },
  { key: "source", label: "Source" },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${statusColor[r.status] ?? "bg-muted"}`}>{r.status}</span> },
  { key: "owner", label: "Owner" },
  { key: "created", label: "Created", render: (r) => <span className="text-muted-foreground">{r.created}</span> },
];

const createFields: CreateField[] = [
  { key: "name", label: "Name", required: true },
  { key: "company", label: "Company", required: true },
  { key: "email", label: "Email", type: "email", required: true },
  { key: "phone", label: "Phone" },
  { key: "source", label: "Source", type: "select", options: ["Web", "Referral", "Event", "Cold", "LinkedIn"], default: "Web" },
  { key: "status", label: "Status", type: "select", options: ["New", "Contacted", "Qualified", "Unqualified"], default: "New" },
  { key: "owner", label: "Owner", default: "Unassigned" },
  { key: "created", label: "Created", type: "date", default: new Date().toISOString().slice(0, 10) },
];

export default function LeadsPage() {
  return (
    <ModulePage<Lead>
      module="Leads" moduleKey="leads" idPrefix="L" icon={Target}
      description="Top of funnel prospects"
      columns={columns} kanbanField="status" createFields={createFields}
      toRecord={(r) => ({
        title: r.name,
        subtitle: `${r.company} · ${r.status}`,
        fields: [
          { label: "Email", value: r.email },
          { label: "Phone", value: r.phone },
          { label: "Source", value: r.source },
          { label: "Owner", value: r.owner },
          { label: "Created", value: r.created },
        ],
      })}
    />
  );
}
