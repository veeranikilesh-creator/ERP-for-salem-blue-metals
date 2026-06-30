"use client";
import { FileBarChart } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { Report } from "@/lib/demo-data";

const columns: Column<Report>[] = [
  { key: "name", label: "Report", render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "folder", label: "Folder" },
  { key: "module", label: "Module" },
  { key: "lastRun", label: "Last run" },
  { key: "schedule", label: "Schedule" },
];

const createFields: CreateField[] = [
  { key: "name", label: "Report name", required: true },
  { key: "folder", label: "Folder", type: "select", options: ["Sales", "Marketing", "CS", "Finance"] },
  { key: "module", label: "Module", type: "select", options: ["Leads", "Deals", "Activities", "Accounts", "Invoices"] },
  { key: "schedule", label: "Schedule", type: "select", options: ["Daily", "Weekly", "Monthly", "Manual"], default: "Manual" },
  { key: "lastRun", label: "Last run", default: "—" },
];

export default function ReportsPage() {
  return (
    <ModulePage<Report>
      module="Reports" moduleKey="reports" idPrefix="R" icon={FileBarChart}
      description="Saved analytics and exports"
      columns={columns} kanbanField="folder" createFields={createFields}
      toRecord={(r) => ({ title: r.name, subtitle: `${r.module} · ${r.folder}`, fields: [
        { label: "Schedule", value: r.schedule }, { label: "Last run", value: r.lastRun }] })}
    />
  );
}
