"use client";
import { Megaphone } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { Campaign } from "@/lib/demo-data";

const statusColor: Record<string, string> = {
  Planned: "bg-blue-500/10 text-blue-500",
  Active: "bg-emerald-500/10 text-emerald-600",
  Completed: "bg-muted text-muted-foreground",
};

const columns: Column<Campaign>[] = [
  { key: "name", label: "Campaign", render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "type", label: "Type" },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${statusColor[r.status] ?? "bg-muted"}`}>{r.status}</span> },
  { key: "startDate", label: "Start" },
  { key: "budget", label: "Budget" },
  { key: "responses", label: "Responses", render: (r) => r.responses.toLocaleString() },
];

const createFields: CreateField[] = [
  { key: "name", label: "Campaign name", required: true },
  { key: "type", label: "Type", type: "select", options: ["Webinar", "Multi-channel", "Social", "Event", "Email"] },
  { key: "status", label: "Status", type: "select", options: ["Planned", "Active", "Completed"], default: "Planned" },
  { key: "startDate", label: "Start date", type: "date" },
  { key: "budget", label: "Budget" },
  { key: "responses", label: "Responses", type: "number", default: "0" },
];

export default function CampaignsPage() {
  return (
    <ModulePage<Campaign>
      module="Campaigns" moduleKey="campaigns" idPrefix="CM" icon={Megaphone}
      description="Marketing programs and outreach"
      columns={columns} kanbanField="status" createFields={createFields}
      toRecord={(r) => ({ title: r.name, subtitle: `${r.type} · ${r.status}`, fields: [
        { label: "Budget", value: r.budget }, { label: "Responses", value: r.responses.toLocaleString() }] })}
    />
  );
}
