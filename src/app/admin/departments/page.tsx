"use client";
import { Briefcase } from "lucide-react";
import { ModulePage, Column, CreateField } from "@/components/admin/module-page";
import { Department } from "@/lib/demo-data";

const columns: Column<Department>[] = [
  { key: "code", label: "Code", render: (r) => <span className="font-mono text-[11px]">{r.code}</span> },
  { key: "name", label: "Department", render: (r) => <span className="font-medium">{r.name}</span> },
  { key: "head", label: "Head" },
  { key: "headcount", label: "Headcount" },
  { key: "budget", label: "Budget" },
];

const createFields: CreateField[] = [
  { key: "code", label: "Code", required: true, placeholder: "XYZ" },
  { key: "name", label: "Name", required: true },
  { key: "head", label: "Head" },
  { key: "headcount", label: "Headcount", type: "number", default: "0" },
  { key: "budget", label: "Budget", placeholder: "₹50 L" },
];

export default function DepartmentsPage() {
  return (
    <ModulePage<Department>
      module="Departments" moduleKey="departments" idPrefix="D" icon={Briefcase}
      description="Org structure and budgets"
      columns={columns} createFields={createFields}
      toRecord={(r) => ({ title: r.name, subtitle: `Head · ${r.head}`, fields: [
        { label: "Headcount", value: String(r.headcount) }, { label: "Budget", value: r.budget }] })}
    />
  );
}
