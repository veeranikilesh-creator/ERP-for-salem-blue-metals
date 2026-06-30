"use client";
import { CalendarDays } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { LeaveReq } from "@/lib/demo-data";

const color: Record<string, string> = {
  Pending: "bg-amber-500/10 text-amber-600",
  Approved: "bg-emerald-500/10 text-emerald-600",
  Rejected: "bg-red-500/10 text-red-500",
};

const columns: Column<LeaveReq>[] = [
  { key: "ref", label: "Ref", render: (r) => <span className="font-mono text-[11px]">{r.ref}</span> },
  { key: "employee", label: "Employee", render: (r) => <span className="font-medium">{r.employee}</span> },
  { key: "type", label: "Type" },
  { key: "from", label: "From" },
  { key: "to", label: "To" },
  { key: "days", label: "Days" },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${color[r.status] ?? "bg-muted"}`}>{r.status}</span> },
];

const createFields: CreateField[] = [
  { key: "ref", label: "Reference", default: "LV-AUTO" },
  { key: "employee", label: "Employee", required: true },
  { key: "type", label: "Type", type: "select", options: ["Sick", "Casual", "Annual", "Maternity", "Paternity"], default: "Casual" },
  { key: "from", label: "From", type: "date" },
  { key: "to", label: "To", type: "date" },
  { key: "days", label: "Days", type: "number", default: "1" },
  { key: "status", label: "Status", type: "select", options: ["Pending", "Approved", "Rejected"], default: "Pending" },
];

export default function LeaveRequestsPage() {
  return (
    <ModulePage<LeaveReq>
      module="Leave Requests" moduleKey="leave-requests" idPrefix="L" icon={CalendarDays}
      description="Time off and approvals"
      columns={columns} kanbanField="status" createFields={createFields}
      toRecord={(r) => ({ title: `${r.employee} · ${r.type}`, subtitle: `${r.from} → ${r.to}`, fields: [
        { label: "Days", value: String(r.days) }, { label: "Status", value: r.status }] })}
    />
  );
}
