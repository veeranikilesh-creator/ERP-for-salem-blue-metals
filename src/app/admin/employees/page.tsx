"use client";
import { UserCog } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { Employee } from "@/lib/demo-data";

const color: Record<string, string> = {
  Active: "bg-emerald-500/10 text-emerald-600",
  "On leave": "bg-amber-500/10 text-amber-600",
  Resigned: "bg-muted text-muted-foreground",
};

const columns: Column<Employee>[] = [
  { key: "empNo", label: "ID", render: (r) => <span className="font-mono text-[11px]">{r.empNo}</span> },
  { key: "name", label: "Name", render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "department", label: "Department" },
  { key: "designation", label: "Designation" },
  { key: "joined", label: "Joined" },
  { key: "status", label: "Status", render: (r) => <span className={`px-2 py-0.5 rounded-full text-[10px] ${color[r.status] ?? "bg-muted"}`}>{r.status}</span> },
];

const createFields: CreateField[] = [
  { key: "empNo", label: "Employee #", required: true, placeholder: "EMP-XXXX" },
  { key: "name", label: "Name", required: true },
  { key: "department", label: "Department", type: "select", options: ["Sales", "Marketing", "Engineering", "Finance", "Operations", "HR"] },
  { key: "designation", label: "Designation" },
  { key: "joined", label: "Joined", type: "date" },
  { key: "status", label: "Status", type: "select", options: ["Active", "On leave", "Resigned"], default: "Active" },
];

export default function EmployeesPage() {
  return (
    <ModulePage<Employee>
      module="Employees" moduleKey="employees" idPrefix="E" icon={UserCog}
      description="Workforce directory"
      columns={columns} kanbanField="department" createFields={createFields}
      toRecord={(r) => ({ title: r.name, subtitle: `${r.designation} · ${r.department}`, fields: [
        { label: "Employee ID", value: r.empNo }, { label: "Joined", value: r.joined }, { label: "Status", value: r.status }] })}
    />
  );
}
