"use client";
import { CalendarCheck, Phone, Mail, Calendar, CheckSquare } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { Activity } from "@/lib/demo-data";

const typeIcon = { Call: Phone, Email: Mail, Meeting: Calendar, Task: CheckSquare } as const;

const columns: Column<Activity>[] = [
  { key: "subject", label: "Subject", render: (r) => {
    const Icon = typeIcon[r.type];
    return <span className="inline-flex items-center gap-2"><Icon className="h-3 w-3 text-muted-foreground" /><span className="font-medium">{r.subject}</span></span>;
  } },
  { key: "type", label: "Type" },
  { key: "related", label: "Related to" },
  { key: "due", label: "Due" },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${r.status === "Completed" ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"}`}>{r.status}</span> },
  { key: "owner", label: "Owner" },
];

const createFields: CreateField[] = [
  { key: "subject", label: "Subject", required: true },
  { key: "type", label: "Type", type: "select", options: ["Call", "Meeting", "Email", "Task"], default: "Task" },
  { key: "related", label: "Related to" },
  { key: "due", label: "Due", type: "date" },
  { key: "status", label: "Status", type: "select", options: ["Open", "Completed"], default: "Open" },
  { key: "owner", label: "Owner", default: "Unassigned" },
];

export default function ActivitiesPage() {
  return (
    <ModulePage<Activity>
      module="Activities" moduleKey="activities" idPrefix="AC" icon={CalendarCheck}
      description="Tasks, calls and meetings"
      columns={columns} kanbanField="status" createFields={createFields}
      toRecord={(r) => ({ title: r.subject, subtitle: `${r.type} · ${r.related}`, fields: [
        { label: "Due", value: r.due }, { label: "Status", value: r.status }, { label: "Owner", value: r.owner }] })}
    />
  );
}
